# Taisa Properties

A land sales and property discovery website, built with Next.js, React, TypeScript and Tailwind CSS.

**Status:** early development. A styled landing page and the site layout (header, navigation, footer) exist so far. See `PROJECT_PROGRESS.md` for the current state, decisions, open items and roadmap.

## Requirements

- Node.js and npm. The Node version used in development is recorded in `PROJECT_PROGRESS.md`.
- Internet access for the first build: the Inter font is downloaded from Google Fonts.

## Getting started

On Windows PowerShell:

```powershell
npm.cmd install
npm.cmd run dev
```

Then open http://localhost:3000. On macOS or Linux, use `npm` instead of `npm.cmd`.

## Checks

```powershell
npm.cmd run check      # lint, type check and production build
npm.cmd run test:e2e   # Playwright browser tests
```

If Playwright reports missing browsers, follow the instruction it prints.

## Project layout

- `src/app/` pages and the root layout
- `src/components/` shared components, grouped by area
- `src/lib/` helpers and site settings (including the navigation list)
- `public/brand/` brand assets (the logo is a placeholder for now)
- `tests/` Playwright tests
- `docs/change-requests/` archived briefs for past changes

## Working on this project

Work happens on branches and merges into `main` only after the owner approves it. AI coding agents should read `AGENTS.md` first.
