# Taisa Properties

The initial foundation for the Taisa Properties land-sales web application.

## Requirements

- Node.js LTS and npm
- Windows PowerShell
- VS Code

## Run locally

From this project folder, install dependencies and start the development server:

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Validate the project

```powershell
npm run lint
npm run build
```

## Important folders and files

- `src/app/page.tsx` — the temporary landing page.
- `src/app/layout.tsx` — the shared HTML layout and page metadata.
- `src/app/globals.css` — global styles and Tailwind CSS import.
- `public/` — static files served directly by the application.
- `package.json` — scripts and project dependencies.
- `tsconfig.json` — TypeScript configuration.
- `next.config.ts` — Next.js configuration.
- `PROJECT_PROGRESS.md` — feature progress and approval status.
