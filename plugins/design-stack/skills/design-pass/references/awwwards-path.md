# Awwwards path (path b)

Optional chain for brand or marketing pages (login, landing, pricing, onboarding), chosen by the user in `core.md` under Brand pages. It replaces steps 1 to 3 of `core.md`; steps 0, 2 (break-ui) and 5 still apply. Both skills below are third-party and invoke-only, so read their `SKILL.md` (`../../awwwards/SKILL.md`, `../../jury/SKILL.md`) and follow them.

## Tell the user before anything installs

- `awwwards` in an existing project may add packages (gsap, lenis, ogl, fonts). List the ones you expect and wait for a yes. Choosing path b is not that yes. On a no, drop the package-needing effects and build without them.
- `jury` needs a production build of the page and Playwright plus axe-core installed in `~/.cache/jury`. Say so and wait for a yes before it installs.
- Skip the scoring if the user declines the install, and say so in the report.

## Chain

1. **Unslop**: run `design-stack:impeccable` (polish, then audit) on the screen and fix what it flags.
2. **Make it premium**: run `/awwwards` on the screen, keeping the step 0 locks (tokens, copy keys, data calls) unless the user lifted them.
3. **Score**: run `/jury` on a production build. It returns scores and a ranked fix list.
4. **Fix**: apply the top fixes from the list.
5. **Re-score**: run `/jury` again, with a new critic that has not seen the first score card or the code.

Report both scores, the fixes applied, and every package added.
