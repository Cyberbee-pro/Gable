# Finalize the routing (paste this into Antigravity)

`skills/gable/references/when-to-use.md`, `conflicts.md` and the groups in `gable.config.json` were drafted from folder names only. This prompt has the agent read the real skills and correct them. Run it from the repository root.

```
/plan

Goal: Replace the draft routing in Gable with accurate routing based on what each skill actually contains.

Scope and inputs:
- Read every skills/*/SKILL.md: frontmatter and body. Open a skill's references/ only when its body points there.
- Files to edit: skills/gable/references/when-to-use.md, skills/gable/references/conflicts.md, and the "groups" block of gable.config.json.

Constraints:
- Edit nothing else. Do not change any skill's own files.
- Base each row on the skill's own description and body. If a skill's purpose is still unclear, list it under "Not routed yet" with one line saying why.
- Keep the table format. At most 12 words per cell. Use exact skill names.
- Record real overlaps in conflicts.md with a recommended tie-break and the reason. Do not invent overlaps.
- Put every skill in exactly one group.
- Delete the DRAFT line in when-to-use.md only when every skill is routed or listed as unclear.

Verify:
- Run `node bin/gable.mjs index`, then `node bin/gable.mjs doctor`. Fix every error. No skill should report "not in any group".
- Report: skills routed, skills unclear, overlaps found, and any skill whose description is too vague to route (suggest a better description).
```
