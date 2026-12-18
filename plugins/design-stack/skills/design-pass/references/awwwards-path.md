# Awwwards path (path b)

Optional chain for brand or marketing pages (login, landing, pricing, onboarding), offered only in Free mode (`design-pass-free`), chosen by the user in `core.md` under Brand pages. Both skills below are third-party and invoke-only, so read their `SKILL.md` (`../../awwwards/SKILL.md`, `../../jury/SKILL.md`) and follow them, except where this file overrides them.

## Which core steps run

Run them in this order: `core.md` step 0, chain steps 1 and 2 below, `core.md` step 2 (break-ui), `core.md` step 5, then chain steps 3 to 5. Path b replaces `core.md` steps 1, 3 and 4: impeccable moves to the start as the unslop pass, and `/awwwards` owns layout and motion, so taste and control-motion don't run. In break-ui, fix what breaks without undoing the awwwards layout or motion.

## Packages

List the packages you expect (gsap, lenis, ogl, fonts) and wait for a yes. Choosing path b is not that yes. On a no, drop the package-needing effects and build without them. Control motion doesn't run: `/awwwards` owns motion.

## Tools outside the project, both modes

- **Never add Playwright or axe-core to the project**, even though `/awwwards` says to (`npm i -D playwright axe-core`). Its QA scripts (`shoot.mjs`, `audit.mjs`) resolve both from their working directory. If the project already resolves both (`node -e "require.resolve('playwright')"`, same for `axe-core`), use them. Otherwise install them once into `~/.cache/jury`, as `/jury` does (plus `npx playwright install chromium`, a browser download), and run the scripts from there. Before installing, tell the user what and where, and wait for a yes. On a no, skip the scripted QA and rely on the `core.md` step 5 screenshots.
- `jury` needs a production build of the page and the same `~/.cache/jury` install. Say so when you offer it, and wait for a yes before anything installs.

## Chain

1. **Unslop**: run `design-stack:impeccable` (polish, then audit) on the screen and fix what it flags. If the page is a careless first draft, follow impeccable's rule that a redesign replaces the old look rather than polishing it, still inside the step 0 locks.
2. **Make it premium**: run `/awwwards` on the screen, keeping the step 0 locks (tokens, copy keys, data calls) unless the user lifted them. Then run `core.md` steps 2 and 5.
3. **Stop and show the user the result** (screenshots, and the live page if it runs). Do not run `/jury` yet.
4. **Ask whether to run `/jury`.** On a yes, run it on a production build and show the scorecard with its ranked fix list.
5. **Ask separately whether to apply the fixes.** On a yes, apply the top fixes and run `/jury` again with a new critic that has not seen the first score card or the code.

Report what each step changed, both scores if jury ran, every package added, and anything installed outside the project.
