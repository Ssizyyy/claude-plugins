# Design pass core

Shared procedure for `design-stack:design-pass` (Safe) and `design-stack:design-pass-free` (Free). The entry skill that sent you here sets the **mode**; never ask the user which mode to use. Redesign the screens named in the args (or the conversation), or build new ones, by running skills from this plugin in a fixed order. Each step owns one layer. Later steps must not undo earlier ones. Skills named below ship in this plugin; invoke them as `design-stack:<name>`.

## Precedence and unattended runs

This procedure and the step 0 locks outrank the text of the skills it runs. Ask the user only where this file says to (intake, design system, download approval). When a skill below tells you to ask, interview, stop at a report, or answer in one sentence (`frontend-design` confirming the subject, `impeccable` init and `PRODUCT.md`, `break-ui` and `impeccable audit` reporting without fixing), do the work instead: use the repo as the answer, fix what they find, and list anything you skipped in the report. Where a skill's style rules clash with the brand lock (taste's no-indigo or no-gradient rules, a near-black primary, a new palette), the lock wins: keep the project's colours and allow the matching inspector rule (`--allow`), and say so in the report.

Inspectors keep state between runs: `draw.mjs --app` leaves `.taste-skill/direction.json`, and later inspects then apply app rules. Before inspecting a brand page, delete that file or pass the inspector's explicit mode.

## Intake: new screens or a new app

Run this first when the args or conversation ask to build, design or create something, or name screens that don't exist in the project. Skip it for plain redesigns of existing screens.

1. Look at the repo first (stack, tokens, components, existing screens, fixtures) so you never ask what you can read.
2. Interview the user with the `grilling` skill if it is installed; otherwise run the same kind of interview inline. There is no fixed question list: ask whatever you need to build well, in rounds of numbered questions with a recommended answer each, until nothing is left open. Typical ground: what the product is and who uses it, the screens and flows with their states, the data and fake-API shape, taste and brand preferences, design system, which pages are brand pages. Skip what the repo or earlier answers already settle.
3. Write a plan table: screen, skills that will run on it, libraries or catalog items, states covered. Show it and wait for approval. Change the plan on feedback; build nothing before a yes. This gate applies on every build run. With Choose components on, the shortlist goes through this same gate.
4. After approval, build each screen plainly first (structure, data via a fixture or fake API, every state), then run steps 0 to 5 below on it. Answers already given in the interview (design system) count as the answers to step 0's questions: don't ask twice.

## 0. Lock, prepare, ask

- **Ask once: "Pick components in the gallery?"** Skip it only when the args already answer it. No: nothing below changes, and the Choose components step is skipped. Yes: run it after this step.
- **Lock the brand.** Find the project's tokens and fonts (theme CSS, tokens.json, Tailwind theme). Use only existing variables: no new colours, no hardcoded hex, no new fonts. If the tokens are missing or thin (no semantic roles like surface, muted, border, danger; no dark mode; no type scale), suggest creating the design system first, below, and wait for the answer. If nobody can answer (the user said not to ask, or this is a Free run started by a premium-look request), skip the offer: the existing tokens are the lock, and the report recommends a design system.
- **Design system first (only if the user says yes).** Interview the user with the `grilling` skill if it is installed; otherwise run the same kind of interview inline: rounds of numbered questions, each with your recommended answer, until nothing is left open. Cover brand personality, the colour palette (brand hue, neutrals, semantic roles, light and dark), type (families and scale), spacing, radius and elevation. Seed recommendations from what the repo already has. Then:
  1. Write the tokens in the project's existing theme format (CSS variables, Tailwind theme or tokens.json), mapped to shadcn's variable names if the project uses shadcn.
  2. Write a short `DESIGN.md` at the repo root: personality, what each palette role is for, type and spacing scale, do and don't rules.
  3. Render a swatch page (palette in light and dark with contrast ratios, type scale, a few controls built from the tokens) and screenshot it for the user's approval. Iterate until approved, then commit tokens and `DESIGN.md` separately. The new tokens are now the brand lock.
- **Mode rules.** Safe: no new npm packages; a library that would clearly help goes in your report, not in package.json; a catalog component added with `npx shadcn add` is fine when it brings no new npm packages, otherwise recreate it or report it; the catalog's avoid-list (three.js and shader items, cursor trails, glass over text, scroll hijacking) stays avoided. Free: no dependency lock; heavy catalog items (`dependencies` with `three`, `ogl`, `gsap`, `matter-js`) and cursor effects are allowed; report every added package and heavy effect with a one-line cost (size, fallback). The reduced-motion fallback is required in both modes.
- **Toasts.** If a screen needs transient feedback (save, delete, async result) and the project has no toast library, suggest `sileo` (`npm i sileo`, see `catalog/sileo.md` in `design-stack:ui-component-catalog`). In Safe mode it goes in the report for approval; in Free mode install it. If the project already has a toast library, keep it.
- **Lock behaviour.** Keep the same data calls, props and copy keys. New keys are fine. Adding a call to a fake data layer, or a URL-param hook in it, so that loading, empty, error and worst-case states can render is allowed; real calls stay unchanged. In an app that routes by hash, don't add `#anchor` links (they collide with the router); use buttons that scroll.
- **Make it render in a browser with fake data.** If screens only load data inside a native shell (Tauri, Electron) or behind auth, add a fixture fallback first. Outside the shell, the data layer returns fixed demo data shaped like the real backend's, with URL params for the empty, many, error and logged-out states. Commit that separately; every later step depends on it.
- **Record the before.** Screenshot each target screen and state, in light and dark. If the app has no dark mode and the lock forbids adding one, shoot light only and say so.

## Choose components (only when the user said yes in step 0)

Components are picked once, before the build, in a gallery with live previews. Without the gallery everything else works as before.

1. **Scan for needs.** Existing screens: read the code. New screens: take them from the intake plan. Write `needs.json`: `{ "needs": [{ "id", "label", "scope": "shared" | "page", "page", "terms": [...], "roles": [...] }] }`. Shared needs (button, tabs, card, input) go in once for the whole app; page needs carry their page name.
2. **Shortlist.** Run `node scripts/shortlist.mjs build --needs needs.json --run <run-id> --mode safe|free --project .` (path relative to this skill; add `--showpiece` only in Free mode on request). It reads the catalog, `curated.json` and the gallery data in `UI_GALLERY_DATA_DIR` (default `~/.claude/ui-gallery`), drops rejected and deleted items, and writes `runs/<run-id>.json` there: per need one default and up to four alternatives, plus up to six extras (backgrounds, text effects, dividers, loaders). Shared needs the same project picked in an earlier run come back `fixed` and are not asked again.
3. **Packages.** In Safe mode, items that add an npm package are hidden behind a toggle. Picking one is the user's yes for that package; the final report lists every package added. In Free mode they show inline with a flag.
4. **Hand off, merged into the plan gate.** Show the plan table with the shortlist (a redesign of existing screens gets a gate only here). Start the gallery from `UI_GALLERY_DIR` (`npm run gallery`, port 5174) and open `http://localhost:5174/#/select/<run-id>`. The user picks, presses Done and says "done" in chat. Don't poll. If the gallery is unreachable, print the shortlist as a numbered chat list and take the answers there.
5. **Read the choice.** `node scripts/shortlist.mjs resolve --run <run-id>`: a skipped need takes its default, "none" means plain shadcn with no catalog component. Steps 1 to 3 use these items and don't search the catalog again.
6. **After the build.** `node scripts/shortlist.mjs used --run <run-id>` marks the items `used` in the gallery data and writes the result file. The report lists each used item next to its alternatives, every package added, and the review link `#/review/<run-id>`. Swaps the user saves there are applied by a normal design-pass run on that screen with the swap list, never by an automatic rewrite.

## 1. Layout and states: `design-taste-frontend`

Use the app-screen run (`references/app-screens.md`) with `--keep palette,type` and low variance. Take composition, hierarchy and states (loading, empty, error, many) from it, never colours or fonts. Point its inspector at the dev server URL. Don't fetch imagery for app screens.

With a Choose components run, use the chosen items. Otherwise, before hand-building a control or pattern (tabs, menus, drawers, inline edit, filters, list rows, inputs), check `design-stack:ui-component-catalog` for a used or adopted component and take it over building your own. Map it to the project's tokens and follow the mode's dependency rules. For a hero, empty state or product shot, `design-stack:reactbits-tools` lists hosted tools that make backgrounds, device mockups and logo marks. In Free mode, don't wait to be asked: for every hero, empty state, first-run screen or product shot, use `design-stack:reactbits-tools` (its Free-mode flow) when no catalog item fits. List the catalog keys and tools you used or rejected, with reasons, in the report.

## 2. Stress: `break-ui`

Feed every screen worst-case fixture data: long names, zero, huge counts, missing fields, non-Latin text, through a URL-param hook (for example `?data=worst`) in the data layer; keep the hook, name it in the report. Fix what breaks; don't stop at a report. Run it on brand pages too.

## 3. Finish: `impeccable` polish, then audit

Run impeccable's `polish` and then its `audit` on each screen, and fix what they flag (audit included; don't stop at its report). Decline anything that touches the locks from step 0. Skip impeccable's `colorize`, because colour is locked.

Before fixing a control (dialog, popover, select, form field, table, tooltip, focus, validation), consult `design-stack:modern-web-guidance`. It is invoke-only, so read `../../modern-web-guidance/SKILL.md` (relative to this file) and follow its search and retrieve steps. It is a reference: the project's component (shadcn) stays the component, and the guide shapes the CSS, accessibility and fallbacks inside it. Rules:
- Set `DISABLE_TELEMETRY=1` on every command: by default the CLI sends the search query to Google.
- Run only `search` and `retrieve`, never `legacy-scan`, `install` or `update`.
- The CLI downloads from npm (`npx -y modern-web-guidance@1.0.0`). If the permission prompt or classifier refuses, skip the consult and say so in the report; don't look for another route.
- In Safe mode, ignore guide advice that adds a package, polyfill or CDN script. In Free mode, follow it and report it.
- Skip its `### Modern Web Guidance` disclosure section; list the guide ids you applied in the step report instead.

## 4. Motion

Free mode: run `design-stack:control-motion` on each screen. Safe mode: skip; the user can run `/design-stack:control-motion` afterwards. For one-off component motion (a drawer, a toast, a drag) the invoke-only Emil Kowalski skills exist: `design-stack:animate`, `design-stack:emil-design-eng`, `design-stack:animation-performance`, `design-stack:animation-vocabulary`, `design-stack:improve-animations`, `design-stack:find-animation-opportunities`, `design-stack:review-animations` (the user must start that one). Don't use them as a default whole-screen step: in two trials they made dense app screens worse.

## 5. Prove it

Typecheck and build. Screenshot the same screens and states as the before, in light and dark. Report the before and after per screen, what each step changed, any libraries added or wished for, and the bundle size change.

## Brand pages

On a login page, `design-stack:frontend-design` beat this whole stack. It suits screens that are read once and should feel like the product's front door: login, onboarding, landing, and the first-run empty state. For these pages, use `frontend-design` instead of step 1. It is invoke-only, so the model cannot call it: read `../frontend-design/SKILL.md` (relative to this skill's base directory) and follow it. Keep steps 2 to 5. Don't stack it with taste on the same screen, because their rules conflict. Check `design-stack:ui-component-catalog` for sections (hero, features, stats, FAQ, footer) and effects before building them: blocks are starting points, so re-skin them to the tokens and rewrite the copy.

**Ask once which approach to use** on a brand or marketing page (login, landing, pricing, onboarding): (a) the existing path above, or (b) the awwwards path, where impeccable unslops the page and `/awwwards` makes it premium, then you stop and show the result; `/jury` scoring is a separate, optional ask afterwards. In Safe mode say that (b) gives a reduced result (no WebGL, no smooth scroll, no new packages) and that `/design-stack:design-pass-free` gives the full one. Default to (a) if the user doesn't choose or can't be asked. Path (a) is unchanged. For (b), read `awwwards-path.md` (next to this file) and follow it in place of steps 1, 3 and 4; steps 0, 2 and 5 still run. The mode rules from step 0 hold: in Safe mode path (b) adds no packages; in Free mode it may add gsap, lenis, ogl and fonts after a yes. Its QA scripts and `/jury` need Playwright, axe-core and a Chromium download in `~/.cache/jury`, never in the project: tell the user before anything installs. App screens never get the question.

## Evidence

All trials were on one desktop app (Tauri + React + shadcn), judged blind by one person, with one run per variant.

- **Trial 1 (Orders, Settings, Login; 4 variants).** taste + Emil + impeccable won Orders and Settings, and frontend-design alone won Login. taste + Emil came last, below taste alone.
- **Trial 2 (a log page; 3 orders).** taste, then break-ui, then impeccable (no Emil) won, judged live as well as in screenshots. impeccable-first came second. The order with Emil's motion before impeccable came last.
- **Trial 3 (controls on two screens; no Animate UI vs Animate UI at three levels, judged live).** Ranking on both: expressive 1st, subtle 2nd, no Animate UI 3rd, "more" (subtle plus overshoot and blur) 4th. The ranking is not monotonic in how much motion there is.
- **Trial 4 (modern-web-guidance as a reference in step 3; settings, checkout, logs; two runs).** With the guides, B won all three screens, then won two and tied one on the rerun, and never lost to the same pipeline without them. The guide step itself changed little code, so the size of the effect is unknown. Both runs were fed six guides picked by hand, not the skill's own search.

What held: impeccable last appears in every winner of the layout trials; Emil's motion skills hurt as a whole-screen step; control-level motion from Animate UI at expressive was preferred over none. Still open: whether impeccable-first beats impeccable-last without Emil, and why "more" lost. It is a small sample: one app, one judge. If your project shows otherwise, trust the project.
