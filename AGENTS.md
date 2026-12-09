<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Taisa Properties project rules

Read `PROJECT_PROGRESS.md` first. It records the current state, decisions, open items and roadmap. Past change-request briefs are in `docs/change-requests/` and are historical records, not live instructions.

### How to work

- One small feature per branch (`feat/`, `chore/`, `docs/`). Merge into `main` with `git merge --ff-only`, and only after Ryan replies `APPROVED` in chat. Record the approval in `PROJECT_PROGRESS.md` on the branch before merging.
- Stop at every approval gate. Never merge, mark work `Approved` in the log, or start the next step until Ryan has approved.
- Do only what the current brief says. Do not add dependencies, change configuration or edit files outside its scope. If you notice something else worth fixing, report it; do not fix it.
- Never run destructive git commands (`reset --hard`, `clean`, force-push, `gc`, `prune`, `rebase`, amend) without Ryan's explicit approval. Never delete `refs/agents/...` refs.
- Windows PowerShell: use `npm.cmd` and `git --no-pager`, check `$LASTEXITCODE` after native commands, and edit files with the editor tool, not PowerShell string replacement.
- Reports: say only what you ran and what it returned. Do not retype or paste command output from memory; Ryan runs his own checks. If you did not run something, say so.
- Standard checks before reporting: `npm.cmd run check`, `npm.cmd run test:e2e`, `npm.cmd audit`.

### Product and business rules

- This repository is public (since 2026-12-03). Everything committed, including docs, branches and history, can be read by anyone. Never commit keys, passwords, sign-in email addresses, customer data or private business documents.
- One connected system: website, chatbot, CRM, analytics and admin share one backend and database.
- No real-estate agent accounts, commissions or dashboards. Administrators manage customers directly.
- Privacy: never expose customer records, enquiries, chat messages, admin records or confidential land documents. Keep anonymous visitor activity separate from identifiable customer data. Send no personal data to third-party analytics.
- Plot availability comes from the database, and important inventory changes use validation and transactions.
- Administrator-drawn map boundaries are indicative. Never present them as legally verified survey boundaries.
- Analytics must not overstate: a WhatsApp click is not a sent message, a site-visit request is not a visit, an enquiry or reservation is not a sale, and a view is not a unique visitor. Never show fake analytics as real.
- Seed or placeholder data must be clearly labelled and never presented as real inventory.
- Prefer affordable and open-source options, and explain free-tier limits before depending on them.
- Keep code simple and readable (the owner is learning) with short comments where logic is not obvious, but never weaken security, database integrity or business logic for brevity.

### Code conventions

- Colours come from the design tokens in `src/app/globals.css` (`bg-background`, `text-primary`, and so on). Do not use raw palette classes or hex colours in components.
- Folders: `src/app` for routes only; `src/components/<area>/` for shared components; `src/lib/` for helpers and site config; `public/brand/` for brand assets; `tests/` for Playwright specs. Use kebab-case file names and named exports.
- Navigation links live in `src/lib/site-config.ts` and only point to pages that exist.
- Next.js 16: do not use the deprecated `priority` prop on `next/image`.
- Use `npm.cmd` only when typing commands in PowerShell. Never put `npm.cmd` or other Windows-only commands in config files, scripts, tests or CI workflows; use `npm`, which works on every platform.

- When asked for a status report or summary, reply in chat only. Do not create or commit files unless the brief or Ryan says so.
- Never open, print, quote or commit `.env.local` or any key or password. Commands that load it (Next.js, `npm.cmd run verify:db`) are fine. Only the publishable Supabase key belongs in this project.

- Admin access is enforced three times and all three must stay: the proxy (`src/proxy.ts`), the checks in server code (`requireStaff` and `requireAdmin` in `src/lib/admin/auth.ts`, called by every admin page and action), and the database's row-level security. Never rely on only one of them, and never skip the server-side check because the proxy exists.
- Never use a Supabase secret or `service_role` key in application code, never trust `getSession()` for authorization (use `getUser()` or `getClaims()`), and never create a browser-side Supabase client for the admin area.

## Requirements tracker

- `docs/REQUIREMENTS_TRACKER.md` tracks the 120-item directive.
- Every new CR brief must end with `Directive items touched: #__ (list), with the test or check that proves each`.
- At each CR gate, update the Status and Evidence columns only for items that CR touched.
- Never mark an item `Verified Existing` without recording the check and its result.
- Never add a third-party script, tracker or external service without an entry in `docs/DATA_INVENTORY.md`.
- Keep archived CR briefs historical; do not retroactively edit them to add directive numbers.
