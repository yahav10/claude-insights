# Terminal demo script

Target length is 90–120 seconds. Record at readable terminal zoom. Show the commands and generated files without editing the output.

| Time | Screen and narration | Caption |
| --- | --- | --- |
| 0:00–0:15 | Open `examples/first-run/report.html`. Point to “Build Failures” and the missing-import example. | A synthetic /insight report identifies a recurring build failure. |
| 0:15–0:40 | From a clean checkout, run `npm ci`, `npm run build`, then `node bin/claude-insights.js analyze examples/first-run/report.html -o ./example-output --no-history`. | Generate a preview in an explicit output directory. |
| 0:40–1:05 | Show the CLI summary. Open `example-output/insights-todo.md` and locate the “Build Failures” task. | One friction area becomes two reviewable tasks. |
| 1:05–1:25 | Open `example-output/CLAUDE.md-additions.md` and read the import-path suggestion. Switch back to the report line that motivated it. | Trace the suggested rule back to the report. |
| 1:25–1:45 | Show the output directory and explain the review decision. | Review before copying a rule or skill into a project. |

Transcript for captions follows the narration column. The fixture and command are in [this directory](./README.md). Capture the terminal recording from a clean checkout so the visible result matches the fixture.
