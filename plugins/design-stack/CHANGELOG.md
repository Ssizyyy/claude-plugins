# Changelog

Installs only pick up a release when `version` in `.claude-plugin/plugin.json` changes.

## 2.9.0 (2026-12-18)

- New optional awwwards path in `design-pass-free` for brand and marketing pages (login, landing, pricing, onboarding). It asks once: (a) the existing path, or (b) impeccable unslop, then `/awwwards` to make it premium, then it stops and shows you the result. It asks separately whether to run `/jury`, and after you see the scorecard, whether to apply the fixes and re-run `/jury` with a new critic. The default is (a), which behaves as before. Steps for (b) are in `design-pass/references/awwwards-path.md`.
- Path (b) replaces steps 1, 3 and 4; break-ui (step 2) and the before/after proof (step 5) still run after `/awwwards`.
- Path (b) is offered in Free mode only, because it needs packages and effects that Safe forbids. `design-pass` (Safe) runs path (a) and mentions `design-pass-free` once at the end. In Free, path (b) may add gsap, lenis, ogl and fonts after you say yes.
- Playwright, axe-core and Chromium never go into your project. The awwwards QA scripts and `jury`, if you choose it, run from one install in `~/.cache/jury`; `jury` also needs a production build. `design-pass` tells you before anything installs.
- Bundled `awwwards` and `jury` from juliobsz/skills (MIT, pinned at `65131d38dc52`). Both are invoke-only.

## 2.8.0 (2026-12-18)

- Bundled third-party skills moved to current upstream: `impeccable` 4.4.0 → 4.13.16 (new surface modes, split new-work and critique references, `engine-checksums.txt`, motion-reviewer agent), `modern-web-guidance` (new guides: rating, js, context-menu, skeleton, teaser, element-shape and three performance guides; `interest-triggered-tooltips` is now `ui-components/tooltip`; `soft-edge-content-fade` removed), the `emilkowalski/skills` set (one new pin for all nine) and `frontend-design`.
- `design-taste-frontend` stays on its v2 pin. Upstream rewrote it into a short `SKILL.md` with `subskills/` and `tools/`, and dropped the `library/`, `scripts/` and `references/` that `design-pass` relies on. It needs a trial before it can move.

## 2.7.0 (2026-11-15)

- New optional "Choose components" step in `design-pass` (Safe and Free). Step 0 asks once, "Pick components in the gallery?"; no changes nothing. Yes: `design-pass/scripts/shortlist.mjs` (Node only, no dependencies) turns the screens' needs into a shortlist from the catalog and your gallery data: one default and up to four alternatives per need, plus up to six extras. It drops rejected, deleted and showpiece items, hides items that add a package in Safe mode, and reuses shared choices from earlier runs of the same project. You pick in the gallery (`#/select/<run-id>`); design-pass reads the result, marks used items `used` and reports each package added. Without the gallery it falls back to a numbered chat list.
- `node --test scripts/shortlist.test.mjs` runs build, resolve and used on the real catalog.

## 2.6.0 (2026-11-15)

- Mode is chosen by the skill you start, not by a question. `design-pass` is Safe (no new packages, no motion). New `design-pass-free` is Free (no dependency lock, heavy effects allowed, control motion included). It is model-invocable for premium-look requests ("I want a premium looking app") and counts such a request as the yes to Free and motion. The shared procedure moved to `design-pass/references/core.md`.
- In Free mode the React Bits tools (`reactbits-tools`) are used without being asked, for heroes, empty states and product shots with no fitting catalog item. Downloads still need your yes.
- New invoke-only `control-motion`: the Animate UI expressive step, runnable on its own after a Safe pass.
- Fixes from a Free-mode trial on the sandbox: a precedence section in `core.md` (the locks outrank third-party skill text; no questions, fix instead of report), a default when nobody can answer the design-system offer, allowed fake-API and `?data=worst` hooks, light-only before shots when the app has no dark mode, a note on stale inspector state and hash-router anchors; `control-motion` now states its real cost range and what to do on screens without selection controls; `reactbits-tools` saves exports from inside the page when downloads are unavailable.
- `design-pass` no longer reads or writes the `design-pass mode:` line in `DESIGN.md`; an existing line is ignored.
- The step-3 `modern-web-guidance` consult and the Trial 4 evidence line from 2.4.0 now live in `design-pass/references/core.md`.

## 2.5.0 (2026-11-15)

- `ui-component-catalog` gains notes on three more shadcn registries: Kokonut UI (AI/agent UI), Cult UI (app overlays, form controls) and SmoothUI (`motion`-only items, 35 blocks). All MIT. The notes record install commands, deps, Safe vs Free fit, standouts and overlap. The components are not indexed in `components.json` and no upstream source is bundled. Research behind it: `research/ui-sources-2026-11.md`.

## 2.4.0 (2026-11-12)

- New invoke-only skill `modern-web-guidance` (Google Chrome, Edge, Firefox and MDN teams; Apache-2.0), bundled at upstream commit `4dd968349e54`. Step 3 of `design-pass` now consults it before fixing dialogs, popovers, selects, form fields, tables, tooltips, focus and validation. It is a reference only: the shadcn component stays, the guide shapes CSS, accessibility and fallbacks.
- The skill's `npx` commands are pinned to `modern-web-guidance@1.0.0` instead of `@latest`, and `design-pass` sets `DISABLE_TELEMETRY=1` (the CLI sends search queries to Google by default). The CLI needs network access; if the permission prompt refuses it, `design-pass` skips the consult and says so.
- `scripts/sync-upstream.mjs` supports a `replace` map in `upstream.json` for pinning text in bundled skills.
- Evidence: blind trial, two runs, in `design-pass` under Evidence.

## 2.3.0 (2026-10-24)

- `design-pass` is now the single entry point. New intake step: when asked to build or design new screens or an app, it reads the repo, runs an adaptive interview (the `grilling` skill, no fixed questions), shows a plan table for approval, then builds each screen and runs the existing steps on it.

## 2.2.1 (2026-10-24)

- Fixed `design-pass` Brand pages: it told the model to invoke `frontend-design`, which is invoke-only, so the step was skipped. It now reads that skill's `SKILL.md` from the sibling folder instead.
- `reactbits-tools` is callable by the model, since `design-pass` runs it as a step.

## 2.2.0 (2026-10-24)

- `ui-component-catalog` adds React Bits: 218 animated components (text effects, animations, cards and menus, micro-interactions, WebGL backgrounds), TypeScript + Tailwind variant, installed with `npx shadcn add`. 84 are marked `?` as a shortlist for product UI; the rest are `unreviewed` showpiece effects. Only metadata and install commands are bundled (the license forbids redistributing the components). `refresh.mjs` now pulls four registries.
- New `catalog/sileo.md`: notes on the Sileo toast (`npm i sileo`).
- New invoke-only skill `reactbits-tools`: when to send the user to the hosted React Bits tools (Background Studio, Center Stage, Shape Magic; Texture Lab and Sound Lab on request).
- `design-pass` asks once whether to run Safe (dependency lock and avoid-list on, the default) or Free (new packages, WebGL and cursor effects allowed), saves the answer in `DESIGN.md`, and always requires reduced-motion fallbacks. It suggests Sileo when a project has no toast library.

## 2.1.1 (2026-10-24)

- Fixed `ui-component-catalog` loading with empty metadata: its description contained an unquoted `: `, which broke the YAML front matter, so the skill never triggered on its own. The description is now quoted.
- Ships the `design-pass` step 0 design-system interview to installs that got 2.1.0 before it merged.

## 2.1.0 (2026-10-22)

- Added `ui-component-catalog`: 535 shadcn-registry components from useLayouts, ui-layouts and beUI, plus css-loaders notes, with what each is good for, which were used, adopted or rejected and why, and how to install them. Regenerate with `scripts/refresh.mjs`.
- `design-pass` checks the catalog before hand-building a control (step 1 and brand pages). The dependency lock now allows `npx shadcn add` when it brings no new npm packages.
- `design-pass` step 0: when tokens are missing or thin, it offers to build a design system first (an interview, then tokens, `DESIGN.md` and an approved swatch page).
  This change merged after 2.1.0 without its own version bump, so installs made before it don't have it until the next release.

## 2.0.0 (2026-10-22)

First public release.

- `design-pass` runs `design-taste-frontend` (layout and states), `break-ui` (stress), then `impeccable` (polish and audit), with optional control motion, in the order that won blind trials.
- Bundles third-party skills: `design-taste-frontend` (Leonxlnx/taste-skill), `break-ui`, `pick-ui-library` and Emil Kowalski's motion skills, `impeccable` (pbakaus/impeccable) and Anthropic's `frontend-design`. Everything except `design-pass`, `design-taste-frontend`, `break-ui` and `impeccable` is invoke-only.
