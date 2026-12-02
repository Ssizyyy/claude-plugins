# Third-party notices

This repository bundles skills written by other people. Each keeps its own license file inside its folder under `plugins/design-stack/skills/`. They are redistributed unmodified except for the front-matter change listed in the last column. Each is pinned to the upstream commit it was copied from; the full SHAs live in `upstream.json`, and `scripts/sync-upstream.mjs` is the only way they change. A `LICENSE` (and impeccable's `NOTICE.md`) missing from the upstream skill folder is copied from the upstream repo root at the same commit.

| Skill folder | Source | Pinned commit | License | Changed here |
| --- | --- | --- | --- | --- |
| `design-taste-frontend` | https://github.com/Leonxlnx/taste-skill (`skills/taste-skill`) | `9919bcb11708` | MIT | folder renamed from `taste-skill`; contents unchanged |
| `break-ui`, `pick-ui-library` | https://github.com/emilkowalski/skills (Emil Kowalski) | `e8a175de22ae` (break-ui), `85e8e2363b71` (pick-ui-library) | MIT | no (`pick-ui-library` is already invoke-only upstream) |
| `emil-design-eng`, `animate`, `animation-performance`, `animation-vocabulary`, `improve-animations`, `find-animation-opportunities` | https://github.com/emilkowalski/skills | `2d228630ba14` (animation-performance), `85e8e2363b71` (the rest) | MIT | added `disable-model-invocation: true` to the front matter |
| `review-animations` | https://github.com/emilkowalski/skills | `85e8e2363b71` | MIT | no (already invoke-only upstream) |
| `impeccable` | https://github.com/pbakaus/impeccable (Paul Bakaus) | `0d6b47ea19b6` (`.agents/skills/impeccable`) | Apache-2.0 (see its LICENSE and NOTICE.md) | no |
| `frontend-design` | Anthropic's `frontend-design` skill (https://github.com/anthropics/skills) | `41bbe19d1a1a` | Apache-2.0 (see its LICENSE.txt) | added `disable-model-invocation: true` to the front matter, marked with a comment in the file |
| `modern-web-guidance` | https://github.com/GoogleChrome/modern-web-guidance (`skills/modern-web-guidance`; authored in https://github.com/GoogleChrome/modern-web-guidance-src) | `4dd968349e54` | Apache-2.0 (see its LICENSE) | added `disable-model-invocation: true` to the front matter, marked with a comment in the file; every `modern-web-guidance@latest` in the text is pinned to `@1.0.0` (`replace` in `upstream.json`) |
| `awwwards`, `jury` | https://github.com/juliobsz/skills | `65131d38dc52` | MIT | added `disable-model-invocation: true` to the front matter, marked with a comment in the file |

## Component metadata in `ui-component-catalog`

`ui-component-catalog/catalog/components.json` and `INDEX.md` include component names, titles, descriptions, dependency lists and install URLs taken from these public shadcn registries. No component source code is bundled; components are installed from their own registries.

| Source | Registry | License |
| --- | --- | --- |
| useLayouts | https://uselayouts.com | MIT |
| ui-layouts | https://ui-layouts.com (https://github.com/ui-layouts/uilayouts) | MIT |
| beUI | https://beui.dev | MIT |

`catalog/sileo.md` is original notes about the Sileo toast (https://github.com/hiaaryan/sileo, MIT) and bundles none of its code. `reactbits-tools` links to the hosted React Bits tools and contains none of their code.

`catalog/css-loaders.md` is original notes about https://css-loaders.com (Temani Afif) and contains no CSS from it.

## Not bundled: Animate UI

The Animate UI skill (https://github.com/imskyleen/animate-ui) is licensed MIT + Commons Clause, which forbids redistributing its components alone or in a bundle. It is therefore not included. `design-pass` tells you how to install it yourself.
