# Vladyslav Kuchmenko — Personal Web CV

Fast, static-first personal CV built with **Astro**, **Tailwind CSS v4**, and **strict TypeScript**, following a **Modular (Functional Core, Imperative Shell)** architecture aligned with [`create-fe-arch`](https://github.com/vladern/frontend-arch-cli).

**Live site:** [https://vladyslav-kuchmenko.pages.dev](https://vladyslav-kuchmenko.pages.dev)

## Features

- **Zero-JS by default:** Static Astro components with a ~3 kB gzipped client bundle for interactive features only.
- **Neon Tokyo Dark ↔ Light Editorial theme:** Persisted in `localStorage` with zero-FOUC bootstrap.
- **Interactive `create-fe-arch` CLI Sandbox:** 3 presets (`Astro + Modular + Low-Token`, `Next.js + Hexagonal + Strict TDD`, `Angular + Hexagonal + Strict TDD`) with dynamic folder tree and copyable `npx create-fe-arch` command.
- **Keyboard Shortcuts:** `P` (Export PDF / Print), `C` (Copy email with toast feedback), `1` / `2` / `3` (Switch CLI presets).
- **Print-Friendly (`@media print`):** High-contrast black-and-white 1–2 page CV layout for PDF export.
- **Quality & CI:** Biome lint/format, `astro check` + `tsc --noEmit`, Vitest unit/DOM tests, and GitHub Actions CI.

## Scripts

```bash
npm install      # Install dependencies
npm run dev      # Start local dev server
npm run lint     # Biome lint & format check
npm run check    # Astro & TypeScript strict typecheck
npm run test     # Run Vitest suite
npm run build    # Build static site into dist/
npm run preview  # Preview production build locally
```

## Deploy on Cloudflare Pages

- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Environment variable:** `NODE_VERSION = 22`
