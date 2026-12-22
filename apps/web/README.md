# Khammas Web

React + Vite landing page and interactive browser companion.

## Requirements
- Node.js 22.18+
- npm 10+

## Install and run

```powershell
npm install
npm run dev
```

## Quality checks

```powershell
npm run lint
npm run build
npm run preview
```

## Stack
- React 19 + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Inter Variable (`@fontsource-variable/inter`, served locally)
- Lucide React icons
- Framer Motion animations

## Source responsibilities
- `src/App.jsx` — landing page sections and responsive navigation.
- `src/index.css` — Tailwind entry point, font, global accessibility defaults.
- `src/KhammasPet.jsx` — floating companion behavior and demo chat.
- `src/KhammasPet.css` — isolated floating companion styles.
- `public/images/khammas-final.webp` — static transparent artwork for marketing sections.
- `public/images/khammas.webp` — sprite atlas for animated companion.

The static marketing artwork and animated sprite atlas are intentionally separate.
