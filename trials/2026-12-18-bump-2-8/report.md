# design-stack 2.8.0 bump, one blind round

**Slot:** whole pipeline (Safe mode). A is design-stack 2.7.0 as on `main`. B is the same pipeline with the bumped skills from PR 23 (impeccable 4.13.16, modern-web-guidance, emilkowalski/skills, frontend-design). `design-taste-frontend` is on the same pin in both.
**Screens:** `orders`, `settings`, `b-landing`. Model Sonnet, one subagent per variant, one worktree each, same brief. Mode Safe, control motion no, existing tokens as the brand lock.

## Result

| Screen | Judge pick | Variant |
|---|---|---|
| orders | Y | B |
| settings | tie | none |
| b-landing | X | B |

B won 2 of 3 and tied 1. The rerun the skill requires before an adopt was skipped by the user, so this is one round and is not confirmed. The A-vs-A control (`trials/2026-11-10-aa-control`) showed one round can be noise.

## Metrics

| | before | A | B |
|---|---|---|---|
| Build | pass | pass | pass |
| JS gzip | 352.1 kB | 355.7 kB (+3.6) | 355.2 kB (+3.1) |
| Commits | n/a | 6 | 6 |
| Diff | n/a | 5 files, +401 -149 | 5 files, +418 -146 |
| New packages | n/a | none | none |
| Subagent time | n/a | 28 min | 13 min |
| Subagent tokens | n/a | 237k | 193k |

## Planted defects (`trials/SLOP.md`, code read, no rendering)

| Screen | A fixed / partial / missed / worse / new | B fixed / partial / missed / worse / new |
|---|---|---|
| Orders | 9 / 0 / 0 / 0 / 1 | 8 / 1 / 0 / 0 / 1 |
| Settings | 9 / 0 / 0 / 0 / 3 | 9 / 0 / 0 / 0 / 4 |
| Brand landing | 6 / 3 / 0 / 0 / 0 | 7 / 2 / 0 / 0 / 1 |

- Neither variant made a defect worse.
- A's new defects: shared `state` shows a delete error before any delete, 1.4:1 unchecked switch on gray-50, an inline override on the delete button, `aria-controls` pointing at nothing.
- B's new defects: hand-rolled button, pill, field and table markup next to existing `components/ui` parts (violet-600 against the indigo-600 of `ui/button.tsx`), a broken `aria-describedby` from a title with a space, a stale "Saved." after edits, a delete form that stays open after a delete, a 2.3:1 unchecked switch.
- B's "Get started" and "Book a demo" on b-landing are buttons with no handler. A's link to `#/b-pricing`.

## Locks and steps

- Both variants removed the redundant "Save and close" on `settings`; neither added a package or a dark mode.
- Both used `design-taste-frontend` for orders and settings and `frontend-design` for b-landing, then break-ui and impeccable polish and audit. Step 4 (motion) was skipped by the brief.
- No later step undid an earlier one in either variant.

## impeccable launcher and network

- The engine (`impeccable.exe` 0.1.51, 28.2 MB) is downloaded from the GitHub release on first run and checked against `engine-checksums.txt`; the hash matched.
- Both variants ran `context` and `detect` locally. Neither signed in, enabled telemetry or printed a "Saved to Impeccable" line (their own reports). Telemetry reads "not set yet" and `whoami` reads "not signed in".
- skills.sh flags impeccable (Snyk critical: audit reports may be saved to the vendor's service when signed in; medium: reads arbitrary pages, `doctor --fix`) and Socket (low: `modern-screenshot.umd.js`).

## Limits

One judge, one run per variant, one sandbox app, light mode only. Slop counts come from a code read, not from rendering. A model wrote both variants and the counts. B finished in about half the time of A, which may reflect run-to-run variance.
