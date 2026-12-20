# When to use which skill

Routed from each skill's own `SKILL.md` frontmatter and body. Confirm exact descriptions in `catalog.md`. Skills marked `explicit only: type /<name>` have `disable-model-invocation: true` and must never be loaded automatically.

## Routing table

| Situation | Start with | Also consider |
|---|---|---|
| Decide which skill fits | `gable` | `ask-emil` (explicit only: type `/ask-emil`) |
| Build UI from Figma or screenshot | `build-design` | `better-layout`, `better-typography`, `better-colors` |
| Build or redesign a company website | `design-taste-frontend` | `impeccable`, `hero-section-design` (draft) |
| Full frontend design, audit, polish suite | `impeccable` | Narrow single-purpose skill instead |
| Style with Tailwind CSS v4 | `tailwindcss` | `better-colors`, `better-layout` |
| Pick a frontend UI library | `pick-ui-library` (explicit only: type `/pick-ui-library`) | `ask-sonner` for Sonner toasts |
| Sonner toast setup or bugs | `ask-sonner` | |
| Build divergent UI prototypes | `prototype` (explicit only: type `/prototype`) | `variant` (explicit only: type `/variant`) |
| Build component variants on real page | `variant` (explicit only: type `/variant`) | `prototype` (explicit only: type `/prototype`) |
| Render all component states with switcher | `state-machine` (explicit only: type `/state-machine`) | `break` (explicit only: type `/break`) |
| Stress-test component in isolation page | `break` (explicit only: type `/break`) | `break-ui` for worst-case data toggle |
| Stress-test UI with worst-case data | `break-ui` | `break` (explicit only: type `/break`) |
| Review an existing screen or flow | `better-interface` | `impeccable`, `practical-design-tips` |
| Review a branch, PR, or diff | `interface-review` (explicit only: type `/interface-review`) | `better-interface` |
| Explain how a site or effect works | `explain-interface` (explicit only: type `/explain-interface`) | `design-vocabulary` |
| Remove AI-generated look from UI | `unslop` | `ui-anti-slop` (20-item checklist) |
| Check 20 AI-slop UI tells | `ui-anti-slop` | `unslop` (9-pass redesign) |
| Polish surfaces, shadows, radii, icons | `better-ui` | `concentric-radius`, `practical-design-tips` |
| Nested rounded corner math | `concentric-radius` | `better-ui` |
| Quick everyday UI/CSS polish fixes | `practical-design-tips` | `better-ui`, `better-layout`, `better-colors` |
| Layout, grouping, alignment, RTL | `better-layout` | `fix-layout-shift` for jumping content |
| Fix CLS or jumping content | `fix-layout-shift` | `better-layout`, `better-typography` |
| Typography rendering, measure, wrapping | `better-typography` | `type-scale-ratios` for size ratios |
| Choose font sizes by ratio | `type-scale-ratios` | `better-typography` |
| Color palettes, tokens, contrast math | `better-colors` | `better-accessibility` for pass rules |
| Interface copy, labels, errors | `better-writing` | |
| WCAG 2.2 keyboard, focus, ARIA | `better-accessibility` | `better-colors` for contrast measurement |
| Design landing page hero (draft) | `hero-section-design` | `ui-anti-slop`, `design-taste-frontend` |
| Button hover/click styles (draft) | `button-micro-interactions` | `ux-animation-principles`, `better-motion` |
| Apple fluid interface principles | `apple-design` | `gestures`, `emil-design-eng` |
| Emil design-engineering polish | `emil-design-eng` | Narrower motion or UI skill |
| Build a web animation | `animate` | `better-motion`, `ux-animation-principles` |
| Build React Native/Expo animation | `animate-expo` | `gestures` |
| Coordinate multiple moving elements | `choreograph` | `animate`, `ux-animation-principles` |
| Build drag, swipe, sheet gestures | `gestures` | `apple-design`, `pick-ui-library` |
| Fix dropped frames or jank | `animation-performance` | `animate`, `review-animations` |
| Find places worth animating | `find-animation-opportunities` | `choreograph` |
| Audit motion and plan fixes | `improve-animations` | `review-animations` (explicit only: type `/review-animations`) |
| Review animation code strictly | `review-animations` (explicit only: type `/review-animations`) | `improve-animations`, `animation-performance` |
| Remove unnecessary animations | `remove-animations` | `find-animation-opportunities` |
| Motion timing principles and rules | `ux-animation-principles` | `better-motion` |
| Name a motion effect | `animation-vocabulary` | `design-vocabulary` |
| Name a general UI/design term | `design-vocabulary` | `animation-vocabulary` |
| Capture session corrections as rules | `learn-taste` (explicit only: type `/learn-taste`) | `impeccable` (`init`/`document`) |
| Named retro VHS/CRT portfolio style | `arc-vhs-crt` | Named parts only |
| Named code-syntax developer identity | `code-as-copy` | Named parts only |
| Named bold agency showcase style | `desire-through-disruption` | Named parts only |
| Named flat color-block glyph slide | `flat-block-glyph` | Named parts only |
| Named 1984 brush-ink magazine cover | `ink-on-black-cover` | Named parts only |
| Named odometer stats and ROI studio | `odometer-studio` | Named parts only |
| Named pixel-mosaic and grid-type style | `pixel-grid-modernism` | Named parts only |
| Named 3D/360 product viewer module | `pragen-3d-showcase` | `pragen-luxury-precision` |
| Named luxury bracket/spec UI style | `pragen-luxury-precision` | `pragen-3d-showcase` |
| Mobile web CSS and meta fixes | `mobile-native` | `animate-expo` for React Native |
| Modern Swift 6 and concurrency | `write-swift` | |
| Kotlin patterns, Coroutines, Ktor, Exposed | `kotlin` | Load matching `.md` inside `kotlin/` |
| Clean AI slop from code diffs | `deslop` | `thermo-nuclear-code-quality-review` |
| Reference guides (standards, TDD, MCP) | `bettercode` | Load matching `.md` inside `bettercode/` |
| Strict maintainability code audit | `thermo-nuclear-code-quality-review` (explicit only: type `/thermo-nuclear-code-quality-review`) | `improve-codebase-architecture` |
| Deepen codebase modules/architecture | `improve-codebase-architecture` (explicit only: type `/improve-codebase-architecture`) | Calls uninstalled `codebase-design` skill |
| Migrate to `@cloudflare/oxlint-config` | `migrate-oxlint-config` | |
| Codebase security audit or guidance | `security-audit` | `app-security-audit` for web apps |
| 14-check web app security list | `app-security-audit` | `security-audit` for deeper audits |
| Generate project verification skill | `create-verification-skill` (explicit only: type `/create-verification-skill`) | `bettercode` (`verification-loop.md`) |
| Autonomous work while away | `afk` (explicit only: type `/afk`) | Works on local `afk/<date>` branch |
| Mine past sessions for tooling | `upskill` (explicit only: type `/upskill`) | `learn-taste` (explicit only: type `/learn-taste`) |
| Interview to sharpen a plan | `grill-me` (explicit only: type `/grill-me`) | See `conflicts.md` (collides with `/grill-me`) |
| Write a prompt for Antigravity | `antigravity-prompt-writer` | |

## Explicit-only skills (`disable-model-invocation: true`)

Never load these automatically; the user must invoke them directly:

`afk`, `ask-emil`, `break`, `create-verification-skill`, `explain-interface`, `grill-me`, `improve-codebase-architecture`, `interface-review`, `learn-taste`, `pick-ui-library`, `prototype`, `review-animations`, `state-machine`, `thermo-nuclear-code-quality-review`, `upskill`, `variant`.

## Notes

- **Draft source material:** `button-micro-interactions` and `hero-section-design` are marked draft inside their own `SKILL.md` files.
- **Uninstalled references:** `grill-me` only says `Call the Skill tool with "grilling".` and `improve-codebase-architecture` references `"codebase-design"`; neither target skill is installed in this repository.
- For design-pack component lookups (button, form, card, table, hero, empty state, taste parts) see `component-finder.md`.
