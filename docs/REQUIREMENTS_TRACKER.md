# Taisa Properties: Requirements Tracker

Tracks the 120-item Master Directive against the build phases.

Nothing in the Status column is verified yet. The starting statuses are assumptions, set from the phase each item belongs to. An item only moves to `Verified Existing` or `Implemented` when the agent has run a check and written the evidence in the last column.

## How this is used

1. Every change request (CR) brief gets a line: **Directive items touched: #x, #y.**
2. The Gate report for that CR updates the Status and Evidence columns for those items only.
3. After the last build phase, run the full six-stage audit from the Master Directive. Most rows should already be `Verified Existing`.
4. Final statuses are only the five from the directive: Implemented, Verified Existing, N/A, Blocked, Failed.

### Status key

| Status | Meaning |
|---|---|
| To audit | The feature exists (or should by now). Not yet checked against this item. |
| Not yet applicable | The feature this item protects has not been built. Resolves at the phase shown. |
| Proposed N/A | Probably does not apply. Needs a recorded reason (decision log) before it is final. |
| Implemented / Verified Existing / N/A / Blocked / Failed | Final statuses, with evidence. |

## Standing definition of done (applies to every CR from now on)

A CR is not ready for `APPROVED` unless, for the code it touches:

- [ ] Every new table has Row-Level Security in the same migration as the table (#4).
- [ ] Every new page and action checks access on the server as its first line, not only in the proxy (#6, #7).
- [ ] Every action writes an explicit list of allowed fields, never the whole form (#8).
- [ ] Every input is validated on the server with a strict schema (#14, #13).
- [ ] Every user-written text is rendered escaped (#15).
- [ ] Every form has a success state, a field-level error state and a failure state (#32, #33, #115, #116).
- [ ] Every async screen has loading, empty and failed-request states (#85, #86, #87).
- [ ] Every destructive action has an explicit confirmation (#117).
- [ ] Every write that can be repeated is safe to repeat (no duplicate records) (#89).
- [ ] No secret in the repo or in browser code (#1, #2).
- [ ] `npm run check`, `test:e2e`, `npm audit` pass (#20).
- [ ] New screens checked at 320, 390, 768, 1280 and 1920 px: no sideways scroll, 44 px tap targets (#21, #36, #40).
- [ ] Keyboard-only walk-through of the new screens, with visible focus (#55).
- [ ] No third-party script added without an entry in `DATA_INVENTORY.md` (#48).
- [ ] No invented content: no fake reviews, claims, prices, amenities or boundaries (#34, #51, #52).

## Phase gate (end of each build phase, in addition to the CR gates)

Run the full set of build, lint, typecheck, `npm audit` and `verify:db`. Then re-run the items in the "Re-verify" column for that phase. Tag the release (`phase-N-complete`).

## The 120 items

Phases: P1 Foundation, P2 Public site, P3 Database and auth, P4 Listing management, P5 Maps, P6 Enquiries and CRM, P7 LandGuide, P8 Analytics, P9 Production. "Every" means every feature that adds the relevant thing.

### Stage 1: Security and data protection

| # | Requirement | Build in | Re-verify | Status | Evidence |
|---|---|---|---|---|---|
| 1 | Hide API keys | P1 | Every gate, P9 | To audit | |
| 2 | Purge Git secrets | P1 | P3, P9 | To audit | Scan history with redacted output; never print secret values or rewrite public history without approval |
| 3 | Public database keys used correctly | P3 | P5 (map key), P9 | To audit | |
| 4 | Row-Level Security | P3 | Every new table | To audit | |
| 5 | Encrypt sensitive data | P3 | P9 | To audit | |
| 6 | Server-side authentication | P4 | Every admin feature | To audit | |
| 7 | Lock record access (no IDOR) | P4 | P6 | To audit | |
| 8 | Block field tampering | P4 | Every form | To audit | |
| 9 | Secure session cookies | P3 | P9 | To audit | |
| 10 | Hash passwords | P3 (delegated to auth provider) | P9 | To audit | Verify provider settings |
| 11 | Rate limit login | P4 | P9 | To audit | |
| 12 | Bot protection on public forms | P6 | P9 | Not yet applicable | Needs enquiry form |
| 13 | Parameterize queries | P3 | Every gate | To audit | |
| 14 | Validate all input | Every | Every gate | To audit | |
| 15 | Escape user content | P2 | P4, P6, P7 | To audit | |
| 16 | Restrict file uploads | P4 | P9 | Not yet applicable | No uploads yet |
| 17 | Trim API responses | P3 | Every gate | To audit | |
| 18 | Security headers | P1 (baseline), P9 (CSP enforced) | P5 (map sources) | To audit | |
| 19 | Force HTTPS | P9 | P9 | Not yet applicable | At deployment |
| 20 | Scan dependencies | Every gate | Every gate | To audit | `npm audit` already in checks |

### Stage 2: Core functionality, navigation and mobile UX

| # | Requirement | Build in | Re-verify | Status | Evidence |
|---|---|---|---|---|---|
| 21 | No horizontal scroll | P2 | Every gate | To audit | |
| 22 | Find broken links | P2 | P9 | To audit | |
| 23 | Mobile menu | P2 | Every gate | To audit | |
| 24 | Favicon | P1 | P9 | To audit | |
| 25 | Page titles | P1 | P9 | To audit | |
| 26 | Meta descriptions | P2 | P9 | To audit | |
| 27 | Footer links | P2 | P9 | To audit | |
| 28 | Custom 404 | P1 | P9 | To audit | |
| 29 | Dynamic copyright year | P2 | P9 | To audit | |
| 30 | Compress images | P2 | P4 (uploads), P9 | To audit | |
| 31 | No broken buttons | Every | Every gate | To audit | |
| 32 | Success messages | Every | Every gate | To audit | |
| 33 | Error messages | Every | Every gate | To audit | |
| 34 | No placeholder text | P2 | P9 | To audit | Sample data stays labelled, then removed |
| 35 | No unused navigation | P2 | Every gate | To audit | |
| 36 | Fix mobile overflow | P2 | Every gate | To audit | |
| 37 | Clickable logo | P2 | P9 | To audit | |
| 38 | Clickable phone number | P2 | P9 | To audit | Needs real number |
| 39 | Clickable email | P2 | P9 | To audit | Needs real address |
| 40 | Mobile optimise (44 px targets) | P2 | Every gate | To audit | |

### Stage 3: Legal, privacy and accessibility

| # | Requirement | Build in | Re-verify | Status | Evidence |
|---|---|---|---|---|---|
| 41 | Privacy policy | P6 (draft) | P9 (final, lawyer review) | Not yet applicable | Confirm jurisdiction first |
| 42 | Terms of service | P6 (draft) | P9 (final, lawyer review) | Not yet applicable | |
| 43 | Refund policy | n/a | n/a | Proposed N/A | No payments exist |
| 44 | Cookie policy | P8 | P9 | Not yet applicable | |
| 45 | Cookie consent banner | P8 | P9 | Not yet applicable | Before any non-essential tracker |
| 46 | Form consents | P6 | P9 | Not yet applicable | No pre-ticked boxes |
| 47 | No unnecessary data | P3 | P6 | To audit | |
| 48 | Audit third-party scripts and SDKs | P5, P7, P8 | P9 | To audit | Keep `DATA_INVENTORY.md` current |
| 49 | No dark patterns | Every | P9 | To audit | |
| 50 | No hidden fees | P2 | P9 | To audit | Needs: what buyers pay beyond the price |
| 51 | No fake reviews | P2 | P9 | To audit | |
| 52 | No unsupported claims | P2 | P5 (verified vs indicative boundaries), P9 | To audit | |
| 53 | Alt text | P2 | Every gate | To audit | |
| 54 | Colour contrast (WCAG AA) | P1 | Every gate | To audit | |
| 55 | Keyboard navigation | P1 | Every gate | To audit | |
| 56 | Business details | P2 | P9 | To audit | Needs real details |
| 57 | Age consent (children's data) | P6 | P9 | Not yet applicable | Likely N/A, record the reason |
| 58 | Unsubscribe link | n/a | n/a | Proposed N/A | Until marketing email exists |
| 59 | Font and image licences | P1 | P9 | To audit | Needs photo ownership confirmation |
| 60 | Data deletion request process | P6 | P9 | Not yet applicable | |

### Stage 4: Bespoke UI, copy and visual design

Build the tokens in P1. Everything here is then a rule applied to each screen and checked at each gate.

| # | Requirement | Build in | Re-verify | Status | Evidence |
|---|---|---|---|---|---|
| 61 | No generic purple-to-blue gradient | P1 | Every gate | To audit | |
| 62 | No gradient hero text | P1 | Every gate | To audit | |
| 63 | No emojis in headings | P1 | Every gate | To audit | |
| 64 | Deliberate typography | P1 | P9 | To audit | |
| 65 | No repetitive coloured-border cards | P1 | Every gate | To audit | |
| 66 | No generic glassmorphism | P1 | Every gate | To audit | |
| 67 | Dark mode contrast | P1 | P9 | To audit | Only if dark mode ships |
| 68 | No repetitive three-icon grids | P2 | P9 | To audit | |
| 69 | No generic badge above every headline | P2 | P9 | To audit | |
| 70 | Purposeful iconography | P1 | Every gate | To audit | |
| 71 | Customise UI components | P1 | P9 | To audit | |
| 72 | No content-hiding scroll animations | P1 | Every gate | To audit | |
| 73 | No cursor-following effects | P1 | P9 | To audit | |
| 74 | Better button states | P1 | Every gate | To audit | |
| 75 | Consistent spacing | P1 | Every gate | To audit | |
| 76 | Clean punctuation in copy | P2 | P9 | To audit | |
| 77 | No generic buzzwords | P2 | P9 | To audit | |
| 78 | No forced serif italics | P1 | P9 | To audit | |
| 79 | Avoid generic font pairings | P1 | P9 | To audit | |
| 80 | No grain over gradients | P1 | P9 | To audit | |

### Stage 5: Reliability, performance and production scale

| # | Requirement | Build in | Re-verify | Status | Evidence |
|---|---|---|---|---|---|
| 81 | Rate limiting | P4 (login), P6 (enquiries) | P9 | To audit | |
| 82 | API and payload limits | P4 | Every gate | To audit | |
| 83 | Spending caps and billing alerts | P5, P7 | P9 | Not yet applicable | Map provider, any AI service |
| 84 | Error handling and boundaries | P1 | Every gate | To audit | |
| 85 | Loading states | Every | Every gate | To audit | |
| 86 | Empty states | Every | Every gate | To audit | |
| 87 | Failed-request handling | Every | Every gate | To audit | |
| 88 | API timeouts | P5 | P9 | Not yet applicable | |
| 89 | Prevent duplicate submissions | P4 | P6 (enquiries) | To audit | |
| 90 | Prevent duplicate payments | n/a | n/a | Proposed N/A | No payments exist |
| 91 | Optimise database queries | P3 | Every gate | To audit | |
| 92 | Database indexes | P3 | Every new table | To audit | |
| 93 | Paginate large results | P2 | P4 | To audit | CR-14 records OI-43 (no paging on Manage listings) |
| 94 | Compress files and responses | P9 | P9 | Not yet applicable | Check what the host does by default |
| 95 | Limit upload size | P4 | P9 | Not yet applicable | No uploads yet |
| 96 | Cache repeat requests | P3 | P9 | To audit | Never cache private data publicly |
| 97 | Uptime monitoring | P9 | P9 | Not yet applicable | |
| 98 | Error logging | P3 | P9 | To audit | No secrets or personal data in logs |
| 99 | Test simultaneous users | P4 | P6 | To audit | `updated_at` checks (CR-13, CR-14) |
| 100 | Test backup restore | P3 (decide) | P9 (prove) | To audit | Check what the Supabase plan includes |

### Stage 6: Interactive UX and quality of life

| # | Requirement | Build in | Re-verify | Status | Evidence |
|---|---|---|---|---|---|
| 101 | Dark mode toggle | P1 (tokens), P9 (ship) | P9 | To audit | Decide whether to ship it |
| 102 | Cookie banner | P8 | P9 | Not yet applicable | |
| 103 | Site search | P2 | P4 | To audit | |
| 104 | Back-to-top button | P2 | P9 | To audit | |
| 105 | Mobile menus (focus, backdrop) | P2 | Every gate | To audit | |
| 106 | Loading animations | P2 | P9 | To audit | |
| 107 | Hover states | P1 | Every gate | To audit | |
| 108 | Scroll progress bars | n/a | n/a | Proposed N/A | No long-form content |
| 109 | Copy button | P2 | P9 | To audit | Never expose private IDs |
| 110 | Print stylesheet | P2 | P9 | To audit | |
| 111 | Sticky headers | P2 | Every gate | To audit | |
| 112 | Skip to content | P1 | Every gate | To audit | |
| 113 | Password visibility toggle | P4 | P9 | To audit | Admin login |
| 114 | UTM tracking | P8 | P9 | Not yet applicable | Only after consent |
| 115 | Form success state | Every | Every gate | To audit | |
| 116 | Form error state | Every | Every gate | To audit | |
| 117 | Confirmation before destructive actions | P4 | Every gate | To audit | CR-14 Stage 2 added title confirmation; re-verify at the next applicable gate |
| 118 | Last-updated dates | P2 | P9 | To audit | Legal pages |
| 119 | FAQ accordion | P2 | P9 | To audit | Verified answers only |
| 120 | Floating contact (WhatsApp) | P6 | P7 | Not yet applicable | Shares one launcher area with LandGuide |

## Information the project owner must supply

| Needed for | Item |
|---|---|
| #24, #59, #61-80 | Logo, brand colours, fonts (if they exist) |
| #38, #39, #56 | Real phone number, email address, business details |
| #59 | Confirmation that you own or have licensed the photos |
| #50 | What buyers pay beyond the plot price (legal fees, survey, stamp duty) |
| #41, #42, #57, #60 | Legal jurisdiction. If Kenya, have a lawyer check the drafts against the Data Protection Act 2019. |
| #97, #100 | Hosting platform and Supabase plan (what backups are included) |

## Appendix A: requirements tracker rules for AGENTS.md

```
## Requirements tracker
- `docs/REQUIREMENTS_TRACKER.md` tracks the 120-item directive.
- Every CR brief ends with "Directive items touched: ...".
- Before asking for APPROVED, check the standing definition of done in the tracker
  for the code you touched, and update the Status and Evidence columns for those
  items only. Never mark an item Verified Existing without writing what you ran.
- Never add a third-party script, tracker or external service without an entry in
  docs/DATA_INVENTORY.md.
```

## Appendix B: directive line for future CR briefs

```
- Directive items touched: #__ (list), with the test or check that proves each
```

## Appendix C: DATA_INVENTORY.md

The inventory is maintained in `docs/DATA_INVENTORY.md`.

| Data or service | Why it is needed | Where it is stored | Who can read it | Third party? | Added in (CR) |
|---|---|---|---|---|---|
