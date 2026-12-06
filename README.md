<div align="center">

# 🤝 Collab-Sphere X (`win`)

**Build. Learn. Collaborate. Get Recognized — an interactive developer community, hackathon hub, and mentorship platform.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-win--alpha.vercel.app-6366F1?style=flat-square&logo=vercel&logoColor=white)](https://win-alpha.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-15.2-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-22C55E?style=flat-square)](LICENSE)

</div>

---

## 📌 Overview

**Collab-Sphere X** brings builders, mentors, and hackathon teams together in one interactive workspace. It combines project discovery, smart teammate matchmaking, an in-browser code editor, XP gamification, and curated learning tracks.

## ✨ Key Features

- **Builder Workspace (`/dashboard`):** Personalized overview with XP tracking (`XPSystem`), notifications, and smart guide (`EnhancedSmartGuide`).
- **Hackathons & Matchmaking (`/hackathons`):** Discover upcoming hackathons and pair with teammates using `SmartMatchmaking`.
- **Interactive Learning (`/learn`):** Practice directly in the integrated `CodeEditor`.
- **Mentorship & Projects (`/mentors`, `/projects`):** Connect with mentors and showcase community builds (`ProjectDiscovery`).
- **Dynamic Visuals:** `HeroAnimation`, `MatrixAnimation`, collapsible sidebar navigation, and Radix UI components.

## 🗺️ Routes

| Route | Purpose |
|---|---|
| `/` | Landing showcase with hero & matrix animations, project discovery, and matchmaking |
| `/dashboard` | User workspace, XP progress, and activity |
| `/hackathons` | Hackathon listings and team formation |
| `/learn` | Guided learning modules and interactive editor |
| `/mentors` | Mentor directory and guidance |
| `/projects` | Community projects gallery |

## 🚀 Getting Started

```bash
pnpm install        # or npm install
pnpm dev            # http://localhost:3000
```

Production build:

```bash
pnpm build && pnpm start
```

## 📂 Project Structure

```text
.
├── app/            # Next.js App Router pages (dashboard, hackathons, learn, mentors, projects)
├── components/     # HeroAnimation, SmartMatchmaking, XPSystem, CodeEditor, AppSidebar
├── hooks/          # Custom React hooks
├── lib/            # Shared utilities
├── public/         # Static assets
└── styles/         # Global CSS & Tailwind setup
```
