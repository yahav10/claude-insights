# claude-insights project guidance

- Keep report parsing in src/ and preserve the CLI under bin/. Use anonymized fixtures for reports and avoid logging private session contents.
- Run `npm test`, `npm run lint` and `npm run build`. Check both valid input and incomplete reports when changing the parser.
