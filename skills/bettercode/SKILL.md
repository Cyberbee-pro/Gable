---
name: bettercode
description: Reference collection of standalone coding-practice guides covering coding standards, CodeScene Code Health MCP, Context7 documentation lookup, Plankton write-time linting hooks, TDD workflow, and six-phase session verification. Use when you need one of these specific reference guides (not for general security audits).
---

# bettercode

A reference collection of eight standalone markdown guides. Load only the file that matches the task.

## Reference files

| File | Summary |
|---|---|
| `code-standards.md` | Baseline cross-project coding conventions for naming, readability, immutability, TypeScript/JS, React, API design, and testing (`coding-standards`). |
| `codehealth.md` | Real-time structural Code Health via CodeScene MCP (`@codescene/codehealth-mcp`) for reviewing files before edits, checking score deltas, and gating commits/PRs (`codehealth-mcp`). |
| `documentation-lookup.md` | Fetching up-to-date library and framework documentation via Context7 MCP (`resolve-library-id` and `query-docs`) instead of training data (`documentation-lookup`). |
| `plankton-code-quality.md` | Write-time code quality enforcement using Plankton PostToolUse hooks for auto-formatting, linting, and subprocess fixes on file edits (`plankton-code-quality`). |
| `tdd-workflow.md` | Test-driven development workflow (red, green, refactor) targeting 80%+ coverage across unit, integration, and E2E tests (`tdd-workflow`). |
| `verification-loop.md` | Six-phase session verification (build, type check, lint, tests with coverage, security grep, diff review) producing a PASS/FAIL report (`verification-loop`). |
| `security-review.md` | Standalone checklist for authentication, user input, secrets, API endpoints, and sensitive data (`security-review`). |
| `Cloud & Infrastructure Security Skill.md` | Standalone cloud infrastructure, IAM, CI/CD, logging/monitoring, and deployment checklist (`cloud-infrastructure-security`). |

## Notes

- `security-review.md` and `Cloud & Infrastructure Security Skill.md` live inside this collection; for general security audits, see `security-audit` or `app-security-audit` in `skills/gable/references/conflicts.md`.
- `Cloud & Infrastructure Security Skill.md` uses a markdown table header instead of YAML frontmatter.
- `verification-loop.md` begins with a blank line before its YAML frontmatter and declares `license: MIT`.
