# Taisa Properties

A land sales and property discovery website, built with Next.js, React, TypeScript and Tailwind CSS.

**Status:** early development. A styled landing page and the site layout (header, navigation, footer) exist so far. See `PROJECT_PROGRESS.md` for the current state, decisions, open items and roadmap.

## Requirements

- Node.js 26 (Active LTS; see `.nvmrc`) and npm.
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
- `public/brand/` company logo assets
- `tests/` Playwright tests
- `docs/REQUIREMENTS_TRACKER.md` staged requirements and verification evidence
- `docs/DATA_INVENTORY.md` external services and data inventory
- `docs/change-requests/` archived briefs for past changes

## Working on this project

Work happens on branches and merges into `main` only after the owner approves it. AI coding agents should read `AGENTS.md` first.

## Database (optional)

By default the site shows built-in sample listings and needs no setup. To read listings from Supabase instead:

1. Create a Supabase project and run the SQL files in `supabase/` in the Supabase SQL Editor: the migration first, then `seed.sql`.
2. Copy `.env.example` to `.env.local` and fill in the project URL and the publishable key. Set `LISTINGS_SOURCE=supabase`.
3. Check the setup with `npm.cmd run verify:db`.

To run the browser tests against sample data, set `$env:LISTINGS_SOURCE='sample'` first. Never put a secret key or the database password in the code, in `.env.example`, or in chat.

## Admin area

Staff sign in at `/admin/login`. Accounts are created by the site owner in the Supabase dashboard (public sign-up is switched off), and each account needs a row in the `profiles` table that gives it a role: `super_admin` or `admin` (can publish and unpublish listings) or `viewer` (read-only).

Admins can edit non-sample, non-archived listings, and archive or restore non-sample listings. A listing's type and web address stay fixed; edits to published listings appear on the public page immediately.

Super admins can permanently delete non-sample draft or archived listings after confirming the title. Developments with plots cannot be deleted. The audit log retains the removed listing details. The database enforces the super-admin delete rule after the CR-14 Stage 2 migration is applied from the Supabase SQL Editor.

Super admins can review the read-only audit log for listings and plots at `/admin/audit`.

To create the first super admin: add the user in the Supabase dashboard (Authentication, Users, Add user, tick Auto Confirm User), then run this in the SQL Editor with the real email:

```sql
insert into public.profiles (id, role, display_name)
select id, 'super_admin', 'Your name' from auth.users where email = 'you@example.com';
```

Sign-in needs the Supabase settings in `.env.local`. Without them, `/admin/login` explains that sign-in is not set up.

### Forwarded local development

The development server allows `localhost:3000` as an additional Server Action origin to support forwarded sign-in testing. Keep the local dev server on port 3000; this exception is only enabled during development.
