# Trial log

One row per trialled skill. A reject is retested only when its pinned commit changes. Reports live in `trials/<date>-<skill>/report.md`. How trials run: `.claude/skills/skill-trial/SKILL.md`.

| Date | Skill | Source | Commit | Slot | Verdict | Reason |
|---|---|---|---|---|---|---|
| 2026-11-10 | emil-design-eng + animate (dry run) | emilkowalski/skills | bundled at the `upstream.json` pin | Whole-screen step 2b | Dry run, no action | B won 3 of 3, but an A-vs-A control also swept 3-0 for one side, so the result is noise. See report. |
| 2026-11-11 | emil-design-eng + animate (rerun) | emilkowalski/skills | bundled at the `upstream.json` pin | Whole-screen step 2b | Reject for this slot | B won 1 of 3 on the rerun; the dry-run 3-0 was noise. See report. |
| 2026-11-12 | modern-web-guidance | GoogleChrome/modern-web-guidance | `4dd968349e54` | Reference in step 3 | Adopt | B won 3 of 3, then 2 of 3 plus a tie on the rerun, never lost. B read six guides I retrieved, because the classifier blocked the CLI. See report. |
| 2026-12-18 | design-taste-frontend (upstream rewrite) | Leonxlnx/taste-skill | `bada7b70eb0c` | Challenger for the taste step | Park | Not trialled. Upstream replaced the v2 skill (`library/`, `scripts/`, `references/`, `assets/`) with a short `SKILL.md` plus `subskills/` and `tools/`; `design-pass` relies on the v2 files. The bundled copy stays at `9919bcb11708`. Revisit with a full trial. |
| 2026-12-18 | design-stack 2.8.0 bump (impeccable 4.13.16 and 11 other bundled skills) | upstream pins in `upstream.json` | see `upstream.json` | Whole pipeline, Safe mode | Inconclusive, one round | B (bumped) won 2 of 3 screens and tied 1, never lost; no rerun was run, so this is not confirmed. Neither variant added packages or uploaded anything. See report. |
| 2026-12-01 | awwwards + jury | juliobsz/skills | `65131d38dc52` | Optional path in design-pass-free on brand pages | Adopt as an optional path, not a replacement | A (design-pass: frontend-design, break-ui, impeccable) vs B (impeccable, awwwards, jury, apply fixes) on login, b-landing, b-pricing; judged a tie on every screen, so they are two approaches. B scored jury 2.7-2.9 before and 6.4-7.1 after; it added gsap and two font packages and about 68 kB gzip JS over A. One round, one judge. See report. |
