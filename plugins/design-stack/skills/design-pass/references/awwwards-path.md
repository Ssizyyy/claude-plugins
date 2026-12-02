# Awwwards path (path b)

Optional chain for brand or marketing pages (login, landing, pricing, onboarding), chosen by the user in `core.md` under Brand pages. It replaces steps 1 to 3 of `core.md`; steps 0, 2 (break-ui) and 5 still apply. Both skills below are third-party and invoke-only, so read their `SKILL.md` (`../../awwwards/SKILL.md`, `../../jury/SKILL.md`) and follow them.

## Tell the user before anything installs

- `awwwards` in an existing project may add packages (gsap, lenis, ogl, fonts). List the ones you expect and wait for a yes. Choosing path b is not that yes. On a no, drop the package-needing effects and build without them.
- `jury` needs a production build of the page and Playwright plus axe-core installed in `~/.cache/jury`. Say so when you offer it and wait for a yes before it installs.

## Chain

1. **Unslop**: run `design-stack:impeccable` (polish, then audit) on the screen and fix what it flags.
2. **Make it premium**: run `/awwwards` on the screen, keeping the step 0 locks (tokens, copy keys, data calls) unless the user lifted them.
3. **Stop and show the user the result** (screenshots, and the live page if it runs). Do not run `/jury` yet.
4. **Ask whether to run `/jury`.** On a yes, run it on a production build and show the scorecard with its ranked fix list.
5. **Ask separately whether to apply the fixes.** On a yes, apply the top fixes and run `/jury` again with a new critic that has not seen the first score card or the code.

Report what each step changed, both scores if jury ran, and every package added.
