<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<!-- Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com> -->

# 🧪 Enzyme-Lab — Michaelis-Menten Kinetics Simulator

[![License: AGPL v3](https://img.shields.io/badge/License-AGPLv3-blue.svg)](https://www.gnu.org/licenses/agpl-3.0)
[![GitHub Pages](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-brightgreen.svg)](https://amurlaniakea.github.io/Enzyme-Lab/)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0%20(Vanilla%20HTML%2FCSS%2FJS)-orange.svg)](#architecture)
[![Languages](https://img.shields.io/badge/i18n-ES%20%7C%20FR%20%7C%20EN-informational.svg)](#overview)

> **«Tecnósfera al servicio de la Biósfera.» — «La Paz Es El Camino.»**

🌐 **Live Simulator:** [https://amurlaniakea.github.io/Enzyme-Lab/](https://amurlaniakea.github.io/Enzyme-Lab/)

## Table of Contents
- [Overview (ES / EN / FR)](#overview)
- [Kinetic Model & Controls](#kinetic-model--controls)
- [Pedagogical Scope vs. Macromolecular Reality](#pedagogical-scope-vs-macromolecular-reality)
- [Architecture & Local Execution](#architecture--local-execution)
- [Deployment & Authoring](#deployment--authoring)
- [License & Attribution](#license--attribution)

## Overview

### 🇪🇸 Español
**Enzyme-Lab** es un simulador interactivo de **cinética enzimática de Michaelis-Menten** construido como aplicación web autocontenida en un único archivo sin dependencias. Permite observar en tiempo real cómo colisiones estocásticas entre sustrato y enzimas forman el complejo enzima-sustrato mientras se traza la curva de saturación cinética.

### 🇬🇧 English
**Enzyme-Lab** is an interactive **Michaelis-Menten enzyme kinetics** simulator built as a single-file, zero-dependency HTML5/CSS/JavaScript application. Students and educators can explore real-time collision dynamics, complex formation, inhibition modes, and saturation curves side by side.

### 🇫🇷 Français
**Enzyme-Lab** est un simulateur interactif de **cinétique enzymatique de Michaelis-Menten** conçu en un fichier unique HTML5/CSS/JS sans dépendance. Il permet d’observer en temps réel la formation du complexe enzyme-substrat et la courbe de saturation cinétique.

## Kinetic Model & Controls

| Parameter / Feature | Role in Simulation | Kinetic & Visual Effect |
| :--- | :--- | :--- |
| **Substrate `[S]`** | Free reactant spheres in chamber | Drives occupancy and progression toward saturation (`Vmax`) |
| **Enzymes `[E]`** | Catalytic spheres with turnover cycle | Scales `Vmax` proportionally to active enzyme concentration |
| **Competitive Inhibitor** | Competes for the active site | Increases apparent `Km` (`Km,app`) while keeping `Vmax` reachable |
| **Non-Competitive Inhibitor** | Binds allosteric/non-active site | Lowers effective `Vmax` without altering `Km` |
| **Temperature (`T`)** | Modulates particle speed & rate | Combines thermal activation with high-temperature denaturation |
| **pH** | Modulates protonation optimum | Shapes catalytic efficiency around an optimal pH peak |
| **Saturation Curve** | Real-time side canvas (`v0` vs `[S]`) | Visualizes hyperbolic saturation, `Vmax`, and `Km` |
| **Theme & i18n** | Dark/Light toggle + `ES / FR / EN` | Adapts UI and geodesic Canvas glow (`shadowBlur`) live |

## Pedagogical Scope vs. Macromolecular Reality

A strong laboratory simulation makes its approximations explicit so learners do not confuse visual intuition with biochemical reductionism:
- **Simplified 2D Particle Model:** Represents enzymes, substrates, complexes, and inhibitors as mobile spheres on a geodesic 2D Canvas with tractable rate heuristics and real-time plotting.
- **Macromolecular Reality:** Real enzymes operate in dense 3D aqueous environments with hydration shells, electrostatic steering, induced-fit conformational shifts, allosteric networks, diffusion anisotropy, and macromolecular crowding.

## Architecture & Local Execution

- **Zero external dependencies:** Pure HTML5 Canvas, CSS custom properties (`[data-theme="dark"]` and `[data-theme="light"]`), and vanilla JavaScript inside `index.html`.
- **Offline-ready:** Works directly from disk or via any static HTTP server.

```bash
git clone [https://github.com/amurlaniakea/Enzyme-Lab.git](https://github.com/amurlaniakea/Enzyme-Lab.git)
cd Enzyme-Lab
python3 -m http.server 8000
```

Open `http://localhost:8000` in your browser.

## Deployment & Authoring
- **GitHub Pages:** Automated via `.github/workflows/pages.yml` on pushes to `main`.
- **Author:** Pedro Sordo Martínez (`<amurlaniakea@gmail.com>`)

## License & Attribution
Licensed under the **GNU Affero General Public License v3.0 or later (`AGPL-3.0-or-later`)**. See [LICENSE](LICENSE) for full terms.
