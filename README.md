# Shipped Works

A static showcase of web and mobile projects.

## Scripts

| Command | Does |
|---|---|
| `npm run dev` | Dev server on port 8090 |
| `npm run build` | Type check, build, then the private-terms check |
| `npm run preview` | Serve the build |
| `npm run lint` | ESLint |
| `npm test` | Data and helper tests |

## Structure

```
src/
  styles/       design tokens, fonts, global CSS
  config/       site copy
  data/         project content
  types/        domain types
  lib/          pure helpers and their tests
  hooks/        reusable hooks
  components/   ui (primitives), layout, projects
  pages/        one component per route
```

## Conventions

- Raw colors, type, sizes and timings live only in `src/styles/tokens.css`.
- Named exports. Presentational components receive data through props.
- Add a project: one entry in `src/data/projects.ts`, plus `<slug>.webp` in `public/images/covers` (1600×1000) and `covers/800`, and a `--field-<slug>` color in the tokens.

## Private terms

Optionally list strings that must never ship in a git-ignored `.private-terms` file, one per line. The build fails if one appears in `dist`.

## Deploy

Import the repository in Vercel; `vercel.json` holds the settings. The site is marked `noindex`.
