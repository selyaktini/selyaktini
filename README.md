# Sohayb El Yaktini

Final-year Computer Science Engineering student at [ENSEIRB-MATMECA](https://enseirb-matmeca.bordeaux-inp.fr/), Bordeaux — software engineering, after mathematics and physics preparatory classes (MP*). My interests sit between applied mathematics and code: machine learning, graph algorithms, numerical methods and mathematical modelling.

<a href="https://www.linkedin.com/in/sohayb-elyaktini-b9a1ba319/"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-sohayb--elyaktini-0A66C2?style=flat-square"></a>
<a href="https://orcid.org/0009-0002-9219-1862"><img alt="ORCID" src="https://img.shields.io/badge/ORCID-0009--0002--9219--1862-A6CE39?style=flat-square&logo=orcid&logoColor=white"></a>
<a href="mailto:sohayb.el_yaktini@bordeaux-inp.fr"><img alt="Email" src="https://img.shields.io/badge/Email-sohayb.el__yaktini@bordeaux--inp.fr-24292f?style=flat-square"></a>

## Research

**Reconstructing city-wide bicycle flows from sparse counters** — engineering internship, Chaire Mobilité et Transports Intelligents, Bordeaux (Jun–Sep 2026)

Hourly bicycle flows reconstructed across the 247 urban zones of Bordeaux Métropole from 19 permanent counting zones: weighted-graph and functional-graph-diffusion modelling, machine learning and graph neural networks, spatial cross-validation, sensor-placement analysis, and an interactive territorial dashboard. Results were presented to Bordeaux Métropole and at the DYNAMO congress in November 2026.

> S. El Yaktini, R. Fernandes, Z. El Khalfi, M. Mosbah — *Reconstructing city-wide bicycle-counts from sparse permanent monitoring data using Functional Graph Diffusion* — submitted to VEHITS 2027 ([ORCID](https://orcid.org/0009-0002-9219-1862)).

Public portal of the study: [Bordeaux Mobilité](https://bordeaux-mobilite-dashboard.vercel.app/) ([source](https://github.com/selyaktini/selyaktini.github.io))

## Selected projects

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/selyaktini/simubox"><b>SimuBox</b></a><br>
      A static catalogue of interactive scientific simulations: each model runs in the browser with live parameters, typeset equations and inspectable source. The first-party entry is a Lorenz attractor solved by fixed-step RK4 in TypeScript, with validation, unit and browser checks in CI.
      <br><br>
      <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white"> <img alt="Astro" src="https://img.shields.io/badge/Astro-FF5D03?style=flat-square&logo=astro&logoColor=white"> <img alt="Vitest" src="https://img.shields.io/badge/Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white"> <img alt="Playwright" src="https://img.shields.io/badge/Playwright-2EAD33?style=flat-square"> <img alt="KaTeX" src="https://img.shields.io/badge/KaTeX-282C34?style=flat-square">
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/selyaktini/RhymeMap"><b>RhymeMap</b></a> <sub>with Yahya Bel Hajjam</sub><br>
      Rap lyrics read by their sound, in English and Moroccan Darija: words become phonemes, phonemes become syllables, and rhymes are detected by articulatory distance and colored — multisyllabic ones included. <a href="https://rhymemapper.onrender.com">Live on Render</a>.
      <br><br>
      <img alt="Python" src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white"> <img alt="NLTK" src="https://img.shields.io/badge/NLTK-phonetics-3776AB?style=flat-square"> <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black"> <img alt="Docker" src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white">
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/selyaktini/cyclopredict"><b>CycloPredict</b></a><br>
      Forecasts of hourly cyclist traffic on a Bordeaux cycling route, trained on the city's open data. A neural network over hour, weekday, holiday calendar and previous traffic; the current model reaches a mean absolute error of about 2.4 bikes per hour.
      <br><br>
      <img alt="Python" src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white"> <img alt="scikit-learn" src="https://img.shields.io/badge/scikit--learn-F89917?style=flat-square&logo=scikitlearn&logoColor=white"> <img alt="pandas" src="https://img.shields.io/badge/pandas-150458?style=flat-square&logo=pandas&logoColor=white"> <img alt="Jupyter" src="https://img.shields.io/badge/Jupyter-F37626?style=flat-square&logo=jupyter&logoColor=white">
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/selyaktini/algorithmique_numerique"><b>algorithmique_numerique</b></a><br>
      Six projects from the numerical algorithms course at ENSEIRB-MATMECA, each with a LaTeX report: machine arithmetic limits, Cholesky and conjugate gradient applied to the heat equation, SVD image compression, Newton–Raphson, spline interpolation and quadrature, and ODE solvers for the double pendulum and the three-body problem.
      <br><br>
      <img alt="Python" src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white"> <img alt="LaTeX" src="https://img.shields.io/badge/LaTeX-008080?style=flat-square&logo=latex&logoColor=white"> <img alt="NumPy" src="https://img.shields.io/badge/NumPy-013243?style=flat-square&logo=numpy&logoColor=white"> <img alt="Matplotlib" src="https://img.shields.io/badge/Matplotlib-11557C?style=flat-square">
    </td>
  </tr>
</table>

<details>
<summary><b>More projects</b></summary>

| Project | What it is | Built with |
| --- | --- | --- |
| [hackathon-IA](https://github.com/yahyabmo/hackathon-IA) | A local, explainable and frugal banking assistant for the La Banque Postale × CGI hackathon at ENSEIRB-MATMECA: each message is routed to the smallest tool that is enough — rules, a small LLM, or sourced fact sheets. Team project; my part was the business rules and advisory logic. | Python, LaTeX |
| INP-Inside | Indoor navigation over building plans, modelled as graph problems. Course project. | — |
| [mistral-vibe](https://github.com/selyaktini/mistral-vibe) | Coursework around Mistral Vibe, a minimal CLI coding agent (ENSEIRB '26 edition): agentic architecture, hooks and telemetry, documentation, testing. | — |
| [coursidor](https://github.com/selyaktini/coursidor) | A Quoridor-inspired strategy game on graph boards, with a server–client engine and player strategies loaded as dynamic modules. | C, GSL |
| [projet_compilation](https://github.com/selyaktini/projet_compilation) | A compiler from the Myc language to P-code, covering all nine phases of the course project: hierarchical symbol table, control-flow labels and lazy booleans. | C |
| [OsProject](https://github.com/selyaktini/OsProject) | User-level threads in C, from the operating systems course. | C |
| [EirBone](https://github.com/selyaktini/EirBone) | Peer-to-peer exchange of large files, built with [angelo-tny](https://github.com/angelo-tny). | C |

</details>

## Stack

**Programming languages**  
<img alt="Python, TypeScript, JavaScript, C, Java, LaTeX" src="https://skillicons.dev/icons?i=py,ts,js,c,java,latex&perline=11">

**Machine learning and scientific computing**  
<img alt="scikit-learn" src="https://skillicons.dev/icons?i=sklearn&perline=11"> <img alt="NumPy" src="https://img.shields.io/badge/NumPy-013243?style=flat-square&logo=numpy&logoColor=white"> <img alt="pandas" src="https://img.shields.io/badge/pandas-150458?style=flat-square&logo=pandas&logoColor=white"> <img alt="Matplotlib" src="https://img.shields.io/badge/Matplotlib-11557C?style=flat-square"> <img alt="Jupyter" src="https://img.shields.io/badge/Jupyter-F37626?style=flat-square&logo=jupyter&logoColor=white"> <img alt="XGBoost" src="https://img.shields.io/badge/XGBoost-0F4C81?style=flat-square"> <img alt="NLTK" src="https://img.shields.io/badge/NLTK-3776AB?style=flat-square">

**Software engineering**  
<img alt="Astro, Node.js, FastAPI, Next.js, Vitest" src="https://skillicons.dev/icons?i=astro,nodejs,fastapi,nextjs,vitest&perline=11"> <img alt="Playwright" src="https://img.shields.io/badge/Playwright-2EAD33?style=flat-square"> <img alt="Gradle" src="https://img.shields.io/badge/Gradle-02303A?style=flat-square&logo=gradle&logoColor=white"> <img alt="JUnit" src="https://img.shields.io/badge/JUnit-25A162?style=flat-square&logo=junit5&logoColor=white"> <img alt="ESLint" src="https://img.shields.io/badge/ESLint-4B32C3?style=flat-square&logo=eslint&logoColor=white"> <img alt="KaTeX" src="https://img.shields.io/badge/KaTeX-282C34?style=flat-square">

**Currently learning** (coursework)  
<img alt="Spring, Kubernetes, Kafka" src="https://skillicons.dev/icons?i=spring,kubernetes,kafka&perline=11"> — concurrent and distributed programming, software testing, formal verification.

**Infrastructure and developer tools**  
<img alt="Git, GitHub, GitHub Actions, Docker, Linux, Bash" src="https://skillicons.dev/icons?i=git,github,githubactions,docker,linux,bash&perline=11"> <img alt="Make" src="https://img.shields.io/badge/GNU_Make-427819?style=flat-square">

## GitHub in numbers

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/stats-dark.svg">
  <img alt="Languages across my public repositories, and my recent activity" src="assets/stats-light.svg" width="100%">
</picture>

<sub>Drawn from the GitHub REST API by <a href="scripts/stats.mjs">scripts/stats.mjs</a> and refreshed weekly by <a href=".github/workflows/stats.yml">a GitHub Action</a>. Languages and last push cover my non-fork public repositories, excluding this profile repository; commit counts come from GitHub's author search over public repositories.</sub>

## Currently reading

- *Probabilistic Machine Learning: An Introduction* — Kevin P. Murphy
