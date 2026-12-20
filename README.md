# Gable

One repository for a whole collection of agent skills, a router skill (`gable`) that says which skill to use when, and an installer that works through `npx`.

It is two things at once:

- an **Antigravity plugin** (`plugin.json` + `skills/`), installed with `agy plugin install`
- an **npm package** (`gable-skills`) whose CLI copies chosen skills into Antigravity, Gemini CLI or Claude Code, or zips them for Gemini web

```
gable/
├─ plugin.json              Antigravity plugin manifest
├─ package.json             npm package, bin: gable
├─ gable.config.json        groups, profiles, token budget (edit this)
├─ bin/gable.mjs            the CLI (no dependencies, Node 18+)
├─ assets/logo.svg
├─ docs/FINALIZE-ROUTES.md  a prompt that makes the agent verify the routing
└─ skills/
   ├─ gable/                the router skill: when-to-use, catalog, conflicts, component finder
   ├─ antigravity-prompt-writer/
   ├─ ...                   one folder per skill (your skills go here)
```

## 1. Put your skills in

```bash
node bin/gable.mjs import ~/path/to/your/skills --dry-run      # see what would happen
node bin/gable.mjs import ~/path/to/your/skills --fix-names    # copy them in; renames invalid folders
node bin/gable.mjs doctor                                       # validate everything
```

`--fix-names` turns a folder like `blencorp claude-code-kit main cli-kits_tailwindcss` into valid kebab-case and rewrites the `name:` line in its `SKILL.md` to match. Antigravity and Gemini web both require the folder name to equal the skill name.

## 2. Keep the router honest

```bash
node bin/gable.mjs index
```

This regenerates `skills/gable/references/catalog.md` (and the same list inside `antigravity-prompt-writer`) from each skill's own frontmatter, so the catalog can never drift from the skills.

`references/when-to-use.md` and the groups in `gable.config.json` are **drafts written from folder names**. Verify them by pasting the prompt in `docs/FINALIZE-ROUTES.md` into Antigravity, or edit them by hand. `doctor` keeps warning until the DRAFT line is removed.

## 3. Install

### A. Whole bundle as an Antigravity plugin

```bash
agy plugin validate --strict .          # run once before installing
agy plugin install ./gable              # local folder
agy plugin install https://github.com/<you>/<repo>    # or from GitHub
agy plugin list
```

Plugins install to `~/.gemini/config/plugins/gable`, and Antigravity uses every skill in `skills/`. Bump `version` in `plugin.json` on each release so installed copies update.

### B. A subset through npx (any target)

```bash
npx gable-skills install --target antigravity --scope global --profile ui
npx gable-skills install --target antigravity --only gable,ui-anti-slop,practical-design-tips
npx gable-skills install --target gemini-cli --scope workspace --group animation
npx gable-skills install --target claude --scope global --profile full --dry-run
npx gable-skills uninstall --target antigravity --scope global
```

Run it straight from GitHub without publishing: `npx github:<you>/<repo> install ...`

| Target | workspace | global |
|---|---|---|
| `antigravity` | `.agents/skills` | `~/.gemini/config/skills` |
| `gemini-cli` | `.gemini/skills` | `~/.gemini/skills` |
| `claude` | `.claude/skills` | `~/.claude/skills` |

Any other folder: `--dir <path>`. `gable paths` prints the table for your machine.

Safety: the installer never overwrites a folder it did not create unless you pass `--force`; it records what it installed in `.gable-manifest.json` so `uninstall` removes only those. `--dry-run` shows the plan. `--link` symlinks instead of copying (handy while editing).

### C. Gemini web

```bash
node bin/gable.mjs pack --only gable,antigravity-prompt-writer,ui-anti-slop
```

Makes `dist/<skill>.zip` files. In Gemini: Customize, Skills, Create, Upload. Re-upload a skill after you change it.

## 4. Mind the budget

Antigravity gives all customizations (skills, MCP, workflows, subagents) one shared budget of about 20,000 tokens for names, paths and descriptions. `gable doctor` estimates your cost and each profile's. If you are near the limit, install by profile rather than everything, shorten descriptions, or move rarely used skills out.

## 5. Commands

| Command | What it does |
|---|---|
| `list` | show skills, groups and descriptions |
| `doctor` | validate names, frontmatter, sizes, unsupported file types, groups, token cost; `--strict` fails on warnings |
| `index` | regenerate the catalog |
| `import <folder>` | bring skills in; `--fix-names`, `--dry-run`, `--force` |
| `install` | copy or link skills to a target |
| `uninstall` | remove what Gable installed |
| `pack` | zip skills for Gemini web |
| `paths` | show target folders |

Selectors work on `list`, `install`, `uninstall` and `pack`: `--profile`, `--group`, `--only`, `--skip`. The `gable` router is always included.

## 6. Publishing

1. `npm login`, then `npm publish` (the package name `gable-skills` was free when this was written; `gable` is taken). Set a real `license` first.
2. Or push to GitHub and use `npx github:<you>/<repo>` and `agy plugin install https://github.com/<you>/<repo>`.

**Licensing:** this repository bundles other people's skills. Before making it public, check each skill's license. If any are not yours to redistribute, keep the repository private, or leave those skills out and let `gable import` bring them in on each machine.

## Not verified here

The CLI was tested against stub skills with Node 22. `agy plugin validate` could not be run in this environment, so run it once yourself. Antigravity target paths come from its documentation; confirm them with `gable paths` and a `--dry-run` before relying on `--scope global`.
