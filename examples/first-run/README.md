# First-run example

`report.html` is synthetic. It contains one build failure pattern and one proposed CLAUDE.md rule. It contains no session data.

From the repository root, run:

```bash
npm ci
npm run build
node bin/claude-insights.js analyze examples/first-run/report.html -o ./example-output --no-history
```

The command reports one friction area, two tasks, one generated skill, and five files:

- `example-output/insights-todo.md`
- `example-output/CLAUDE.md-additions.md`
- `example-output/.claude/settings-insights.json`
- `example-output/.claude/skills/build-failures/SKILL.md`
- `example-output/insights-README.md`

The traceable result is the task to address “Build Failures” and the suggested rule “Always verify import paths after moving or adding files.” Read the report and generated rule before deciding whether that rule fits your project. The CLI output is a proposal for review.

[Watch the 96-second captioned demo](demo.mp4). Its scenes use the synthetic fixture and output from the command above. The [demo script](demo-script.md) serves as the transcript.

If the report is missing, check the file path. If the CLI reports zero friction areas, inspect the report format before using generated suggestions. This sample uses only the HTML fields needed to exercise the parser.
