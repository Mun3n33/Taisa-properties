# Taisa Properties Project Progress

Last updated: 2026-12-09
Maintained by agents and Ryan.

This file records verified project work, decisions, approvals, open items, and the next recommended steps.

## Snapshot

| Area | Current state |
|---|---|
| Branch | `main` (requirements tracker integration approved and merged) |
| Approved baseline | `main` includes CR-14 Stages 1-2, CR-13 Stages 1-2, CR-12b Stages 1-2, CR-12a (audit log), the minimatch audit fix, the company logo update, and the requirements tracker workflow; merged on 2026-12-09 |
| Design foundations | Light colour tokens, Inter font, and company logo/app-icon update approved and merged |
| Stack | Next.js `16.4.5`, React `19.3.0`, React DOM `19.3.0`, TypeScript `5.9.3`, Tailwind CSS `4.3.4` |
| Validation tools | ESLint `9.39.5`, `eslint-config-next` `16.4.5`, Playwright `1.65.0` |
| Node and npm | Node `v26.13.0`, npm `11.20.0`; policy: Node 26 (see `.nvmrc`) |
| Routes | `/`, `/_not-found`, `/listings`, `/listings/[slug]`, `/admin`, `/admin/login`, `/admin/listings`, `/admin/listings/new`, `/admin/listings/[id]/edit`, `/admin/listings/[id]/delete`, `/admin/audit` (plus the generated icon routes) |
| Automated tests | 71 Playwright tests; they cover the homepage, design foundations, site shell, mobile navigation, admin sign-in and locking, signed-out access to admin pages including listing edit, delete and `/admin/audit`, audit-log helpers and archive/unarchive labels, deleted-listing audit titles, browse filters, sorting, listing details, 404 handling, phone-width overflow, listing-form validation, draft saving, UUID validation, listing-edit helpers, and archive/restore/delete rules; the wrong-credentials test skips when Supabase variables are unset, and tests otherwise use sample data by default (see D-40 to run them against the database) |
| Security audit | `npm audit` reported 0 vulnerabilities after pinning minimatch 11.0.10 on 2026-12-06; CI fails the audit step on any new high advisory |
| Database | Supabase (PostgreSQL), Free plan, region `eu-west-1`; tables `land_listings` and `development_plots`; the site reads them when `LISTINGS_SOURCE=supabase`, otherwise it uses sample data; the append-only `audit_logs` table records every change to both (CR-12a); CR-14 Stage 2 super-admin delete-policy migration is in the repository; Ryan reported deletion working, but application of the migration was not separately confirmed |
| Authentication | Supabase Auth (email and password), invite-only; staff roles in `profiles` |
| CI | GitHub Actions on every branch push (lint, type check, build, Playwright, audit) |
| Remote | public GitHub repository (since 2026-12-03); `main` and working branches only |
| Deployment | None |
| Product state | site shell, listings readable from the database, locked admin area, publish/unpublish, draft listing creation, database audit logging with a super-admin audit viewer, CR-13 Stage 2 listing editing approved, and CR-14 Stages 1-2 archive/restore/permanent delete approved |

## Status words and completion rule

| Status | Meaning |
|---|---|
| Planned | Not started |
| In progress | Being built |
| Implemented | Code or document exists |
| Verified | Automated checks passed (the check and date are stated) |
| Approved | Ryan tested it and replied `APPROVED` |

A feature is complete only when it is Approved. From CR-04 onward, a branch is merged into `main` only after Ryan replies `APPROVED`; the approval is recorded on the branch before the fast-forward.

## Approval ledger

| Item | Status | Approval |
|---|---|---|
| Phase 1, Feature 1: Project foundation | Verified | Human approval not recorded in this log |
| CR-01: Git baseline | Verified | Human approval not recorded in this log |
| CR-02: Next.js configuration cleanup | Verified | Human approval not recorded in this log |
| Foundation hardening: typecheck and validation scripts | Verified | Human approval not recorded in this log |
| Foundation hardening: Playwright test and dependency override | Verified | Human approval not recorded in this log |
| CR-03: Repository hygiene and baseline merge | Approved | Approved by Ryan, 2026-11-08, after four reviewer checks matched (branch graph, diff showing only `.gitignore`, empty-folder check, dev server landing page) |
| CR-04: Progress log rewrite and change-request archive | Approved | Approved by Ryan, 2026-11-08 |
| CR-05: Design foundations and base project structure | Approved | Approved by Ryan, 2026-11-09 |
| CR-06: Site layout and project docs | Approved | Approved by Ryan, 2026-11-09 |
| CR-07: GitHub backup, Node policy and CI | Approved | Approved by Ryan, 2026-11-10 |
| CR-08: Sample listings, browse page and listing details | Approved | Approved by Ryan, 2026-11-11 |
| CR-09: Database (Supabase) and listings tables | Approved | Approved by Ryan, 2026-11-17 |
| CR-10: Staff sign-in, roles and locked admin area | Approved | Approved by Ryan, 2026-11-19 |
| Post-CR-10: ESLint ignores Playwright output | Approved | Approved by Ryan, 2026-11-22 |
| CR-11: Create a listing as a draft | Approved | Approved by Ryan, 2026-12-01, by explicit `APPROVED` reply authorizing the fast-forward merge |
| Post-CR-11: end-to-end tests work with the database and real listings | Approved | Approved by Ryan, 2026-12-01 |
| CR-12a: Audit log table and triggers | Approved | Approved by Ryan, 2026-12-02 |
| Post-CR-12a: pin the minimatch override to 11.0.9 (audit fix) | Approved | Approved by Ryan, 2026-12-02 |
| Post-CR-12a: update minimatch override to 11.0.10 | Approved | Approved by Ryan, 2026-12-06 |
| CR-12b Stage 1: Admin hardening and housekeeping | Approved | Approved by Ryan, 2026-12-03 |
| CR-12b Stage 2: Read-only audit log page | Approved | Approved by Ryan after Gate 2 manual checks, 2026-12-04 |
| CR-13 Stage 1: Share listing form fields, UUID check and housekeeping | Approved | Approved by Ryan, 2026-12-07 |
| CR-13 Stage 2: Edit a listing | Approved | Approved by Ryan after Gate 2 manual checks, 2026-12-08 |
| CR-14 Stage 1: Archive and restore listings | Approved | Approved by Ryan after Gate 1, 2026-12-09 |
| CR-14 Stage 2: Permanently delete listings | Approved | Approved by Ryan after Gate 2, 2026-12-09; deletion reported working |
| Company logo and brand palette | Approved | Approved by Ryan, 2026-12-09, with explicit `APPROVED` reply authorizing the next requirements-tracker step |
| Requirements tracker workflow | Approved | Approved by Ryan, 2026-12-09, with explicit `APPROVED` reply authorizing the fast-forward merge |
| Forwarded admin login through VS Code Dev Tunnels | Approved | Ryan confirmed forwarded sign-in works on phone and approved merge after CI run #63 passed, 2026-12-14 |

Ryan may confirm any 'not recorded' row at any time; update the row and the date when he does.

## Change log

### Phase 1, Feature 1: Project foundation
- Phase / feature: Phase 1, Feature 1
- Status: Verified
- What was implemented: Starter Next.js App Router application with TypeScript, Tailwind CSS, shared layout, global styles, favicon, README, and temporary landing page.
- Files created: `.gitignore`, `AGENTS.md`, `PROJECT_PROGRESS.md`, `README.md`, `eslint.config.mjs`, `next.config.ts`, `package-lock.json`, `package.json`, `src/app/favicon.ico`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `tsconfig.json`.
- Files modified: none in the baseline commit.
- Files deleted: none.
- Dependencies added: Next.js, React, React DOM, TypeScript, Tailwind CSS, Tailwind CSS integration wired through next.config.ts (see OI-02), ESLint, Next ESLint config, and type packages.
- Database changes: none.
- Tests performed: lint and build were run by the foundation work; the original progress entry also reports a development-server HTTP 200 check.
- Known issues: approval was not recorded in the ledger.
- Approval: Human approval not recorded in this log.
- Recommended next: Establish project structure and design foundations.
- Commits: `3582f15` on 2026-11-07, `chore: baseline Next.js foundation (pre-audit)`.

### CR-01: Git baseline
- Phase / feature: CR-01
- Status: Verified
- What was implemented: Git repository, baseline commit, `main`, and `chore/foundation-hardening`; stray development-server logs were removed.
- Files created: Git metadata, not repository files.
- Files modified: none.
- Files deleted: `step0-dev.stdout.log` and `step0-dev.stderr.log` (as reported by the previous session; not re-verifiable now).
- Dependencies added: none.
- Database changes: none.
- Tests performed: Git hygiene and exact 13-file staging checks were run by CR-01; history corrections produced no extra project commits (as reported by the previous session; not re-verifiable now).
- Known issues: approval was not recorded in the ledger.
- Approval: Human approval not recorded in this log.
- Recommended next: CR-02.
- Commits: baseline commit `3582f15`; no separate correction commit.

### CR-02: Next.js configuration cleanup
- Phase / feature: CR-02
- Status: Verified
- What was implemented: Removed `cacheComponents` and `partialPrefetching` from `next.config.ts`.
- Files created: none.
- Files modified: `next.config.ts`.
- Files deleted: none.
- Dependencies added: none.
- Database changes: none.
- Tests performed: The temporary `cookies()` dynamic-route proof was run by the previous session and built as dynamic; lint, build, and the owner dev-server smoke test passed. The temporary route no longer exists, as reported by the previous session.
- Known issues: approval was not recorded in the ledger.
- Approval: Human approval not recorded in this log.
- Recommended next: Add reliable typecheck and validation scripts.
- Commits: `3a1fe49` on 2026-11-08, `chore(config): disable cacheComponents and partialPrefetching until needed`.

### Foundation hardening: typecheck and validation scripts
- Phase / feature: Foundation hardening
- Status: Verified
- What was implemented: Added `typecheck` as `next typegen && tsc --noEmit`; added `check` as lint, typecheck, and build.
- Files created: none.
- Files modified: `package.json`.
- Files deleted: none.
- Dependencies added: none.
- Database changes: none.
- Tests performed: `npm run check` passed in later CR-03 gates on 2026-11-08.
- Known issues: approval was not recorded in the ledger.
- Approval: Human approval not recorded in this log.
- Recommended next: Add a small end-to-end homepage test.
- Commits: `5871eb6` on 2026-11-08, `chore: add generated typecheck and validation scripts`.

### Foundation hardening: Playwright homepage test and dependency override
- Phase / feature: Foundation hardening
- Status: Verified
- What was implemented: Added Playwright configuration and one homepage test checking the `Taisa Properties` heading, `Land sales made simple`, and the temporary landing-page description. Added a temporary `minimatch` override under `@typescript-eslint/typescript-estree`.
- Files created: `playwright.config.ts`, `tests/homepage.spec.ts`.
- Files modified: `.gitignore`, `package.json`, `package-lock.json`.
- Files deleted: none.
- Dependencies added: `@playwright/test`.
- Database changes: none.
- Tests performed: The previous session reported the audit remediation; CR-03 gates ran `npm audit` with 0 vulnerabilities, `npm run check`, and Playwright on 2026-11-08.
- Known issues: The override should be revisited when `typescript-eslint` ships a compatible patched release.
- Approval: Human approval not recorded in this log.
- Recommended next: Repository hygiene and baseline merge.
- Commits: `3e9ab25` on 2026-11-08, `test: add homepage coverage and secure dev dependencies`.

### CR-03: Repository hygiene and baseline merge
- Phase / feature: CR-03
- Status: Approved
- What was implemented: Two-stage audit and execution; added four ignore patterns, removed an empty untracked temporary route folder, and fast-forwarded `main` so it matched `chore/foundation-hardening`.
- Files created: none.
- Files modified: `.gitignore`.
- Files deleted: empty `src/app/tmp-dynamic-check` directory; it was never tracked.
- Dependencies added: none.
- Database changes: none.
- Tests performed: CR-03 gates ran audit, `npm ls`, `npm run check`, and Playwright on both branches. Ryan's four confirmation checks matched.
- Known issues: Agent checkpoint refs were deliberately kept because the environment creates them and deleting them is not durable; view branch history with `git log --branches`.
- Approval: Approved by Ryan, 2026-11-08, after four reviewer checks matched (branch graph, diff showing only `.gitignore`, empty-folder check, dev server landing page).
- Recommended next: CR-04 documentation rewrite.
- Commits: `6240085` on 2026-11-08, `chore: ignore Playwright reports and log files`; `main` was fast-forwarded to it.

### CR-04: Progress log rewrite and change-request archive
- Phase / feature: CR-04
- Status: Approved
- What was implemented: This progress log was rewritten and the CR-03 and CR-04 briefs were archived under `docs/change-requests/`.
- Files created: `docs/change-requests/CR-03.md`, `docs/change-requests/CR-04.md`.
- Files modified: `PROJECT_PROGRESS.md`.
- Files deleted: root copies of `CR-03.md` and `CR-04.md` were moved into the archive.
- Dependencies added: none.
- Database changes: none.
- Tests performed: CR-04 Stage 1 verification includes documentation checks plus `npm run check` and Playwright on 2026-11-08.
- Known issues: none known at approval
- Approval: Approved by Ryan, 2026-11-08
- Recommended next: CR-05: store the project specification and agent rules in the repository (superseded: CR-05 became the design foundations change; the AGENTS.md rules and README landed in CR-06)
- Commits: `dfa51df` archives the briefs; `823e9ab` rewrites this log; `7881940` corrects wording after review; `2bf977b` records Ryan's approval. Post-approval corrections are made in later docs-only commits and merged only after Ryan's APPROVED.

### CR-05: Design foundations and base project structure
- Phase / feature: Phase 1, items 3 and 4
- Status: Approved
- What was implemented: Added light design tokens, Inter typography, real metadata, placeholder brand assets and app icons, reusable layout primitives, a Logo component, and a token-based landing page.
- Files created: `docs/change-requests/CR-05.md`, `public/brand/logo-mark.png`, `src/app/icon.png`, `src/app/apple-icon.png`, `src/components/brand/logo.tsx`, `src/components/layout/container.tsx`, `src/components/layout/section.tsx`, `tests/design-foundations.spec.ts`.
- Files modified: `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`.
- Files deleted: `src/app/favicon.ico`, root `taisa-logo-placeholder.png` after the logo was moved.
- Dependencies added: none.
- Database changes: none.
- Tests performed: `npm.cmd run check` passed; Playwright passed 6 tests; `npm.cmd audit` reported 0 vulnerabilities; the amended logo hash was verified on all three PNG copies.
- Known issues: The logo placeholder hash was amended by Ryan; the download re-encoded the PNG.
- Approval: Approved by Ryan, 2026-11-09
- Recommended next: Phase 2, Feature 1 (site layout: header with `Logo`, navigation, footer).
- Commits: `0e4c46c` archives the brief; `43e4729` adds design foundations; `8e99ab1` adds design foundation tests; `c49e17f` fixes the typed logo image assertion.

### CR-06: Site layout and project docs
- Phase / feature: Phase 2, basic navigation and responsive layout at shell level
- Status: Approved
- What was implemented: Added the shared header, Home navigation, footer, skip-to-content link, central navigation config, project rules, and project README.
- Files created: `docs/change-requests/CR-06.md`, `src/lib/site-config.ts`, `src/components/layout/main-nav.tsx`, `src/components/layout/site-footer.tsx`, `src/components/layout/site-header.tsx`, `tests/site-layout.spec.ts`.
- Files modified: `AGENTS.md`, `README.md`, `src/app/layout.tsx`, `src/app/page.tsx`, `tests/design-foundations.spec.ts`.
- Dependencies added: none.
- Database changes: none.
- Tests performed: `npm.cmd run check` passed; Playwright passed 12 tests; `npm.cmd audit` reported 0 vulnerabilities.
- Known issues: No mobile menu, real contact details, listings, database, authentication, CI, or deployment were added.
- Approval: Approved by Ryan, 2026-11-09
- Recommended next: CR-07: create a private GitHub repository, decide the Node version policy, and add CI.
- Commits: `f236162` archives the brief; `cb2d0fc` appends project rules; `499cdf3` replaces the README; `60132be` adds the site shell; `424a865` adds site layout tests.

### CR-07: GitHub backup, Node policy and CI
- Phase / feature: CR-07
- Status: Approved
- What was implemented: Added the Node 26 policy, private remote backup, GitHub Actions CI, and cross-platform npm configuration guidance.
- Files created: `.nvmrc`, `.github/workflows/ci.yml`, `docs/change-requests/CR-07.md`.
- Files modified: `package.json`, `package-lock.json`, `README.md`, `playwright.config.ts`, `AGENTS.md`.
- Files deleted: none.
- Dependencies added: none (changed: `@types/node` from `^20` to `^26`).
- Database changes: none.
- Tests performed: `npm.cmd run check` passed; Playwright passed 12 tests; `npm.cmd audit --audit-level=high` reported 0 vulnerabilities; GitHub Actions passed on Node 26.
- Known issues: CI exposed a Windows-only `npm.cmd` in `playwright.config.ts`; it was fixed by using `npm`, which works on every platform.
- Approval: Approved by Ryan, 2026-11-10
- Recommended next: Phase 2: a listing data shape and listing card with clearly labelled seed data.
- Commits: `3d93c1f` archives the brief; `3c35285` adopts Node 26; `1cbd878` adds CI; `6a0c37c` fixes the cross-platform Playwright command; `194ae2b` documents `npm.cmd` use in PowerShell.

### CR-08: Sample listings, browse page and listing details
- Phase / feature: Phase 2, Public website foundation
- Status: Approved
- What was implemented: Added listing types, six clearly labelled sample listings, async listing queries, browse and details pages, filters, sorting, plot tables, sample-data notices, a branded 404 page, and homepage/navigation links.
- Files created: `docs/change-requests/CR-08.md`, `src/lib/format.ts`, `src/lib/listings/types.ts`, `src/lib/listings/labels.ts`, `src/lib/listings/sample-data.ts`, `src/lib/listings/queries.ts`, `src/components/common/button-link.tsx`, `src/components/listings/listing-badge.tsx`, `src/components/listings/listing-image-placeholder.tsx`, `src/components/listings/sample-data-notice.tsx`, `src/components/listings/listing-card.tsx`, `src/components/listings/plots-table.tsx`, `src/components/listings/listing-filter-form.tsx`, `src/app/listings/page.tsx`, `src/app/listings/[slug]/page.tsx`, `src/app/not-found.tsx`, `tests/listings.spec.ts`.
- Files modified: `src/app/globals.css`, `src/lib/site-config.ts`, `src/app/page.tsx`.
- Files deleted: none.
- Dependencies added: none.
- Database changes: none.
- Tests performed: `npm.cmd run check` passed; Playwright passed 23 tests; `npm.cmd audit` reported 0 vulnerabilities; phone-width and remote-ref checks passed.
- Known issues: Sample data, KES currency, acres, square metres, and Kenyan place names are assumptions; listing images are placeholders.
- Approval: Approved by Ryan, 2026-11-11
- Recommended next: Phase 3 backend: create a Supabase project (Ryan's account), tables and migrations for listings and plots with row-level security, load the sample data, and switch `queries.ts` to read from the database; verify Supabase's current pricing, limits and Next.js 16 compatibility first.
- Commits: `5a87842` archives the brief; `6615038` adds sample listings, browse page and listing details; `cc84bae` adds listing-page tests.

### CR-09: Database (Supabase) and listings tables
- Phase / feature: Phase 3, database service and public listings connection
- Status: Approved
- What was implemented: Added Supabase migrations and repeat-safe sample seed data for listings and plots, an opt-in Supabase data source, row mapping, database verification checks, environment documentation, and the exact pinned Supabase client dependency.
- Files created: `docs/change-requests/CR-09.md`, `supabase/migrations/20261111000000_create_listings.sql`, `supabase/seed.sql`, `.env.example`, `src/lib/supabase/server.ts`, `src/lib/listings/map-rows.ts`, `src/lib/listings/supabase-source.ts`, `scripts/verify-supabase.mjs`.
- Files modified: `src/lib/listings/queries.ts`, `.gitignore`, `package.json`, `package-lock.json`, `README.md`, `AGENTS.md`.
- Files deleted: none.
- Dependencies added: `@supabase/supabase-js` `2.118.0` (exact).
- Database changes: `20261111000000_create_listings.sql`; tables `land_listings` and `development_plots`, row-level security, read-only public access, applied by Ryan in the Supabase SQL Editor.
- Tests performed: `npm.cmd run check` passed; Playwright passed 25 tests in sample mode and 25 tests in database mode; `npm.cmd run verify:db` reported ALL PASS; `npm.cmd audit` reported 0 vulnerabilities.
- Known issues: The Free plan pauses a project after seven days of inactivity and has no backups; migrations are manual; the database path is not exercised by CI; filtering and pagination remain in memory; unreachable-database errors use the default error page; listing images remain placeholders.
- Approval: Approved by Ryan, 2026-11-17
- Recommended next: CR-10 authentication and an admin area: Supabase Auth with `@supabase/ssr`, an admin role table, row-level security write policies for admins only, admin login, and a dashboard layout; verify current Supabase and Next.js 16 session guidance first.
- Commits: `6a3ca58` archives the brief; `af2d2fa` adds the schema and seed; `cc6a511` connects the optional Supabase source; `73fb7ec`, `7ca234e`, and `66fe5fc` correct package diff and secret-scan details.

### CR-10: Staff sign-in, roles and locked admin area
- Phase / feature: Phase 3 authentication and administrative access controls; start of Phase 4 listing publishing
- Status: Approved
- What was implemented: Added Supabase staff roles and row-level security, an HttpOnly server session layer, Next.js proxy protection, server-side staff/admin checks, admin dashboard and listings pages, publish and unpublish actions, and admin Playwright coverage.
- Files created: `docs/change-requests/CR-10.md`, `supabase/migrations/20261117000000_staff_roles_and_admin_policies.sql`, `src/lib/supabase/cookie-options.ts`, `src/lib/supabase/session.ts`, `src/proxy.ts`, `src/lib/admin/auth.ts`, `src/lib/admin/listings.ts`, `src/app/admin/actions.ts`, `src/components/admin/admin-bar.tsx`, `src/app/admin/layout.tsx`, `src/app/admin/(protected)/layout.tsx`, `src/app/admin/login/page.tsx`, `src/app/admin/(protected)/page.tsx`, `src/app/admin/(protected)/listings/page.tsx`, `tests/admin.spec.ts`.
- Files modified: `scripts/verify-supabase.mjs`, `package.json`, `package-lock.json`, `README.md`, `AGENTS.md`.
- Files deleted: none.
- Dependencies added: `@supabase/ssr` `0.12.7` (exact).
- Database changes: `20261117000000_staff_roles_and_admin_policies.sql`; staff_role type, profiles table, private role-check functions, admin write policies on listings and plots, applied by Ryan in the SQL Editor; first super admin created by Ryan in the SQL Editor.
- Tests performed: `npm.cmd run check` passed; Playwright passed 30 tests in sample mode and 30 tests in database mode; `npm.cmd run verify:db` reported ALL PASS with 9 checks; `npm.cmd audit` reported 0 vulnerabilities; GitHub Actions reported 29 passed and 1 skipped.
- Known issues: Real admin sign-in, role accounts, incognito publishing and HttpOnly cookies require Ryan's browser checks; MFA, an audit log, listing editors and account management are not implemented.
- Approval: Approved by Ryan, 2026-11-19
- Recommended next: CR-11 listing create and edit forms, an audit log of admin changes, and delete or archive.
- Commits: `11db6b1` archives the brief; `ea098a7` adds staff roles and SQL policies; `670871f` adds staff sign-in and the admin area; `a5f3cd9` adds admin tests.

### Other changes found by the CR-10 audit
- Status: Verified; approval not recorded in this log
- Commits:
  - `c67baf3` - `docs: remove repository URL example` - changed `docs/change-requests/CR-07.md`.
  - `3f42fd5` - `docs: add current issue report` - changed `report.md`.
  - `187e8bf` - `feat: add responsive mobile navigation` - changed `src/components/layout/main-nav.tsx` and `tests/site-layout.spec.ts`.

### Post-CR-10 fix: ESLint ignores Playwright output
- Phase / feature: Maintenance
- Status: Approved
- What was implemented: ESLint now ignores `test-results/**` and `playwright-report/**`, so lint no longer fails on generated Playwright folders.
- Files created: none.
- Files modified: `eslint.config.mjs`.
- Files deleted: none.
- Dependencies added: none.
- Database changes: none.
- Tests performed: `npm.cmd run check` passed; Playwright passed 30 tests; `npm.cmd audit --omit=dev` reported 0 vulnerabilities; `npm.cmd run verify:db` reported ALL PASS.
- Known issues: Local Playwright tests read the live Supabase data when `LISTINGS_SOURCE=supabase`, so they fail if a sample listing is unpublished or deleted. This happened on 2026-11-22 (`sample-development-b` was no longer public) and was fixed in the SQL Editor.
- Approval: Approved by Ryan, 2026-11-22
- Recommended next: CR-11 (create a listing as a draft).
- Commits: `664f909`, and the docs commit that records this approval.

### CR-11: Create a listing as a draft
- Phase / feature: Phase 4, listing management
- Status: Approved
- What was implemented: Added an admin-only listing creation page, shared server-side validation, title-based slug generation with collision suffixes, and a server action that saves new listings as drafts.
- Files created: `docs/change-requests/CR-11.md`, `src/lib/admin/listing-form.ts`, `src/lib/admin/create-listing-state.ts`, `src/lib/admin/listing-row.ts`, `src/lib/admin/lookup.ts`, `src/components/admin/listing-create-form.tsx`, `src/app/admin/(protected)/listings/new/page.tsx`, `src/app/admin/listing-actions.ts`, `tests/listing-form.spec.ts`, `tests/listing-save.spec.ts`, `tests/admin-listing-form.spec.ts`.
- Files modified: `src/app/admin/(protected)/listings/page.tsx`, `playwright.config.ts` (forces sample data in tests), `package-lock.json` (transitive `cross-spawn` 7.0.6 to 7.1.2 after an audit advisory; no direct dependency added), `PROJECT_PROGRESS.md`, `report.md`.
- Dependencies added: none.
- Database changes: none; the existing insert policy and constraints are used. New listings are always drafts and are never sample data.
- Tests performed: On 2026-12-01, `npm.cmd run check` passed, Playwright passed 49 tests, `npm.cmd audit` reported 0 vulnerabilities, and `git diff --check` passed. Live signed-in admin creation and Supabase database verification were not run in this validation session.
- Known issues: Developments have no plots until plot management exists. Editing, audit logging, images, archive/delete and plot management remain out of scope.
- Approval: Approved by Ryan, 2026-12-01, by explicit `APPROVED` reply authorizing the fast-forward merge.
- Recommended next: CR-12, audit logging, followed by listing editing (CR-13) and archive/delete workflows (CR-14).
- Commits: `feat/listing-create`, 10 commits ahead of `main` before merge.

### Post-CR-11 fix: end-to-end tests work with the database and real listings
- Phase / feature: Maintenance
- Status: Approved
- What was implemented: Playwright runs on sample data by default and against the database when `E2E_LISTINGS_SOURCE=supabase` is set; it now always starts its own server so the setting always applies. The browse tests and `verify:db` count only sample listings, so real listings no longer break them.
- Files created: none.
- Files modified: `playwright.config.ts`, `scripts/verify-supabase.mjs`, `tests/listings.spec.ts`, `PROJECT_PROGRESS.md`.
- Files deleted: none.
- Dependencies added: none.
- Database changes: none.
- Tests performed (as reported by Ryan): `npm.cmd run check` passed; Playwright passed 49 of 49 in sample mode and in database mode.
- Known issues: Before this fix, 2 browse tests and one `verify:db` check failed because a published real listing (`chuka`) existed in the database. In database mode the tests only prove that real listings do not break the sample checks; they do not test real listings. The `verify:db` plots check still expects exactly 11 plots and will fail once a real development has plots. CI still uses sample data (OI-26).
- Approval: Approved by Ryan, 2026-12-01
- Recommended next: CR-12a (audit table and triggers).
- Commits: three commits on `fix/e2e-database-mode` (`8e3eea2`, `602a219`, `177f75c`) plus a docs commit.

### CR-12a: Audit log table and triggers
- Phase / feature: Phase 4, listing management (administrative accountability)
- Status: Approved
- What was implemented: An append-only `audit_logs` table and database triggers on `land_listings` and `development_plots` that record every insert, update and delete, with the person who made it, in the same transaction as the change. Only super admins can read the log; nobody can write to it through the API. `verify:db` now also checks that the public can neither read nor write the log.
- Files created: `supabase/migrations/20261201000000_audit_logs.sql`.
- Files modified: `scripts/verify-supabase.mjs`, `PROJECT_PROGRESS.md`.
- Files deleted: none.
- Dependencies added: none.
- Database changes: `20261201000000_audit_logs.sql`; table `audit_logs`, functions `private.is_super_admin()` and `private.log_row_change()`, and triggers `land_listings_audit` and `development_plots_audit`; applied by Ryan in the SQL Editor.
- Tests performed: 27 checks against a local Postgres copy (PGlite), run by the agent, all passed; `npm.cmd run verify:db` reported ALL PASS with 11 checks and `npm.cmd run check` and Playwright (49 of 49) passed, as reported by Ryan; live website test on 2026-12-02: create, publish and unpublish were each logged with Ryan's user id and the `super_admin` role, and a delete made in the Supabase dashboard was logged with no actor.
- Known issues: see OI-33 to OI-35. The log has no viewer page until CR-12b.
- Approval: Approved by Ryan, 2026-12-02
- Recommended next: CR-12b (a read-only audit page for super admins).
- Commits: `ea4672b` adds the migration; `76903dd` adds the verify checks; plus a docs commit.

### Post-CR-12a fix: pin the minimatch override to 11.0.9
- Phase / feature: Maintenance
- Status: Approved
- What was implemented: The temporary `minimatch` override under `@typescript-eslint/typescript-estree` changed from `^11.0.5` to the exact version `11.0.9`. New advisories published by 2026-12-02 covered minimatch 7.4.0 to 11.0.7, the lockfile was in that range, and the CI audit step turned red. 11.0.9 audits clean and is more than two weeks old; the loose range would have resolved to 11.0.10, published two days earlier.
- Files created: none.
- Files modified: `package.json`, `package-lock.json`, `PROJECT_PROGRESS.md`.
- Files deleted: none.
- Dependencies added: none (transitive `minimatch` moved to 11.0.9).
- Database changes: none.
- Tests performed: Agent: `npm audit` on candidate versions 11.0.7 to 11.0.10 and a scratch-project simulation of the override. Ryan (approval reply; outputs were not pasted into the chat): `npm.cmd audit`, `npm.cmd run check`, Playwright and CI on `fix/minimatch-audit` matched the expected results.
- Known issues: An exact pin does not pick up future patches (OI-04). The CI run on `feat/audit-log` stays red because of this advisory; that branch is not merged on its own.
- Approval: Approved by Ryan, 2026-12-02
- Recommended next: CR-12b (a read-only audit page for super admins).
- Commits: one fix commit on `fix/minimatch-audit`, plus a docs commit.

### Post-CR-12a fix: update minimatch override to 11.0.10
- Phase / feature: Maintenance
- Status: Approved
- What was implemented: Updated the temporary `minimatch` override under `@typescript-eslint/typescript-estree` from 11.0.9 to 11.0.10 to address GHSA-3924-r96c-gp9w.
- Files created: none.
- Files modified: `package.json`, `package-lock.json`, `PROJECT_PROGRESS.md`.
- Files deleted: none.
- Dependencies added: none; the existing nested `minimatch` dependency was updated.
- Database changes: none.
- Tests performed: On 2026-12-06, `npm.cmd audit` found 0 vulnerabilities, `npm.cmd run check` passed lint, typecheck and build, and `npm.cmd run test:e2e` passed 55 tests with 1 skipped. `npm.cmd run verify:db` first could not find `.env.local` in the clean fix worktree; rerun from the original project root reported ALL PASS with 9 checks.
- Known issues: One Playwright test was skipped by the suite.
- Approval: Approved by Ryan, 2026-12-06.
- Recommended next: CR-13 remains paused; await Ryan's direction before starting it.
- Commits: `b628d96` (dependency pin); verification and progress recorded on this branch.

### CR-12b Stage 1: Admin hardening and housekeeping
- Phase / feature: Phase 4, listing management (administrative accountability)
- Status: Approved
- What was implemented: Admin routes are explicitly rendered per request; the stale `report.md` was removed; repository-public wording and the missing CR-11 archive outcome were added; and the ESLint support note was recorded without changing dependencies.
- Files created: `docs/change-requests/CR-12b.md` (saved in the first branch commit).
- Files modified: `AGENTS.md`, `PROJECT_PROGRESS.md`, `docs/change-requests/README.md`, `src/app/admin/layout.tsx`.
- Files deleted: `report.md`.
- Dependencies added: none.
- Database changes: none.
- Tests performed: Before changes on `main`, `npm.cmd run check` passed, Playwright passed 49 tests, `npm.cmd audit` found 0 vulnerabilities, and `npm.cmd run verify:db` reported ALL PASS with 9 checks. After changes, `npm.cmd run check` passed and the build showed `/admin`, `/admin/listings`, `/admin/listings/new`, and `/admin/login` as dynamic (`ƒ`); Playwright passed 49 tests; `npm.cmd audit` found 0 vulnerabilities; and `git diff --check` passed. GitHub Actions runs 47195248056 (`c8187c1`) and 47195995313 (`ae314a0`) reported Success; the CI job log requires sign-in and was not inspected by the agent. The ESLint metadata commands and their results are recorded in OI-36.
- Known issues: None identified at Gate 1.
- Approval: Approved by Ryan, 2026-12-03.
- Recommended next: Stop after the Stage 1 merge; begin Stage 2 only when Ryan directs.
- Commits: brief saved in `66f9aca`; remaining Stage 1 changes are on `chore/admin-dynamic-and-housekeeping`.

### CR-12b Stage 2: Read-only audit log page
- Phase / feature: Phase 4, listing management (administrative accountability)
- Status: Approved.
- What was implemented: Added a read-only `/admin/audit` page for super admins, with allow-listed GET filters, 25-entry pagination, plain-text value details, Nairobi timestamps, best-effort listing titles, styled clear and pagination controls, and native GET pagination links. Access is checked by the server before database queries and by the existing proxy and database RLS.
- Files created: `src/lib/admin/audit-log.ts`, `src/app/admin/(protected)/audit/page.tsx`, `src/components/admin/audit-entry-details.tsx`, `tests/audit-log.spec.ts`.
- Files modified: `src/lib/admin/auth.ts`, `src/lib/format.ts`, `src/components/admin/admin-bar.tsx`, `src/app/admin/(protected)/page.tsx`, `tests/admin.spec.ts`, `README.md`, `docs/change-requests/README.md`, `PROJECT_PROGRESS.md`.
- Files deleted: none.
- Dependencies added: none.
- Database changes: none.
- Tests performed: `npm.cmd run test:e2e -- tests/admin.spec.ts` passed 5 tests; `npm.cmd run check` passed lint, typecheck and build, with `/admin/audit` shown as dynamic; `npm.cmd run test:e2e` passed 55 tests; `npm.cmd audit` found 0 vulnerabilities; `npm.cmd run verify:db` reported ALL PASS with 9 checks. For the pagination-control fix, targeted lint and `npm.cmd run typecheck` passed, the isolated audit-helper Playwright run passed 7 tests, `npm.cmd audit` found 0 vulnerabilities, and `git diff --check` passed. The default local Playwright invocation could not start because port 3000 was already in use. GitHub Actions runs 47304850464 (CI #35, commit `5b5c595`) and 47305578111 (CI #36, commit `4c4462f`) reported Success; dependency installation, lint/typecheck/build, browser tests, and dependency audit all succeeded.
- Known issues: OI-35 remains open only for verifying multi-line descriptions on the public listing page; the audit Details line-break check was completed at Gate 2.
- Approval: Approved by Ryan after Gate 2 manual checks, 2026-12-04.
- Recommended next: Prepare the CR-13 listing-editing brief; stop for Ryan's scope approval before implementation.
- Commits: Feature and tests `b65bb7f`; Stage 2 documentation `ed02c6f`; Stage 2 CI result `a47d68c`; audit pagination fix `5b5c595`; approval `4c4462f`; fast-forward merged to `main` and pushed at `4c4462f` on 2026-12-04.

### CR-13 Stage 1: Share listing form fields, UUID check and housekeeping
- Phase / feature: Phase 4, listing management (listing edit groundwork)
- Status: Approved
- What was implemented: Moved shared listing form controls and error messages into `ListingFormFields`, kept the Add listing behavior, centralized UUID validation, and recorded Stage 1 housekeeping. No listing-edit screens or behavior were added.
- Files created: `docs/change-requests/CR-13.md`, `src/components/admin/listing-form-fields.tsx`, `src/lib/admin/uuid.ts`.
- Files modified: `src/components/admin/listing-create-form.tsx`, `src/app/admin/actions.ts`, `tests/listing-save.spec.ts`, `PROJECT_PROGRESS.md`.
- Files deleted: none.
- Dependencies added: none.
- Database changes: none.
- Tests performed: On 2026-12-06 before changes, `npm.cmd run check` passed, Playwright passed 56 of 56 tests, `npm.cmd audit` found 0 vulnerabilities, and `npm.cmd run verify:db` reported ALL PASS with 9 checks. After changes, `npm.cmd run check` passed lint, typecheck and build; Playwright passed 57 of 57 tests; `npm.cmd audit` found 0 vulnerabilities; and `git diff --check` passed.
- Known issues: Gate 1 signed-in admin checks remain for Ryan.
- Approval: Approved by Ryan after Gate 1, 2026-12-07.
- Recommended next: Stop after the Stage 1 merge; begin Stage 2 only when Ryan directs.
- Commits: brief `8820d13`; implementation `71f9998`; Stage 1 verification `194f159`; approval record in this commit.

### CR-13 Stage 2: Edit a listing
- Phase / feature: Phase 4, listing management (listing editing)
- Status: Approved
- What was implemented: Added an admin-only edit page and form for non-sample, non-archived listings; preserved listing type and slug; allow-listed update columns; added no-op detection, stale-edit protection using the loaded `updated_at`, published-save messaging, and Edit links for eligible staff.
- Files created: `src/lib/admin/listing-edit.ts`, `src/lib/admin/edit-listing-state.ts`, `src/components/admin/listing-edit-form.tsx`, `src/app/admin/(protected)/listings/[id]/edit/page.tsx`, `tests/listing-update.spec.ts`.
- Files modified: `src/lib/admin/listings.ts`, `src/app/admin/listing-actions.ts`, `src/components/admin/listing-form-fields.tsx`, `src/app/admin/(protected)/listings/page.tsx`, `tests/admin.spec.ts`, `README.md`, `docs/change-requests/README.md`, `PROJECT_PROGRESS.md`.
- Files deleted: none.
- Dependencies added: none.
- Database changes: none.
- Tests performed: On 2026-12-08, after the stale-save remount fix, `npm.cmd run check` passed lint, typecheck and build, and the build route table showed `/admin/listings/[id]/edit` as dynamic (`ƒ`); `npm.cmd run test:e2e` passed 65 of 65 tests; `npm.cmd audit` found 0 vulnerabilities; and `git diff --check` passed.
- Known issues: OI-42 remains an optional database-hardening item for a separate change request.
- Resolved open items: OI-29 (CR-13 added listing editing).
- Approval: Approved by Ryan after Gate 2 manual checks, 2026-12-08.
- Recommended next: Wait for Ryan's direction before starting another feature.
- Commits: Initial implementation and verification log `be1229f`; stale-save form remount fix `e3add3b`; verification log corrections `ee67ca7` and `090067c`; approval record `4d2e181`. GitHub CI runs #46-#48 succeeded.

### CR-14 Stage 1: Archive and restore listings
- Phase / feature: Phase 4, listing management (archive and restore)
- Status: Approved
- What was implemented: Added archive and restore actions for non-sample listings, protected both operations with the loaded `updated_at` and status conditions in one database update, prevented publish/unpublish from changing archived listings, added archived listing counts to the dashboard, and labelled audit entries "Archived Listing" and "Unarchived Listing" for those status transitions.
- Files created: `src/lib/admin/listing-status.ts`, `tests/listing-status.spec.ts`.
- Files modified: `src/app/admin/actions.ts`, `src/app/admin/(protected)/listings/page.tsx`, `src/app/admin/(protected)/page.tsx`, `src/app/admin/(protected)/audit/page.tsx`, `src/lib/admin/audit-log.ts`, `tests/audit-log.spec.ts`, `docs/change-requests/CR-14.md`, `docs/change-requests/README.md`, `PROJECT_PROGRESS.md`.
- Files deleted: none.
- Dependencies added: none.
- Database changes: none.
- Tests performed: On 2026-12-09, `npm.cmd run check` passed lint, typecheck and build; the route table showed the admin routes as dynamic (`ƒ`). The initial `npm.cmd run test:e2e` passed 67 of 67 tests. After adding the audit labels, the local targeted e2e command could not start because port 3000 was already in use; GitHub Actions run #52 passed lint, typecheck, build, 67 tests with 1 skipped, and the dependency audit. `npm.cmd audit` found 0 vulnerabilities locally, `git diff --check` passed, and `npm.cmd run verify:db` reported ALL PASS with 9 checks both before and after the changes.
- Known issues: OI-43 records that the Manage listings list has no status filter or pagination.
- Approval: Approved by Ryan after Gate 1, 2026-12-09.
- Recommended next: CR-14 Stage 2 (completed and approved in the following entry).
- Commits: Brief `4a6756a`; archive/restore implementation `9e71358`; archive audit labels `8a80acd`.

### CR-14 Stage 2: Permanently delete listings
- Phase / feature: Phase 4, listing management (permanent delete)
- Status: Approved
- What was implemented: Added super-admin-only permanent deletion for non-sample drafts and archived listings, with typed-title confirmation, stale-update protection, development-plot checks, a database policy migration file, and audit-title fallback for removed listings.
- Files created: `supabase/migrations/20261209000000_super_admin_delete_listings.sql`, `src/app/admin/(protected)/listings/[id]/delete/page.tsx`, `src/components/admin/listing-delete-form.tsx`, `src/lib/admin/delete-listing-state.ts`.
- Files modified: `src/lib/admin/listing-status.ts`, `src/lib/admin/audit-log.ts`, `src/lib/admin/listings.ts`, `src/app/admin/listing-actions.ts`, `src/app/admin/(protected)/listings/page.tsx`, `src/app/admin/(protected)/page.tsx`, `tests/listing-status.spec.ts`, `tests/audit-log.spec.ts`, `tests/admin.spec.ts`, `PROJECT_PROGRESS.md`, `README.md`, `docs/change-requests/README.md`.
- Files deleted: none.
- Dependencies added: none.
- Database changes: Migration file created for manual application. Ryan reported deletion working; migration execution was not separately confirmed.
- Tests performed: On 2026-12-09, `npm.cmd run check` passed lint, typecheck and build; the route table showed `/admin/listings/[id]/delete` as dynamic (`ƒ`). `npm.cmd run test:e2e` passed 71 tests with 0 skipped and 0 failed. `npm.cmd audit` found 0 vulnerabilities. `npm.cmd run verify:db` reported ALL PASS, including unchanged sample listings and plots. `git diff --check` passed.
- Known issues: OI-44 to OI-47 remain open. Migration execution was not separately confirmed.
- Approval: Approved by Ryan after Gate 2, 2026-12-09; Ryan reported deletion working.
- Recommended next: Complete the requirements tracker workflow integration on `docs/requirements-tracker-integration`.
- Commits: Stage 2 implementation and verification `f035bec`; approval recorded in `7fc994e`.

### Company logo and brand palette
- Phase / feature: Replace the placeholder logo and align the site's brand colours with the supplied company logo.
- Status: Approved.
- What was implemented: Added a local 3072 x 3072 PNG made by cleaning and upscaling the supplied JPEG, replaced the app icons and placeholder logo, applied the logo's sampled red and blue to the shared design tokens and browser theme colour, and displayed the full logo on the home page and site shell.
- Files created: `public/brand/localmark.png`.
- Files modified: `README.md`, `PROJECT_PROGRESS.md`, `src/app/apple-icon.png`, `src/app/globals.css`, `src/app/icon.png`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/components/brand/logo.tsx`, `tests/design-foundations.spec.ts`.
- Files deleted: `public/brand/logo-mark.png` (replaced by the supplied company logo at `public/brand/localmark.png`).
- Dependencies added: none.
- Database changes: none.
- Tests performed: `npm.cmd run check` passed lint, typecheck and build; `npm.cmd run test:e2e` passed 71 tests with 0 skipped and 0 failed; `npm.cmd audit` found 0 vulnerabilities. The local homepage returned HTTP 200 and browser review confirmed the full logo renders in the home page and header.
- Known limitation: Upscaling the supplied JPEG increases its pixel dimensions but does not restore detail absent from the source image.
- Approval: Approved by Ryan, 2026-12-09, with explicit `APPROVED` reply authorizing the next requirements-tracker step.
- Recommended next: Continue integrating the requirements tracker on its separate branch.
- Commits: `d4b7e92`; fast-forward merged to and pushed on `main` on 2026-12-09.

### Requirements tracker workflow integration
- Phase / feature: Add the 120-item requirements tracker and connect it to future CR and service-inventory workflows.
- Status: Verified.
- What was implemented: Integrated the original 120-item tracker on a separate branch from the updated `main`; items remain unverified unless evidence is recorded. Added tracker rules to `AGENTS.md`, required future CR briefs to list directive items touched, and recorded existing external services.
- Files created: `docs/REQUIREMENTS_TRACKER.md`, `docs/DATA_INVENTORY.md`.
- Files modified: `AGENTS.md`, `README.md`, `docs/change-requests/README.md`, `PROJECT_PROGRESS.md`.
- Dependencies added: none.
- Database changes: none.
- Tests performed: `git diff --check` passed; all 120 numbered requirements are present in order. `npm.cmd run check` passed lint, typecheck and build; `npm.cmd run test:e2e` passed 71 tests with 0 skipped and 0 failed; `npm.cmd audit` found 0 vulnerabilities.
- Known issues: Requirements statuses remain at their supplied starting assumptions; the tracker is a staged audit plan, not completion of all 120 requirements. Applicable items still require evidence and, where needed, separate approved change requests.
- Approval: Approved by Ryan, 2026-12-09, with explicit `APPROVED` reply authorizing the fast-forward merge.
- Recommended next: Audit applicable requirements through scoped change requests, and update statuses only with recorded evidence.

### Forwarded admin login through VS Code Dev Tunnels
- Phase / feature: Fix Server Action origin rejection when testing the admin sign-in through a forwarded development tunnel.
- Status: Approved.
- What was implemented: Added a development-only Server Actions allowed origin for `localhost:3000` to support the forwarded sign-in workflow. Documented the port requirement and recorded VS Code Dev Tunnels in the external-service inventory.
- Files modified: `next.config.ts`, `README.md`, `docs/DATA_INVENTORY.md`, `PROJECT_PROGRESS.md`.
- Dependencies added: none.
- Database changes: none.
- Tests performed: On 2026-12-14, `npm.cmd run check` passed lint, typecheck and production build; `npm.cmd run test:e2e` passed 71 tests with 0 skipped and 0 failed; `npm.cmd audit` found 0 vulnerabilities; `git diff --check` passed. GitHub Actions CI run #63 for commit `1d076b01450bd6a5c62247537fda9fa83a909b50` completed successfully. Ryan confirmed forwarded sign-in works on his phone.
- Known issues: The development origin is configured for port 3000; change the setting if the local dev server uses another port.
- Approval: Approved by Ryan, 2026-12-14, after confirming sign-in through the tunnel on his phone and explicitly authorizing the fast-forward merge after CI passed.
- Recommended next: Fast-forward merge into `main` and push the updated `main`.

## Dependencies

| Package | Version | Purpose | Added by | Notes |
|---|---|---|---|---|
| `next` | `16.4.5` | Next.js application framework | `3582f15` | Direct dependency |
| `react` | `19.3.0` | React runtime | `3582f15` | Direct dependency |
| `react-dom` | `19.3.0` | React DOM runtime | `3582f15` | Direct dependency |
| `@playwright/test` | `^1.65.0` | Browser end-to-end testing | `3e9ab25` | Dev dependency |
| `@tailwindcss/turbopack` | `^4` | Tailwind CSS integration wired through next.config.ts (see OI-02) | `3582f15` | Installed `4.3.4` |
| `@types/node` | `^26.6.6` | Node.js type definitions | `3c35285` | Installed `26.6.6`, aligned with the Node 26 runtime policy |
| `@types/react` | `^19` | React type definitions | `3582f15` | Dev dependency |
| `@types/react-dom` | `^19` | React DOM type definitions | `3582f15` | Dev dependency |
| `@supabase/supabase-js` | `2.118.0` | Supabase client library; reads listings | `cc6a511` | Pinned exactly because the newest release was under two weeks old when chosen |
| `@supabase/ssr` | `0.12.7` | Supabase sign-in sessions for server code | `670871f` | Pinned exactly; peer supabase-js ^2.114.0 |
| `eslint` | `^9` | JavaScript and TypeScript linting | `3582f15` | Dev dependency |
| `eslint-config-next` | `16.4.5` | Next.js ESLint rules | `3582f15` | Dev dependency |
| `tailwindcss` | `^4` | Utility-first CSS framework | `3582f15` | Installed `4.3.4` |
| `typescript` | `^5` | TypeScript compiler | `3582f15` | Installed `5.9.3` |

Override:

```json
{
  "@typescript-eslint/typescript-estree": {
    "minimatch": "11.0.10"
  }
}
```

Reason: temporary security workaround, updated to 11.0.10 on 2026-12-06 after a new minimatch advisory (D-06); revisit when `typescript-eslint` is upgraded (8.73.0 and later depend on minimatch ^11.0.1).

## Decisions

| ID | Decision | Reason | Revisit when |
|---|---|---|---|
| D-01 | Next.js App Router, TypeScript, Tailwind CSS v4, and `src/` layout | Verified in project files and dependencies | If the architecture changes |
| D-02 | `cacheComponents` and `partialPrefetching` are disabled | Commit message says they are disabled until needed | When data-fetching pages are introduced |
| D-03 | `main` is the approved baseline; use `feat/`, `chore/`, and `docs/` branches with `--ff-only` merges | Established by CR-03 and CR-04 workflow | If the workflow is explicitly changed |
| D-04 | Use `npm.cmd`, `git --no-pager`, and explicit native-command exit checks on Windows | Repository briefs require these conventions | If the supported environment changes |
| D-05 | `npm run check` is the standard lint, typecheck, and build gate; Playwright runs with `npm run test:e2e` | Verified in `package.json` | If scripts are changed |
| D-06 | Keep the `minimatch` override temporarily, pinned exactly to 11.0.10 | The advisory covers the old pin; 11.0.10 was published 2026-11-30, younger than the two-week preference. Its only runtime change is the fix, and it adds no dependencies or install scripts. Revisit when `typescript-eslint` is upgraded (2026-12-06). | When `typescript-eslint` is upgraded, or when a new minimatch advisory appears |
| D-07 | Keep `refs/agents/<session-id>/checkpoints/turn/*` refs | The environment recreates them; deletion is not durable and they may be undo points (unconfirmed) | If the agent environment changes |
| D-08 | Merge feature branches into `main` only after Ryan replies `APPROVED` | CR-04 establishes this approval gate | If Ryan changes the workflow |
| D-09 | Use Playwright for end-to-end tests; the first test covers the homepage | Verified in `playwright.config.ts` and `tests/homepage.spec.ts` | When test needs expand |
| D-10 | Colour tokens are CSS variables in `:root`, published to Tailwind with `@theme inline`, named like shadcn/ui so adding it later is easy; `--input` token added for form-field borders (4.8:1 contrast on cards). | CR-05 design foundations; CR-08 | When shadcn/ui is first needed |
| D-11 | Light theme only for now | CR-05 design foundations | If dark mode is wanted |
| D-12 | Folder conventions: `src/app` for routes only; `src/components/<area>/` for shared components (`layout/`, `brand/`, and later `ui/`); `src/lib/` for helpers when needed; `public/brand/` for brand assets; `tests/` for Playwright specs; kebab-case file names and named exports | CR-05 design foundations | If the project structure changes |
| D-13 | Next 16 images: `priority` is deprecated; small above-the-fold images use `loading="eager"`; `preload` is reserved for the single main hero image | CR-05 design foundations | When the main hero image is added |
| D-17 | Node 26 is the supported runtime (Active LTS from 2026-10-28 to 2029-04-30; Node 20 is end of life; the development machine runs 26). `.nvmrc` holds the major. No `engines` field until a hosting platform is chosen. Revisit in April 2027, when Node 27 arrives under the new yearly release model. | CR-07 | April 2027 |
| D-18 | Remote and push policy: private GitHub repository named `taisa-properties`; push only named branches (`main` and working branches); never `git push --mirror` (it would upload `refs/agents` refs); no force pushes. Changed 2026-12-03: the repository is public; the push rules stand. | CR-07 | If the repository workflow changes |
| D-19 | CI (`.github/workflows/ci.yml`) runs `npm ci`, `npm run check`, the Playwright tests and `npm audit --audit-level=high` on every branch push, using official `actions/*` pinned to major version tags (v6) with read-only permissions. The audit step can turn red because of newly published advisories, not code changes. | CR-07 | If CI changes |
| D-20 | Config files, scripts, tests and CI use `npm`, never `npm.cmd` (Windows-only); `npm.cmd` is only for typing in PowerShell | CR-07 amendment | If supported environments change |
| D-21 | Listings are read only through the async functions in `src/lib/listings/queries.ts`; sample data lives in one file and Phase 3 replaces the function bodies with database queries. | CR-08 | Phase 3 |
| D-22 | Sample data is labelled everywhere (badge and notice) and kept out of search engines; all three depend on each listing's `isSample` flag, so real data removes them automatically. | CR-08 | When real listings replace sample data |
| D-23 | Currency is KES and sizes are acres (with square metres shown); both are formatted in `src/lib/format.ts` (assumes a Kenyan business; confirm with the business). | CR-08 | Before real inventory |
| D-24 | Filters are a plain HTML GET form: values live in the URL, work without JavaScript, and filtered pages can be shared. | CR-08 | If filtering changes |
| D-25 | `src/components/common/` holds small components used across areas (for example `ButtonLink`); `src/components/listings/` holds listing components. | CR-08 | If component structure changes |
| D-26 | Supabase (PostgreSQL) is the backend. PostGIS and map columns are deferred to the Phase 5 migrations. | CR-09 | Phase 5 |
| D-27 | Database changes are SQL files in `supabase/migrations/`, applied by hand in the Supabase SQL Editor for now; adopt the Supabase CLI and automated deploys later. | CR-09 | Future deployment work |
| D-28 | Public (anonymous and signed-in) users get read-only access to published rows through row-level security. Explicit grants are included because Supabase stopped exposing new tables automatically. No write policies exist yet; admin writes arrive with authentication. | CR-09 | CR-10 |
| D-29 | Only the publishable key is used in application code. Secret keys and the database password never enter the repository, a file, a report or a chat. `.env.local` is gitignored; `.env.example` documents the names. | CR-09 | Authentication |
| D-30 | `LISTINGS_SOURCE=supabase` reads the database; anything else uses the sample data. CI and the default configuration use sample data, so builds do not depend on the database. | CR-09 | If the data-source configuration changes |
| D-31 | Staff sign in with Supabase Auth (email and password). Accounts are invite-only: public sign-up is switched off in the Supabase dashboard, and the owner creates each account there. | CR-10 | Authentication |
| D-32 | What a person may do comes from the `profiles` table (`super_admin`, `admin`, `viewer`), never from anything the user can edit. Roles are changed only in the SQL Editor. Even if sign-up were switched on, a new account has no profile and so sees only published listings. | CR-10 | Authentication |
| D-33 | Admin access is enforced three times: the proxy (`src/proxy.ts`), server-side checks on every page and action (`requireStaff`, `requireAdmin` in `src/lib/admin/auth.ts`), and database row-level security. Never rely on only one. | CR-10 | If authentication changes |
| D-34 | Sign-in cookies are HttpOnly, SameSite=Lax, and Secure in production; only server code touches them (there is no browser-side Supabase client). | CR-10 | Authentication |
| D-35 | The proxy uses `getClaims()`; pages and actions use `getUser()`, which asks the Auth server so a removed account is refused immediately. `getSession()` is never trusted. | CR-10 | Authentication |
| D-36 | `@supabase/ssr` is pinned exactly at 0.12.7. Next.js 16 uses `src/proxy.ts` (formerly middleware). | CR-10 | If dependencies or Next.js change |
| D-37 | Everything under `/admin` is hidden from search engines and not linked from the public site. | CR-10 | If the admin area changes |
| D-38 | Only publish and unpublish write data in CR-10. Each write action validates its input and treats the database as the final authority. | CR-10 | CR-11 |
| D-39 | Merge policy: merge locally with `git merge --ff-only`, then `git push origin main`. Do not use the GitHub merge button; it creates merge commits that make local and remote `main` diverge (as happened with PR #1). Push the branch first so CI runs before merging. | Divergence found in the 2026-12-01 audit | If the repository workflow changes |
| D-40 | End-to-end tests use sample data by default. To run them against the database, set `$env:E2E_LISTINGS_SOURCE = "supabase"` in PowerShell, run `npm.cmd run test:e2e`, then run `Remove-Item Env:E2E_LISTINGS_SOURCE`. Stop any running `npm run dev` first. Browse tests count only listings carrying the "Sample listing" badge. | Post-CR-11 fix | When a dedicated test database exists (OI-26) |
| D-41 | Audit log: database triggers on `land_listings` and `development_plots` write to `audit_logs` in the same transaction as the change. The actor comes from `auth.uid()` and is empty for changes made in the SQL Editor or dashboard. The actor has no foreign key, so deleting a staff account keeps the history. Updates store only the changed fields. Only super admins can read the log; nobody can write to it through the API, including the server-side role. | CR-12a | If the audit design changes |
| D-42 | Tables that hold personal data (customers, enquiries, chat messages) get audit triggers that record which fields changed, never the values. Listings and plots hold no personal data, so they log values. | CR-12a | Phase 6 |
| D-43 | Admin routes are always dynamically rendered because admin pages depend on who is signed in, including builds without Supabase settings. | CR-12b Stage 1 | If admin rendering requirements change |
| D-44 | The audit viewer is super-admin-only, uses the session client and allow-listed GET filters, loads 25 rows per page with an exact count, renders values as text, and shows Nairobi time; it assumes a Kenyan business as in D-23. | CR-12b Stage 2 | If audit-page requirements change |
| D-45 | Listing type cannot be changed in the edit form. | Development plots depend on listing identity and kind; changing kind could invalidate plots or require clearing parcel data. | If the listing model changes |
| D-46 | A listing's slug stays fixed when its title changes. | Existing public links have no redirect mechanism. | If redirects are introduced |
| D-47 | Saving edits to a published listing updates the public page immediately, with a notice on the edit page. | Public listing routes render dynamically; staged publishing is outside this feature. | If a preview or staging workflow is added |
| D-48 | Sample and archived listings cannot be edited; the page and action refuse them. | Sample seed data must stay unchanged, and archived listings are not active inventory. | If sample conversion or archived restoration is designed |
| D-49 | A second concurrent edit is refused when `updated_at` changed since the edit page loaded. | Prevents a later save from silently overwriting another staff member's changes. | If concurrency handling changes |
| D-50 | Admins and super admins can archive and restore non-sample listings; restore always returns a listing to draft. | Archive hides a listing from the public and can be undone without publishing it again. | If listing lifecycle rules change |
| D-51 | Archive and restore eligibility, sample protection, and the `updated_at` check are conditions in the single status-update statement. | Checking and changing the row in separate steps could act on a listing that changed in between. | If status updates change |
| D-52 | Publish and unpublish updates only apply to draft or published listings, never archived listings. | Archived listings must be explicitly restored before they can be published again. | If publication lifecycle rules change |
| D-53 | Permanent delete is for super admins only, for non-sample drafts or archived listings with no plots, after typing the title. A published listing must be unpublished or archived first. | Prevents accidental deletion of samples, published inventory, or developments that still contain plots. | If listing deletion rules change |
| D-54 | The database also limits listing deletes to super admins through `20261209000000_super_admin_delete_listings.sql`; the plot delete policy is unchanged. | Website authorization alone can be bypassed through direct database API access. | If database delete policies change |

## Open items

| ID | Item | Impact | Proposed handling | When |
|---|---|---|---|---|
| OI-01 | No CI | Checks are manual | Resolved by CR-07: GitHub Actions runs lint, typecheck, build, Playwright, and audit with `npm ci` on a clean runner | CR-07 |
| OI-02 | Non-standard Tailwind wiring | It works but differs from the documented PostCSS route | Decide separately whether to migrate. shadcn/ui uses the same `:root` plus `@theme inline` pattern, so the tokens are name-compatible; the shadcn CLI itself has not been tested against this Tailwind wiring. | Separate change request |
| OI-03 | `@types/node` major 20 vs Node major 26 | Types and runtime policy are not aligned | Resolved by CR-07: Node 26 policy and matching type definitions are in place | CR-07 |
| OI-04 | `minimatch` override | Temporary dependency workaround, pinned exactly to 11.0.10 (D-06); an exact pin does not pick up future patches by itself | Upgrade `typescript-eslint` (8.73.0 and later use minimatch ^11.0.1), then try removing the override; re-check whenever the CI audit step turns red | Dependency maintenance |
| OI-05 | Agent checkpoint refs | Extra refs appear in Git tooling | Keep them; inspect with `git log --branches` | Ongoing |
| OI-06 | Design placeholders | The landing page copy is still temporary | Keep the copy temporary until product content is approved | Ongoing |
| OI-07 | The full specification is not in the repository | Future sessions still lack the full project protocol | Agent rules added to `AGENTS.md` (CR-06); store the full specification separately | Ongoing |
| OI-08 | `README.md` is starter documentation | Resolved by the project README replacement | No further action for CR-06 | Resolved by CR-06 |
| OI-09 | Dark mode not provided | The current design is light only | Add a dark token set if dark mode is wanted | Future design work |
| OI-10 | Logo and icons were placeholders | They needed replacement with real brand assets; the apple icon had transparent corners | Resolved by the approved company logo and app-icon update on `feat/company-logo` | Resolved by company logo update |
| OI-11 | Inter uses `next/font/google` | Builds need network access to fetch the Inter font | Consider self-hosting if offline builds are ever required | Deployment planning |
| OI-12 | There is no mobile menu | Resolved by `187e8bf`: the navigation now includes a responsive mobile menu | No further action | Resolved by `187e8bf` |
| OI-13 | Footer contact details are a placeholder | Real contact details and legal pages are not available | Add them when available | Future content work |
| OI-14 | There is no remote repository, so the project has no off-machine backup | The project has no off-machine backup | Resolved by CR-07: private remote backup is configured and `main` plus working branches are pushed | CR-07 |
| OI-15 | GitHub Actions are pinned to major version tags, not commit hashes | Supply-chain changes can occur within a major tag | Consider hash pinning and Dependabot later | Future infrastructure work |
| OI-16 | CI does not save Playwright reports or screenshots on failure | Browser-test diagnostics are limited | Add an artifact upload; verify the current version of `actions/upload-artifact` first | Future CI work |
| OI-17 | Branch protection is not enabled | Merges into `main` are not gated by required CI | Branch protection is available on public repositories. Whether to enable it is Ryan's decision; required pull requests could conflict with D-39's direct-push policy. | Future repository administration |
| OI-18 | No pagination | Fine for six listings; real data will need pagination | Add pagination when listing volume grows | Phase 3 |
| OI-19 | Listing images are placeholder graphics | Listings need real images before production | Add uploads and real listing media | Phase 4 |
| OI-20 | KES, acres, and Kenyan place names are assumptions | Business presentation may require different currency, units, or locations | Confirm with the business | Before real inventory |
| OI-21 | The Free plan pauses a project after 7 days of inactivity and has no backups | Development data can become unavailable or unrecoverable | Upgrade to Pro or arrange backups before real inventory is entered | Before real inventory |
| OI-22 | Migrations are applied manually | Schema changes are not automated | Adopt the Supabase CLI and a deploy step | Future infrastructure work |
| OI-23 | Supabase has no Africa region | Network latency is a trade-off | Place the web host in the same region as the database | Deployment planning |
| OI-24 | There is no friendly error page if the database is unreachable | Visitors see the default error page | Add a database-unavailable error state | CR-10 or later |
| OI-25 | All listings are loaded and filtered in memory | Large inventories need database-side filtering and pagination | Move filtering and pagination into the database as inventory grows | Phase 3 continuation |
| OI-26 | CI tests run on sample data | The database path is not exercised on GitHub | Local database-mode runs exist (D-40); add a CI database job against a dedicated test project later | CI maintenance |
| OI-27 | Multi-factor authentication is not enabled for admin accounts | Admin account compromise could have a larger impact | Enable MFA before real inventory or customer data | Before real inventory |
| OI-28 | The audit log has no viewer page | Changes to listings and plots are recorded (CR-12a) but can only be read in the Supabase SQL Editor | Resolved by CR-12b Stage 2: added a read-only audit page for super admins | CR-12b Stage 2 |
| OI-30 | Signing in as a real admin is checked by hand | Automated tests cover only locked and signed-out behaviour | Complete real-account browser checks | Approval verification |
| OI-31 | Disabling public sign-up is a dashboard setting, not code | Sign-up could be enabled again in dashboard settings | Re-check it after Supabase changes; review password rules and session lifetime | Ongoing |
| OI-32 | Staff accounts and roles are managed only in the SQL Editor | Account administration is manual and not self-service | Add an account-management screen | Future administration work |
| OI-33 | The audit log covers only listings and plots | Staff role changes and future tables (customers, enquiries) are not logged | Add triggers when those tables exist; log changed field names, not values, for personal data (D-42) | With each new table |
| OI-34 | Audit log limits | The database owner can still edit the log in the SQL Editor; re-running `seed.sql` adds entries with no actor; the plot triggers and cascade deletes were tested only on a local Postgres copy, not on Supabase | Check the plot triggers when plot management is built; consider a tamper guard later | CR-13 and later |
| OI-35 | Multi-line listing descriptions are unchecked on the public page | Gate 2 confirmed real line breaks in audit Details, but the public-page display remains unverified | Verify the public listing and fix it if literal `\r\n` appears | Public-site follow-up |
| OI-36 | ESLint 9.39.5 is no longer supported | `npm.cmd view eslint@9.39.5 deprecated` returned "This version is no longer supported. Please see https://eslint.org/version-support for other options."; `npm.cmd view eslint dist-tags.latest` returned `10.16.0`; `npm.cmd outdated` listed `eslint 9.39.5 9.39.5 10.16.0` and `eslint-config-next 16.4.5 16.4.5 16.5.0` (exit 1). | Handle in a separate change request; first verify that `eslint-config-next` and `typescript-eslint` support the newer ESLint major. | Dependency maintenance |
| OI-37 | The audit viewer does not show staff names | Names would require a policy allowing super admins to read other staff profiles | Keep showing the role and short user id unless profile access is separately reviewed | Future audit-page change |
| OI-38 | Audit table filters need maintenance as new tables are added | New audit-triggered tables will not automatically appear in the table filter | Add each new table to the filter allow-list and label map when adding its audit trigger (OI-33) | With each new table |
| OI-39 | The audit viewer loads only one page of entries | The total count is exact, but large logs may make counting and paging less efficient | Revisit the query and pagination if the log grows large | As the log grows |
| OI-40 | Listing titles are best-effort; plot rows do not get a lookup | Earlier listing-change rows may show a short id, and plots do not have a title lookup until plot management exists | Keep the short-id fallback; consider plot lookups when plot management is built | CR-13 or later |
| OI-41 | The audit viewer shows an empty counter and Previous link for a page past the last page | Directly editing the URL can reach an empty page | Hide the counter and pager past the last page, in a later small change request | Later change request |
| OI-42 | `authenticated` has a table-wide update grant on `land_listings` | The database grant alone does not restrict updates to the intended listing columns or keep `kind` fixed | Optional hardening is column-level grants or a trigger that keeps `kind` fixed; needs a migration, so a separate change request if wanted | Separate change request |
| OI-43 | The Manage listings page has no status filter or pagination | Archived listings remain mixed alphabetically with active listings | Add a status filter when the list grows | As the list grows |
| OI-44 | It is undecided whether listings with enquiries can be deleted | A listing delete could remove or disconnect enquiry history | Before enquiries exist, decide whether to block deletion or preserve the enquiry history | Before Phase 6 |
| OI-45 | Listing images and documents are not removed from Supabase Storage when a listing is deleted | Stored files could become orphaned after media uploads are introduced | Include file cleanup in the listing-delete flow when Storage assets exist | When listing media is added |
| OI-46 | The plots foreign key uses `on delete cascade`, and the plot check and listing delete are separate operations | A plot added between the check and delete could be cascade-deleted | When plot management is built, decide whether to change the foreign key to restrict deleting developments with plots | Before plot management |
| OI-47 | `npm.cmd run verify:db` expects six sample listings and 11 plots | Removing samples causes the sample verification (and likely database-mode browse tests) to fail | Update verification and browse tests when Ryan removes the sample data | When samples are removed |
| OI-48 | Admin sign-in fails through a VS Code Dev Tunnel when its public origin differs from the internal host | Next.js rejected the sign-in Server Action | Resolved by the development-only Server Actions origin configuration; Ryan confirmed sign-in works on phone on 2026-12-14 | Resolved by forwarded admin login fix |

## Roadmap status

| Phase | Items | Status |
|---|---|---|
| Phase 1, Foundation | Initialise Next.js; confirm app runs | Verified |
| Phase 1, Foundation | Basic project structure; styling and design foundations | Approved via CR-05 |
| Phase 1, Foundation | Git | Approved via CR-03 |
| Phase 1, Foundation | Documentation | Approved via CR-04 |
| Phase 2, Public website foundation | Basic navigation and responsive layout | Approved via CR-06 (site shell only; each new page must still be checked at phone width) |
| Phase 2, Public website foundation | Homepage structure | Planned |
| Phase 2, Public website foundation | Listing card component | Approved via CR-08 (sample data only) |
| Phase 2, Public website foundation | Browse listings page | Approved via CR-08 (sample data only) |
| Phase 2, Public website foundation | Individual listing details page | Approved via CR-08 (sample data only) |
| Phase 3, Database and authentication | Set up the backend service | Approved via CR-09 |
| Phase 3, Database and authentication | Create database migrations | Approved via CR-09 |
| Phase 3, Database and authentication | Build listing tables | Approved via CR-09 |
| Phase 3, Database and authentication | Connect listings to the website | Approved via CR-09 |
| Phase 3, Database and authentication | Configure authentication | Approved via CR-10 |
| Phase 3, Database and authentication | Add administrative access controls | Approved via CR-10 |
| Phase 4, Listing management | Admin, dashboard, listings, images, developments, plots | In progress (publishing, draft creation, audit logging, CR-13 Stages 1-2, and CR-14 Stages 1-2 approved; images, developments and plots remain) |
| Phase 4, Listing management | Admin login | Approved via CR-10 |
| Phase 4, Listing management | Dashboard layout | Approved via CR-10 |
| Phase 4, Listing management | Publish or unpublish a listing | Approved via CR-10 |
| Phase 4, Listing management | Read-only audit log viewer for super admins | Approved via CR-12b Stage 2 |
| Phase 5, Interactive maps | Map, markers, boundaries, amenities, directions | Planned |
| Phase 6, Customer enquiries and CRM | Enquiries, profiles, pipeline, notes, visits, WhatsApp | Planned |
| Phase 7, LandGuide chatbot | Widget, guided search, matching, enquiry capture, escalation | Planned |
| Phase 8, Analytics | Events, listing/enquiry tracking, dashboard, charts, conversion reporting | Planned |
| Phase 9, Production readiness | Mobile, PWA where appropriate, SEO, security, performance, deployment, backups | Planned |

Phases 2 onward use clearly labelled seed data until the database exists. Seed data must never be presented as real inventory.

## Standing project rules

- Keep the website, chatbot, CRM, analytics, and administration in one connected backend and database.
- Do not create real-estate agent accounts, commissions, or agent dashboards.
- Protect customer records, enquiries, private chats, administration, and confidential documents.
- Read availability from the database, and validate important inventory changes with transactions.
- Label indicative geographic boundaries separately from legally verified survey information.
- Do not present clicks, visits, reservations, enquiries, or listing views as stronger events than they are.
- Clearly label seed data and never present it as company inventory.
- Prefer affordable and open-source choices, explaining free-tier limits before relying on them.
- Work one small feature at a time, run it, test it, and wait for `APPROVED`, `ERROR`, `MODIFY`, or `EXPLAIN`.

The full project specification and development protocol are not yet stored in this repository.

## Planned technology decisions (not yet made)

- Backend, authentication, and storage: Supabase with PostgreSQL and PostGIS is the planned starting point; verify compatibility, limits, and cost at Phase 3.
- Mapping: MapLibre GL JS with a compatible drawing library is the starting candidate; verify maintenance, compatibility, license, limits, and cost first.
- Analytics: Google Analytics 4, optional PostHog, PostgreSQL first-party event tables, and Recharts are candidates; keep personal data out of third-party tools.
- Communication: choose a transactional email provider; use WhatsApp click-to-chat first.
- UI: shadcn/ui and Lucide icons are planned and not installed.
- Hosting: choose a Next.js-compatible affordable host and verify its supported Node version.

## How to work in this repository

Available commands (all exist in package.json):

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run check
npm.cmd run test:e2e
npm.cmd run build
npm.cmd run dev    # not run in CR-04
npm.cmd run start    # not run in CR-04
```

`npm.cmd run typecheck` runs `next typegen && tsc --noEmit`. `npm.cmd run check` runs lint, typecheck, and build. The CR-04 Stage 1 gate ran `npm.cmd run check` and `npm.cmd run test:e2e`.

Work on a branch named for the work, keep commits small, and merge into `main` only after Ryan replies `APPROVED`. Use `git log --branches` for normal project history; agent checkpoint refs are intentionally kept outside the normal branch view.

Expected response words are `APPROVED`, `ERROR`, `MODIFY`, and `EXPLAIN`.

## Recommended next step

**Recommended; Ryan decides.**

1. Work on the company logo and requirements tracker on separate branches as Ryan requested; stop at their review gates.
2. **Image uploads:** Supabase Storage.
3. **Customer records and maps:** enquiry form/customer records (Phase 6), then maps (Phase 5).
4. **Production hosting:** Hosting and a production deployment plan, including the database plan (OI-21).

Seed data is temporary and must never be presented as real inventory.

## How to update this file

After each feature is **Approved**, add one change-log entry using the template in CR-04 Appendix C, update the Snapshot and Roadmap status, move resolved open items out and note them in the entry, and update `Last updated`. Never mark work complete because code exists. Record approval only when Ryan has replied `APPROVED`.
