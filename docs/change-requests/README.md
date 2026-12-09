# Change-request briefs

This folder archives the briefs given to the coding agent for each change request (CR). They are historical records of what was asked, not live instructions. Do not re-run an archived brief.

When a brief and what actually happened differ, `PROJECT_PROGRESS.md` is the source of truth.

| Brief | Outcome note |
|---|---|
| `CR-03.md` | Executed 2026-11-08. The Stage A audit proposed deleting the agent checkpoint refs (`refs/agents/...`); that step was skipped by decision (D-07). |
| `CR-04.md` | Executed 2026-11-08. The approval message corrected wording and widened the Stage 2 edit list; the changes landed in commits `7881940` and `2bf977b`. |
| `CR-05.md` | Executed 2026-11-09. Added design foundations, layout primitives, placeholder brand assets, and six Playwright tests. Logo placeholder hash amended in chat; the download re-encoded the PNG. |
| `CR-06.md` | Executed 2026-11-09. Added the site shell, project rules, README, and 12 Playwright tests. |
| `CR-07.md` | Executed 2026-11-10. Added Node 26 policy, GitHub Actions CI, and remote backup. CI exposed a Windows-only `npm.cmd` in `playwright.config.ts` and it was fixed. |
| `CR-08.md` | Executed 2026-11-11. Added sample listings, browse and details pages, filters, sorting, plot tables, sample labelling, and 11 Playwright tests. |
| `CR-09.md` | Executed 2026-11-17. Added Supabase schema and seed data, an opt-in database listing source, row-level security verification, and 25-test sample/database validation. |
| `CR-10.md` | Executed 2026-11-19. Added invite-only staff sign-in, role-based admin authorization, database write policies, publish and unpublish actions, and 30-test sample/database validation. |
| `CR-11.md` | Executed 2026-12-01. Added admin-only listing creation with shared server-side validation, title-based slug generation with collision suffixes, and draft-only saving. |
| `CR-12b.md` | Stage 1 and Stage 2 approved (2026-12-04). Added per-request admin rendering, public-repository documentation, and a read-only audit log page restricted to super admins. |
| `CR-13.md` | Stage 1 approved (2026-12-07); Stage 2 approved (2026-12-08). Added shared listing form fields and UUID validation, then listing editing for non-sample, non-archived rows. |
| `CR-14.md` | Stages 1-2 approved (2026-12-09). Added archive, restore and super-admin permanent-delete flows, database policy migration file, and audit titles for removed listings. |

New briefs are saved here as `CR-NN.md` before the agent runs them. Each new brief must end with `Directive items touched: #__ (list), with the test or check that proves each`, as described in `docs/REQUIREMENTS_TRACKER.md`. Existing briefs remain historical and are not retroactively changed.
