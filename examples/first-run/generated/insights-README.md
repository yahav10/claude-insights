# Insights Output — Placement Guide

## Generated Files

| File | What It Is | Where To Put It |
|------|-----------|-----------------|
| `CLAUDE.md-additions.md` | Rules for Claude based on your friction patterns | Copy contents into your project's root `CLAUDE.md` |
| `insights-todo.md` | Prioritized task list with steps | Keep as reference, work through tasks |
| `.claude/settings-insights.json` | Hook configurations | Merge into your `.claude/settings.json` |
| `.claude/skills/build-failures/SKILL.md` | `/build-failures` skill | Copy to your project's `.claude/skills/` |

## Quick Start

1. **CLAUDE.md**: Open `CLAUDE.md-additions.md`, copy the rules you want into your project's `CLAUDE.md`
2. **Settings**: Open `.claude/settings-insights.json`, merge the hooks config into your existing `.claude/settings.json`
3. **Skills**: Copy the `.claude/skills/` directories into your project's `.claude/skills/` directory
4. **Test**: Start a new Claude Code session and try `/build-failures` on your next task

## Testing Skills

- `/build-failures` — Prevents builds failed due to missing imports.
