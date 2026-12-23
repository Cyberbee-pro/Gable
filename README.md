# Gable

![Full Banner](banner.png)

One repository for a whole collection of agent skills, a router skill (`gable`) that says which skill to use when, and an installer that works through `npx`.

It is two things at once:

- an **Antigravity plugin** (`plugin.json` + `skills/`), installed with `agy plugin install`
- an **npm package** (`gable-skill`) whose CLI copies chosen skills into Antigravity, Gemini CLI or Claude Code, or zips them for Gemini web

```
gable/
├─ plugin.json              Antigravity plugin manifest
├─ package.json             npm package gable-skill (bin: gable, gable-skill)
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
agy plugin install https://github.com/Cyberbee-pro/Gable    # or from GitHub
agy plugin list
```

Plugins install to `~/.gemini/config/plugins/gable`, and Antigravity uses every skill in `skills/`. Bump `version` in `plugin.json` on each release so installed copies update.

### B. Install through npx (any target)

```bash
npx gable-skill                                  # installs all skills into ./.agents/skills (asks above 25; pass --yes in scripts)
npx gable-skill install ui -g                    # global install of the ui profile
npx gable-skill install gable,ui-anti-slop -n    # dry-run specific skills
npx gable-skill install animation -t gemini-cli  # workspace install of the animation group
npx gable-skill install full -t claude -g -n     # global Claude dry-run
npx gable-skill uninstall -g                     # remove what Gable installed globally
```

Prefer a short command? Run `npm i -g gable-skill`, then use `gable`.

Run it straight from GitHub without publishing: `npx github:Cyberbee-pro/Gable install ...`

| Target | workspace | global |
|---|---|---|
| `antigravity` | `.agents/skills` | `~/.gemini/config/skills` |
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

Selectors work on `list`, `install`, `uninstall` and `pack`: positional shorthand (`[profile|group|a,b]`), `--profile`, `--group`, `--only`, `--skip`. Running `npx gable-skill` with no command or `install` with no selector defaults to profile `all` (every valid skill). Short flags: `-g` (`--scope global`), `-n` (`--dry-run`), `-t <target>` (`--target <target>`). Use `--yes` to skip confirmation when installing more than `confirmAbove` skills (25 by default). The `gable` router is always included.

