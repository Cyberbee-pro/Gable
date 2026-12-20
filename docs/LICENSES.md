# Skill Licenses

Inventory of all 70 skills in `skills/`. Values come strictly from files present in this repository (`LICENSE`/`LICENCE`/`COPYING` files, `README.md`, `package.json`, `kit.json`, `CITATION.cff`, and frontmatter `license:` lines). Anything not stated in those files is marked `unknown`.

| Skill | Source | License file present | License |
|---|---|---|---|
| `afk` | unknown | no | unknown |
| `animate` | unknown | no | unknown |
| `animate-expo` | unknown | no | unknown |
| `animation-performance` | unknown | no | unknown |
| `animation-vocabulary` | unknown | no | unknown |
| `antigravity-prompt-writer` | unknown | no | unknown |
| `app-security-audit` | unknown | no | unknown |
| `apple-design` | unknown | no | unknown |
| `arc-vhs-crt` | unknown | no | unknown |
| `ask-emil` | unknown | no | unknown |
| `ask-sonner` | unknown | no | unknown |
| `better-accessibility` | unknown | no | unknown |
| `better-colors` | unknown | no | unknown |
| `better-interface` | unknown | no | unknown |
| `better-layout` | unknown | no | unknown |
| `better-motion` | unknown | no | unknown |
| `better-typography` | unknown | no | unknown |
| `better-ui` | unknown | no | unknown |
| `better-writing` | unknown | no | unknown |
| `bettercode` | unknown | no | `unknown` (single file `verification-loop.md` frontmatter declares `license: MIT`) |
| `break` | unknown | no | unknown |
| `break-ui` | unknown | no | unknown |
| `build-design` | unknown | no | unknown |
| `button-micro-interactions` | unknown | no | unknown |
| `choreograph` | unknown | no | unknown |
| `code-as-copy` | unknown | no | unknown |
| `concentric-radius` | unknown | no | unknown |
| `create-verification-skill` | unknown | no | unknown |
| `design-taste-frontend` | unknown | no | unknown |
| `design-vocabulary` | unknown | no | unknown |
| `desire-through-disruption` | unknown | no | unknown |
| `deslop` | unknown | no | unknown |
| `emil-design-eng` | unknown | no | unknown |
| `explain-interface` | unknown | no | unknown |
| `find-animation-opportunities` | unknown | no | unknown |
| `fix-layout-shift` | unknown | no | unknown |
| `flat-block-glyph` | unknown | no | unknown |
| `gable` | repository root (`package.json`: `gable-skills`) | no | `UNLICENSED` (quoted from root `package.json`: `"license": "UNLICENSED"`) |
| `gestures` | unknown | no | unknown |
| `grill-me` | unknown | no | unknown |
| `hero-section-design` | unknown | no | unknown |
| `impeccable` | unknown | no | unknown |
| `improve-animations` | unknown | no | unknown |
| `improve-codebase-architecture` | unknown | no | unknown |
| `ink-on-black-cover` | unknown | no | unknown |
| `interface-review` | unknown | no | unknown |
| `kotlin` | unknown | no | unknown |
| `learn-taste` | unknown | no | unknown |
| `migrate-oxlint-config` | unknown | no | unknown |
| `mobile-native` | unknown | no | unknown |
| `odometer-studio` | unknown | no | unknown |
| `pick-ui-library` | unknown | no | unknown |
| `pixel-grid-modernism` | unknown | no | unknown |
| `practical-design-tips` | unknown | no | unknown |
| `pragen-3d-showcase` | unknown | no | unknown |
| `pragen-luxury-precision` | unknown | no | unknown |
| `prototype` | unknown | no | unknown |
| `remove-animations` | unknown | no | unknown |
| `review-animations` | unknown | no | unknown |
| `security-audit` | unknown | no | unknown |
| `state-machine` | unknown | no | unknown |
| `tailwindcss` | `vendor/blencorp-claude-code-kit/kit.json` (`name: "tailwindcss"`) & `README.md` (`npx claude-code-setup --kit tailwindcss`) | no | unknown |
| `thermo-nuclear-code-quality-review` | unknown | no | unknown |
| `type-scale-ratios` | unknown | no | unknown |
| `ui-anti-slop` | unknown | no | unknown |
| `unslop` | `https://github.com/heydamir/unslop` (`vendor/unslop/CITATION.cff` and `vendor/unslop/README.md`) | no | `license: CC-BY-4.0` (frontmatter in `skills/unslop/SKILL.md`; also `license: CC-BY-4.0` in `vendor/unslop/CITATION.cff` and `"license": "CC-BY-4.0"` in `vendor/unslop/.claude-plugin/plugin.json`) |
| `upskill` | unknown | no | unknown |
| `ux-animation-principles` | unknown | no | unknown |
| `variant` | unknown | no | unknown |
| `write-swift` | unknown | no | unknown |

## Notes

- **No `LICENSE`, `LICENCE`, or `COPYING` file** was found anywhere inside `skills/` or `vendor/`.
- `vendor/unslop/README.md` links to `[CC BY 4.0](LICENSE)`, but no `LICENSE` file is present in `vendor/unslop/` or `skills/unslop/`.
- `skills/bettercode/` contains eight standalone files; only `verification-loop.md` declares a frontmatter license (`license: MIT`). The other seven files have no `license:` line, so `bettercode` as a whole is listed as `unknown`.
- 68 of 70 skills have no complete skill-level license (`bettercode` is partially licensed for `verification-loop.md` only; 67 are fully `unknown`).
- **Sources** were filled only where a `README.md`, `package.json`, `kit.json`, or `CITATION.cff` explicitly named one. Inline attributions inside `SKILL.md` bodies were intentionally not treated as verified source metadata here.
