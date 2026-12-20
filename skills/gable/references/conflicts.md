# Overlaps and how to choose

These overlaps are visible from skill names. They are questions to settle, not conclusions. Read the descriptions in `catalog.md` before deciding.

| Overlap | Why it matters | Suggested tie-break |
|---|---|---|
| `security-audit` and `app-security-audit` | Two security checklists | Pick one as canonical, or run both and merge findings by topic |
| `deslop`, `unslop`, `ui-anti-slop` | Three "remove the generic look" skills | Use one per task; prefer the one whose description matches the artifact (UI vs text vs code) |
| `better-ui`, `better-interface`, `better-layout`, `better-typography`, `better-colors`, `better-motion` and `practical-design-tips`, `type-scale-ratios`, `ux-animation-principles` | Same topics from different sources | Specific beats general: use `type-scale-ratios` for sizes, `better-typography` for broader type advice |
| `animation-vocabulary` and `design-vocabulary` | Both define terms | Use the animation one for motion terms, the design one for everything else |
| `learn-taste`, `design-taste-frontend` and the nine named taste skills | Different meanings of "taste" | Named taste skills apply a fixed style to named parts; the others are about discovering or applying the user's own taste |
| `design-skills` and this repository's design pack | Possible duplicate of the same material | Check whether it is an earlier copy; keep one |
| `grill-me` and Antigravity's built-in `/grill-me` | Skill names become `/<name>` commands, so the same name may collide | Rename the skill (for example `grill-me-design`) or confirm which one runs |
| `animate` and `animate-expo` | Web vs Expo/React Native | Choose by the project's framework |

General order when still unsure: the user's own `ponytail` skill, then the more specific skill, then the one the user named.

## Folder name problems

A folder called `blencorp claude-code-kit main cli-kits_tailwindcss` is not a valid skill name (spaces and underscore). Antigravity requires lowercase kebab-case that matches the `name` in `SKILL.md`. `gable import --fix-names` renames it to `blencorp-claude-code-kit-main-cli-kits-tailwindcss`; you may prefer a shorter name such as `tailwindcss-kit`.
