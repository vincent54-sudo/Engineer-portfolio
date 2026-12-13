# Otieno Vincent Omondi — Portfolio

A responsive personal portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local preview URL after the server starts.

## Verify and build

```bash
npm run lint
npm run build
```

## Update portfolio details

Edit [`src/data/portfolio.ts`](./src/data/portfolio.ts) to update personal information, social profile URLs, skills, learning interests and project descriptions. GitHub and LinkedIn URLs are intentionally blank until the real profile links are available. Each project can be given its own `repositoryUrl`; until then, its card displays “Documentation coming soon.”

Project screenshot placeholders are built into the project cards. Replace the preview markup in `src/App.tsx` when screenshots are ready.
