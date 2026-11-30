// Regenerates the language / activity SVG cards in assets/ from the GitHub
// REST API. No dependencies, no external stats service: node scripts/stats.mjs
// Optional GITHUB_TOKEN environment variable raises the API rate limit.

const OWNER = "selyaktini";
const API_ROOT = "https://api.github.com";
const PROFILE_REPO = OWNER; // this repository is excluded from language/activity figures

// HTML and CSS are left out of the language mix: the generated explorer pages of
// the Bordeaux-Mobilite portal (selyaktini.github.io) hold ~9.7 MB of HTML and
// would otherwise dominate the byte totals. All other values are raw GitHub data.
const EXCLUDED_LANGUAGES = new Set(["HTML", "CSS"]);

const api = async (path) => {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": `${OWNER}-profile-stats`,
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const response = await fetch(API_ROOT + path, { headers });
  if (!response.ok) {
    throw new Error(`GitHub API ${response.status} on ${path}: ${await response.text()}`);
  }
  return response.json();
};

// Non-fork public repositories owned by the user.
const listPublicRepos = async () => {
  const repos = await api(`/users/${OWNER}/repos?type=owner&per_page=100`);
  if (repos.length === 100) throw new Error("pagination not implemented past 100 repos");
  return repos.filter((repo) => !repo.fork && !repo.private);
};

// Bytes per language (GitHub Linguist) across the project repositories.
const languageProfile = async (repos) => {
  const projects = repos.filter((repo) => repo.name !== PROFILE_REPO);
  const totals = new Map();
  for (const repo of projects) {
    const languages = await api(`/repos/${OWNER}/${repo.name}/languages`);
    for (const [language, bytes] of Object.entries(languages)) {
      if (EXCLUDED_LANGUAGES.has(language)) continue;
      totals.set(language, (totals.get(language) ?? 0) + bytes);
    }
  }
  return [...totals.entries()].sort((a, b) => b[1] - a[1]);
};

// Commits authored by the user in public repositories, via the commit search API.
const countCommits = async (options = {}) => {
  const window = options.lastDays ? `+committer-date:>${new Date(Date.now() - options.lastDays * 864e5).toISOString().slice(0, 10)}` : "";
  const result = await api(`/search/commits?q=author:${OWNER}+is:public${window}&per_page=1`);
  return result.total_count;
};

const LINGUIST = {
  TypeScript: "#3178c6",
  Python: "#3572a5",
  "Jupyter Notebook": "#da5b0e",
  TeX: "#3d6117",
  C: "#555555",
  Astro: "#ff5a03",
  CSS: "#563d7c",
  HTML: "#e34c26",
  Java: "#b07219",
  JavaScript: "#f1e05a",
  Shell: "#89e051",
  R: "#198ce7",
  Makefile: "#427819",
  Dockerfile: "#384d54",
};
const OTHER_COLOR = "#8b949e";

const PALETTES = {
  dark: {
    background: "#0d1117",
    border: "#30363d",
    text: "#e6edf3",
    secondary: "#8b949e",
    accent: "#58a6ff",
  },
  light: {
    background: "#ffffff",
    border: "#d0d7de",
    text: "#1f2328",
    secondary: "#59636e",
    accent: "#0969da",
  },
};
const MONO = "'SFMono-Regular', 'JetBrains Mono', Consolas, Menlo, monospace";
const SANS = "-apple-system, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif";
const escapeXml = (value) =>
  String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const card = (figures, theme) => {
  const palette = PALETTES[theme];
  const width = 920;
  const height = 280;
  const bar = { x: 32, y: 70, w: 552, h: 14 };

  // Top languages, the rest lumped together.
  const totalBytes = figures.languages.reduce((sum, [, bytes]) => sum + bytes, 0);
  const shown = figures.languages.slice(0, 7);
  const remainder = figures.languages.slice(7).reduce((sum, [, bytes]) => sum + bytes, 0);
  if (remainder > 0) shown.push(["Other", remainder]);

  let cursor = bar.x;
  const segments = shown
    .map(([language, bytes]) => {
      const w = (bytes / totalBytes) * bar.w;
      const fill = language === "Other" ? OTHER_COLOR : (LINGUIST[language] ?? OTHER_COLOR);
      const rect = `<rect x="${cursor.toFixed(1)}" y="${bar.y}" width="${Math.max(w - 2, 1).toFixed(1)}" height="${bar.h}" rx="2" fill="${fill}"/>`;
      cursor += w;
      return rect;
    })
    .join("");

  // Legend: two columns of dot + language + share.
  const legend = shown
    .map(([language, bytes], index) => {
      const x = bar.x + (index % 2) * 280;
      const y = bar.y + 44 + Math.floor(index / 2) * 30;
      const fill = language === "Other" ? OTHER_COLOR : (LINGUIST[language] ?? OTHER_COLOR);
      const share = ((bytes / totalBytes) * 100).toFixed(1);
      return `<circle cx="${x + 5}" cy="${y - 5}" r="5" fill="${fill}"/>` +
        `<text x="${x + 18}" y="${y}" fill="${palette.text}" font-family="${SANS}" font-size="14">${escapeXml(language)} <tspan fill="${palette.secondary}">${share}%</tspan></text>`;
    })
    .join("");

  // The three counters on the right.
  const counters = [
    [figures.recentCommits, "commits in the last 30 days", true],
    [figures.totalCommits, "commits in public repositories", false],
    [figures.repoCount, "public repositories", false],
  ]
    .map(([value, label, highlight], index) => {
      const y = 96 + index * 58;
      return `<text x="632" y="${y}" fill="${highlight ? palette.accent : palette.text}" font-family="${MONO}" font-size="26" font-weight="600">${value.toLocaleString("en-US")}</text>` +
        `<text x="632" y="${y + 20}" fill="${palette.secondary}" font-family="${SANS}" font-size="13">${label}</text>`;
    })
    .join("");

  const pushed = new Date(figures.lastPush.at);
  const pushedOn = pushed.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="GitHub statistics of ${OWNER}">
  <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="8" fill="${palette.background}" stroke="${palette.border}"/>
  <text x="32" y="38" fill="${palette.text}" font-family="${SANS}" font-size="15" font-weight="600">Programming languages across public repositories</text>
  <text x="${width - 32}" y="38" text-anchor="end" fill="${palette.secondary}" font-family="${MONO}" font-size="12">${figures.generatedOn}</text>
  <rect x="${bar.x}" y="${bar.y}" width="${bar.w}" height="${bar.h}" rx="2" fill="${theme === "dark" ? "#21262d" : "#eaeef2"}"/>${segments}
  ${legend}
  <line x1="604" y1="28" x2="604" y2="${height - 28}" stroke="${palette.border}"/>
  ${counters}
  <text x="632" y="${height - 32}" fill="${palette.secondary}" font-family="${MONO}" font-size="12">last push · ${escapeXml(figures.lastPush.repo)} · ${pushedOn}</text>
</svg>
`;
};

const write = async (path, content) => {
  const { writeFile } = await import("node:fs/promises");
  await writeFile(new URL(path, new URL("../", import.meta.url)), content);
};

const main = async () => {
  const repos = await listPublicRepos();
  const languages = await languageProfile(repos);
  if (languages.length === 0) throw new Error("no language data found");

  const [recentCommits, totalCommits] = await Promise.all([
    countCommits({ lastDays: 30 }),
    countCommits(),
  ]);

  const projects = repos.filter((repo) => repo.name !== PROFILE_REPO);
  const busiest = [...projects].sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))[0];

  const figures = {
    generatedOn: new Date().toISOString().slice(0, 10),
    languages,
    recentCommits,
    totalCommits,
    repoCount: repos.length,
    lastPush: { repo: busiest.name, at: busiest.pushed_at },
  };

  for (const theme of ["light", "dark"]) {
    await write(`assets/stats-${theme}.svg`, card(figures, theme));
  }
  console.log(
    `stats: ${figures.repoCount} repos, ${figures.totalCommits} public commits (${figures.recentCommits} in 30 days), latest push ${figures.lastPush.repo}`
  );
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
