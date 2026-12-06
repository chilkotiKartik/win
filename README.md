<div align="center">

<img src="./assets/hero.svg" width="100%" alt="Overview"/>

<a href="https://github.com/chilkotikartik/win"><img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=18&duration=2600&pause=800&color=00FF9C&center=true&vCenter=true&width=780&height=42&lines=Overview%20%E2%80%94%20Next.js%20%C2%B7%20TypeScript%20%C2%B7%20Tailwind%20CSS%3BCollab-Sphere%20X%20brings%20builders%2C%20mentors%2C%20and%20hackathon%20teams%20together%20in%20one%20interactive%20wo...%3BClean%20Architecture%20%C2%B7%20Automated%20Setup%20%C2%B7%20Production%20Ready" alt="Overview animated summary"/></a>

<img src="https://img.shields.io/badge/Next.js-0A0E14?style=flat-square&labelColor=0A0E14&color=00FF9C" alt="Next.js"/> <img src="https://img.shields.io/badge/TypeScript-0A0E14?style=flat-square&labelColor=0A0E14&color=00FF9C" alt="TypeScript"/> <img src="https://img.shields.io/badge/Tailwind%20CSS-0A0E14?style=flat-square&labelColor=0A0E14&color=00FF9C" alt="Tailwind CSS"/>

</div>

<img src="./assets/divider.svg" width="100%" alt=""/>

## Overview

**Collab-Sphere X** brings builders, mentors, and hackathon teams together in one interactive workspace. It combines project discovery, smart teammate matchmaking, an in-browser code editor, XP gamification, and curated learning tracks.

## Key Features

- **Builder Workspace (`/dashboard`):** Personalized overview with XP tracking (`XPSystem`), notifications, and smart guide (`EnhancedSmartGuide`).
- **Hackathons & Matchmaking (`/hackathons`):** Discover upcoming hackathons and pair with teammates using `SmartMatchmaking`.
- **Interactive Learning (`/learn`):** Practice directly in the integrated `CodeEditor`.
- **Mentorship & Projects (`/mentors`, `/projects`):** Connect with mentors and showcase community builds (`ProjectDiscovery`).
- **Dynamic Visuals:** `HeroAnimation`, `MatrixAnimation`, collapsible sidebar navigation, and Radix UI components.

## Routes

| Route | Purpose |
|---|---|
| `/` | Landing showcase with hero & matrix animations, project discovery, and matchmaking |
| `/dashboard` | User workspace, XP progress, and activity |
| `/hackathons` | Hackathon listings and team formation |
| `/learn` | Guided learning modules and interactive editor |
| `/mentors` | Mentor directory and guidance |
| `/projects` | Community projects gallery |

## Getting Started

```bash
pnpm install        # or npm install
pnpm dev            # http://localhost:3000
```

Production build:

```bash
pnpm build && pnpm start
```

## Project Structure

```text
.
├── app/            # Next.js App Router pages (dashboard, hackathons, learn, mentors, projects)
├── components/     # HeroAnimation, SmartMatchmaking, XPSystem, CodeEditor, AppSidebar
├── hooks/          # Custom React hooks
├── lib/            # Shared utilities
├── public/         # Static assets
└── styles/         # Global CSS & Tailwind setup
```

<div align="center">

<img src="./assets/divider.svg" width="100%" alt=""/>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0A0E14,50:00B4FF,100:00FF9C&height=115&section=footer&text=OVERVIEW%20%C2%B7%20KARTIK%20CHILKOTI&fontSize=16&fontColor=E2E8F0&fontAlignY=70&animation=fadeIn" width="100%" alt="Footer"/>

</div>
