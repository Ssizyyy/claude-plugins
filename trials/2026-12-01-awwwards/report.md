# awwwards + jury, one blind round

**Slot:** optional path beside `design-pass` on brand pages. **Candidate:** `awwwards` and `jury` from juliobsz/skills at `65131d38dc52`.
**A:** `design-pass` as on main (frontend-design, break-ui, impeccable polish and audit). **B:** impeccable, then `/awwwards`, then `/jury`, apply its top fixes, `/jury` again with a new critic.
**Screens:** login, b-landing, b-pricing.
**Mode:** A added no packages, as in Safe. B added gsap and two font packages, so it ran without the Safe lock, as Free allows. The shipped path (b) is therefore Free-only.

## Result

The judge called every screen a tie. The two chains are different approaches, not replacements, so B ships as an option the user is asked about, with A as the default.

| Screen | jury before | after `/awwwards` | after fixes |
|---|---|---|---|
| login | 2.8 | 6.7 | 6.85 |
| b-landing | 2.7 | 6.8 | 7.1 |
| b-pricing | 2.9 | 6.45 | 6.4 |

## Cost

| | before | A | B |
|---|---|---|---|
| JS gzip | 360.6 kB | 364.2 kB | 432.9 kB |
| CSS gzip | 20.1 kB | 20.4 kB | 23.0 kB |
| New packages | n/a | none | gsap, two fontsource packages |

## Limits

One round, one judge, no rerun, and the jury scores come from the candidate's own scorer. The second `/jury` fixes helped login and b-landing and did not help b-pricing.
