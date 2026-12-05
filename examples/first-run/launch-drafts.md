# Launch drafts

## AI Lounge post

I built `claude-insights` to turn Claude Code `/insight` reports into suggestions you can review. It reads the report and drafts a to-do list, CLAUDE.md additions, settings suggestions, and skills.

The example in the repository uses a synthetic report about build failures from missed import paths. Running the CLI produces a task and a proposed rule to verify imports after moving or adding files. The README shows the exact command and output. Start with the preview command, inspect the source report and generated files, and decide what fits your project.

Source and example: https://github.com/yahav10/claude-insights

## Short GitHub/X version

`claude-insights` turns Claude Code `/insight` reports into reviewable tasks, rules, settings suggestions, and skills. Try the synthetic build-failure example from the README and trace one suggestion back to its report finding. https://github.com/yahav10/claude-insights

## Replies

**Does it edit my project?** The example uses an explicit output directory and writes a preview there. `--apply` is a separate option that merges suggestions into a selected project.

**Where do I get a report?** Run `/insight` in Claude Code, then pass the HTML report path to `analyze`. The CLI also checks `~/.claude/usage-data/report.html` when no path is supplied.

**Can I trust every generated rule?** Treat each result as a proposal. Read the report finding, inspect the generated text, and test the change against your project before using it.
