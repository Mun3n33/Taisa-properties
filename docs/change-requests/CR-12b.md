# CR-12b: Audit log page, admin hardening and housekeeping

- Phase / feature: Phase 4, Listing management (administrative accountability)
- Status: Planned
- Branches: Stage 1 `chore/admin-dynamic-and-housekeeping`, then Stage 2 `feat/audit-log-page` (each from an up-to-date `main`, one after the other)
- Scope approved by Ryan: pending (Ryan replies `APPROVED` to start Stage 1)
- Brief written: 2026-12-03, after a handover audit of `main` at commit `baefa5f`

## How to use this brief

Read `AGENTS.md` and `PROJECT_PROGRESS.md` first, then this brief. Do Stage 1 only and stop at its gate. Do not start Stage 2 until Ryan has replied `APPROVED` to Stage 1 and Stage 1 is merged.

The findings below were made by reading the repository over GitHub and building a scratch copy. They were not made on Ryan's machine. Re-check each finding before acting on it. If anything differs from this brief, stop and report instead of improvising. Report only what you ran and what it returned.

Reply words from Ryan: `APPROVED`, `ERROR`, `MODIFY`, `EXPLAIN`.

## Starting checks (before any change)

1. Run `git --no-pager status`, `git --no-pager fetch` and `git --no-pager log --oneline -3`. You must be on `main`, level with `origin/main`, with a clean tree. The only untracked file allowed is `docs/change-requests/CR-12b.md` (this brief, saved by Ryan).
2. On unchanged `main`, run `npm.cmd run check`, `npm.cmd run test:e2e`, `npm.cmd audit` and `npm.cmd run verify:db`. Report the results. This is the baseline for spotting regressions.
3. If anything fails, or `main` is not level with `origin/main`, stop and report.

---

# Stage 1: Admin hardening and housekeeping

Branch: `chore/admin-dynamic-and-housekeeping` (from `main`).

## Why (findings from the 2026-12-03 audit)

| # | Finding | Handled in |
|---|---|---|
| 1 | Built without the Supabase settings (as CI builds), `/admin`, `/admin/listings` and `/admin/listings/new` become pre-built **Static** pages that always redirect to sign-in. Built with the settings they are **Dynamic**. A host that supplies its settings only at run time would lock staff out of the admin area. This fails closed, so it is not a data leak. | Piece 2 |
| 2 | The repository was made public on 2026-12-03, but the docs still say private. The full history was scanned that day (all branches): no keys, no `.env` files, no Supabase project address, no personal data. | Piece 4 |
| 3 | `report.md` (the CR-10 final report) sits in the repository root. `AGENTS.md` says status reports go in chat only. Nothing links to it; only history entries in the progress log mention it. | Piece 3 |
| 4 | `npm` warns that ESLint `9.39.5` "is no longer supported". Nothing is broken. | Piece 5 (record only) |

## Pieces

1. **Save this brief.** The first commit on the branch is `docs: add change-request brief CR-12b`, containing `docs/change-requests/CR-12b.md`.

2. **Admin pages are always built per request.** In `src/app/admin/layout.tsx`, add `export const dynamic = "force-dynamic";` with a short comment saying why (admin pages depend on who is signed in). Change nothing else for this piece.
   - First read the "dynamic" section of `node_modules/next/dist/docs/01-app/02-guides/caching-without-cache-components.md`. This Next.js version differs from older ones. Confirm the setting is valid in a layout while Cache Components is off (D-02). If it is not valid, stop and report. Do not switch to another method without Ryan's approval.
   - Reviewer's result, for comparison only: in a scratch build with no Supabase settings the three routes showed `○`. With this one line added, every `/admin` route showed `ƒ`, both with and without the settings.
   - Your check: `npm.cmd run build` prints a route table. Every `/admin` route must show `ƒ`. Your local build reads Ryan's `.env.local`, so it cannot reproduce the "no settings" case. The CI build can, and Ryan checks that table (see the gate).
   - Playwright starts `npm run dev`, which always renders on request, so it cannot test this. Do not add a test that pretends to.
   - Record the choice as the next free decision number (D-43 at the time of writing).

3. **Remove the stale report.** Delete `report.md` with `git rm`. Leave the history lines in the progress log that mention it. Mention the removal in this CR's log entry.

4. **Make the docs say the repository is public.**
   - `PROJECT_PROGRESS.md` Snapshot, "Remote" row: public GitHub repository (since 2026-12-03); `main` and working branches only.
   - D-18: keep every rule. Add the sentence "Changed 2026-12-03: the repository is public; the push rules stand."
   - OI-17: add that branch protection is available on public repositories. Whether to enable it is Ryan's decision, and it could conflict with D-39 (direct pushes to `main`). Do not enable it or change any GitHub setting.
   - `AGENTS.md`, under "Product and business rules", add one bullet: "This repository is public (since 2026-12-03). Everything committed, including docs, branches and history, can be read by anyone. Never commit keys, passwords, sign-in email addresses, customer data or private business documents."
   - `docs/change-requests/README.md`: add the missing outcome row for `CR-11.md`, written from the CR-11 entry in the progress log. Do not create a `CR-12a.md`.
   - Leave all other historical log entries alone. They describe what was true at the time.

5. **Record the ESLint note.** Run `npm.cmd view eslint@9.39.5 deprecated`, `npm.cmd view eslint dist-tags.latest` and `npm.cmd outdated`. Add an open item (next free number, OI-36 at the time of writing) that quotes what those commands return, not numbers from this brief. Proposed handling: a separate change request, and before it, check that `eslint-config-next` and `typescript-eslint` support the newer ESLint major. **Do not change any dependency in this CR.**

6. **Checks, push, log.** Run `npm.cmd run check`, `npm.cmd run test:e2e` and `npm.cmd audit`. Push the branch so CI runs. Update `PROJECT_PROGRESS.md`: a change-log entry for Stage 1 (status Verified, not Approved), an approval-ledger row, the Snapshot "Remote" row, the new decision and the new open item.

## Gate 1: Ryan checks, then replies

1. CI is green on the branch.
2. In the GitHub CI log, open the step "Lint, type check and build". In the `Route (app)` table, `/admin`, `/admin/listings`, `/admin/listings/new` and `/admin/login` all show `ƒ`.
3. `npm.cmd run dev`: signed out, `/admin` goes to the sign-in page. Sign in as before; the dashboard and listings page still load.
4. `report.md` is gone, and the docs read correctly.

When Ryan replies `APPROVED`: record the approval on the branch, push, merge with `git merge --ff-only`, push `main`. Then stop. Stage 2 starts only when Ryan says so.

---

# Stage 2: Read-only audit log page

Branch: `feat/audit-log-page` (from the updated `main`).

## Goal

A page at `/admin/audit` where **super admins** can read the audit log created in CR-12a. Everyone else cannot reach it. This resolves OI-28.

## Pieces (each tested before the next starts)

1. Plain helper functions and their tests (no screens yet): label tables, filter and page parsing, value formatting, `formatDateTime` in `src/lib/format.ts`.
2. `requireSuperAdmin()` and the data reader `getAuditEntries()`.
3. The `/admin/audit` page: filters, table, details, pagination. The "Audit log" link in the admin bar. The "super admins only" message on the dashboard.
4. Best-effort record titles (one extra query), so "Changed" rows can name the listing.
5. Signed-out redirect test, log update. Then Ryan's manual checks.

## Out of scope

Editing listings (CR-13), archive or delete (CR-14), exporting or searching the log, showing staff names, any database change or migration, dependency updates, the ESLint upgrade, deployment.

## Rules this change must keep

- **Super admins only, enforced three times.** The proxy already covers `/admin/*`. The page calls `requireSuperAdmin()` before any query. The database policy "Super admins can read the audit log" decides last. Never rely on only one.
- **Read-only.** No server action, no insert, update or delete against `audit_logs`, no new policy, grant or migration. The only form is a plain GET filter form.
- Use `createSupabaseSessionClient()` only, so the signed-in person's rights apply. Never a `service_role` key, never `getSession()` for authorization, never a browser-side Supabase client. No new dependencies.
- **Everything in the address bar is untrusted.** `page`, `table` and `action` are checked against allow-lists or a whole-number test, and anything else is ignored. Do not look raw input up in an object (see the note in `src/lib/admin/lookup.ts`).
- **Show text as text.** React's normal rendering only. No `dangerouslySetInnerHTML`, no markdown or HTML rendering of logged values.
- Colours come from the design tokens in `src/app/globals.css`. No raw palette classes or hex colours. Follow the folder and naming rules in `AGENTS.md`.
- The admin layout already hides the page from search engines (D-37). Do not link it from the public site.
- **Honest wording.** The page may say entries are written by the database and cannot be edited or removed from this website. It must also say that changes made directly in the Supabase dashboard or SQL Editor are recorded without a person's name. It must not say "tamper-proof" or "complete". The log covers only `land_listings` and `development_plots` (OI-33), and the database owner can still edit it in the SQL Editor (OI-34).
- Future tables that hold personal data log field names only, never values (D-42). The page shows whatever is stored and never fetches the underlying record to fill gaps.

## What the page shows

Newest first (by `id`), 25 entries per page.

| Column | Shows |
|---|---|
| When | `occurred_at` in Nairobi time (`Africa/Nairobi`), with the time zone shown |
| Who | The role label from `ROLE_LABELS`, plus "user" and the first 8 characters of `actor_id`. If `actor_id` is empty: "Outside the website (for example the Supabase dashboard)" |
| What | Action label (`insert` = Added, `update` = Changed, `delete` = Removed) and table label (`land_listings` = Listing, `development_plots` = Plot) |
| Record | The listing title if known, else "Listing" plus the first 8 characters of `record_id`. For plot rows, "Plot A-01" when `plot_number` is in the stored row, else "Plot" plus the short id |
| Details | A `<details>` element. Added and Removed: every stored field and value. Changed: each name in `changed_fields` as old value, then new value |

- Values: strings are shown as they are (a real line break shows as a line break, not as the characters `\r\n`). `null` shows as "(empty)". Numbers and booleans show as text. Objects and arrays show as JSON. Long values sit in a box that scrolls instead of stretching the page.
- Filters (a plain GET form, working without JavaScript, like D-24): Table (all, Listing, Plot), Action (all, Added, Changed, Removed), a Filter button and a Clear link. Previous and Next links keep the filters. Show "Page X of Y (N entries)".
- States: no entries at all ("No changes have been recorded yet."), no entries for the chosen filters, and a page number past the last page ("No entries on this page", with a link to page 1).
- Tables scroll sideways inside their own box. The page itself must not scroll sideways at phone width.

## Data rules

- `getAuditEntries()` selects exactly these columns from `audit_logs`: `id, occurred_at, table_name, record_id, action, actor_id, actor_role, changed_fields, old_values, new_values`. It orders by `id` descending, uses `count: "exact"` and `.range()`, and applies `.eq()` for a valid filter.
- A page past the last page: PostgREST may answer with a "range not satisfiable" error (code `PGRST103`). Test what the database really returns for `?page=9999`. Treat that one code as an empty page. Any other error is thrown, like the other admin readers (`src/lib/admin/listings.ts`), so the default error page appears and no database text reaches the screen.
- Piece 4, titles: one extra query on `land_listings` (`id, title`, `.in("id", ids)`) for the listing ids on the page. It is best effort. If it fails, or the listing no longer exists, show the short id. Log the failure on the server only. It must never break the page.
- `requireSuperAdmin()` goes in `src/lib/admin/auth.ts` next to `requireAdmin()`. It calls `requireStaff()`, then sends anyone who is not a `super_admin` to `/admin?error=super-admin-only`. The dashboard shows "Only super admins can view the audit log." for that key.
- The admin bar shows the "Audit log" link only when `staff.role === "super_admin"`.

## Tests

- `tests/audit-log.spec.ts`: plain functions only, no browser. Cover:
  - Page parsing: default is 1; "3" gives 3; "0", "-1", "abc", "1.5" and an absurdly large number fall back safely; an array value uses its first item.
  - Filter parsing: valid values pass; anything else, including `__proto__`, `constructor` and a `<script>` string, is ignored.
  - `formatAuditValue`: a string containing `\r\n` is unchanged; `null`, booleans, numbers, objects.
  - Short id, actor description (including the empty-actor wording), and `formatDateTime` (check it contains the expected year and the Nairobi hour, not an exact full string).
- `tests/admin.spec.ts`: add `/admin/audit` to the signed-out redirect test.
- Do not change `verify:db`. CR-12a already checks that the public can neither read nor write the log.
- Signed-in behaviour is checked by hand (OI-30). Do not invent sign-in tests.
- Run `npm.cmd run check`, `npm.cmd run test:e2e`, `npm.cmd audit` and `npm.cmd run verify:db`. Report the real test count.

## Files

- Create: `src/lib/admin/audit-log.ts`, `src/app/admin/(protected)/audit/page.tsx`, `tests/audit-log.spec.ts`, and one small component for the details view in `src/components/admin/` if the page gets long.
- Modify: `src/lib/admin/auth.ts`, `src/lib/format.ts`, `src/components/admin/admin-bar.tsx`, `src/app/admin/(protected)/page.tsx`, `tests/admin.spec.ts`, `README.md` (one sentence in "Admin area"), `docs/change-requests/README.md` (a `CR-12b.md` outcome row), `PROJECT_PROGRESS.md`.
- No database changes. No new dependencies.

## Log update (end of Stage 2)

Add a change-log entry (Verified, not Approved), an approval-ledger row, and the new Snapshot facts (the route `/admin/audit` and the real test count). Mark OI-28 resolved. Add decisions and open items using the next free numbers:

- Decision: the audit page design (super admins only, session client, GET filters, 25 per page, text-only rendering, Nairobi time shown, assumes a Kenyan business like D-23).
- Open item: "Who" shows role and a short user id, not a name. Names would need a policy letting super admins read other staff profiles, which needs its own careful review.
- Open item: when new tables get audit triggers (OI-33), add them to the table filter's allow-list and label table.
- Open item: only the 25 rows of a page are loaded, but the row count is exact. Revisit if the log grows large.
- Open item: "Changed" rows name a listing only through the best-effort lookup. Plot rows have no lookup until plot management exists.

## Known limitations

- Staff appear as a role plus a short user id.
- A listing that has been removed shows its title only on its "Removed" row. Earlier "Changed" rows for it show the short id.
- No search, no export, no date filter.
- Entries from the SQL Editor or dashboard have no person recorded by design.

## Gate 2: Ryan's manual checks (real super admin account)

1. Signed out: `/admin/audit` goes to the sign-in page.
2. Signed in as super admin: the page loads, newest first. Entries from the 2026-12-02 CR-12a tests are there, including the dashboard delete shown as made outside the website.
3. Add a draft test listing whose description has several lines (press Enter between lines). A new "Added" row appears at the top. Open Details: the description shows real line breaks. This also answers the audit-log half of OI-35.
4. Publish that draft, then unpublish it straight away. Two "Changed" rows appear. Each names the test listing and shows `publication_status` going draft to published, then back.
5. Filter by Plot: the empty-filter message appears. Filter by Removed: the earlier dashboard delete appears. Click Clear.
6. Visit `?page=9999`: the friendly "No entries on this page" message, not an error page. Visit `?page=abc`, `?table=evil` and `?action=<script>`: the page loads normally and ignores them.
7. Phone width (375 px in the browser tools): the page does not scroll sideways.
8. If Ryan has an `admin` or `viewer` account: no "Audit log" link; `/admin/audit` goes to the dashboard with the "Only super admins" message. If no such account exists, say so. Do not create one just for this test.
9. Clean up: delete the test listing in the Supabase SQL Editor, as in CR-11. That delete is itself logged with no person, which is expected.

When Ryan replies `APPROVED`: record the approval on the branch, push, merge with `git merge --ff-only`, push `main`.

## Decisions for Ryan (not part of this CR; the agent must not act on them)

- Keep the repository public, or make it private again? If private, the wording added in Stage 1 must be updated in the same four places.
- The remote branch `feat/listing-create` holds only a GitHub-made merge commit ("Merge pull request #2 from Mun3n33/main") and no unique work. Report what `git --no-pager log --oneline origin/main..origin/feat/listing-create` shows. Deleting it needs Ryan's explicit approval, because deleting remote branches is on the "ask first" list in `AGENTS.md`.
- Whether to turn on branch protection for `main`. It is a GitHub setting, free on public repositories. Required pull requests would conflict with the direct-push merge policy in D-39, so decide before enabling.

## Approval

Scope approved by Ryan: pending. Each stage, and each finished change, needs `APPROVED` after testing. Nothing is Approved until Ryan says so.
