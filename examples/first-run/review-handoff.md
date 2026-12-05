# First-run launch review

The synthetic fixture is `report.html`. The expected output is in `generated/`. Run the command in this directory's README from a clean checkout to reproduce it.

For a local page preview, run `python3 -m http.server 8000` from the repository root and open `http://localhost:8000/site/`. The page uses local relative links for the example and README. Its external links point to the public repository, npm, and license.

Verification on 5 December 2026:

- `npm run build` passed.
- `npm run lint` passed.
- `npm test` passed with 347 tests across 14 files.
- The sample CLI run reported one friction area, two tasks, one skill, and five files.
- All three local links on the page resolved in the checkout.
- The landing page was visually checked at desktop and 390px mobile widths. The mobile viewport had no horizontal overflow. Keyboard Tab reached the skip link.

The demo script, captions, transcript outline, and draft launch copy are in this directory. A recording and publication preview remain to be completed before public launch. The repository's dependency install reported 16 npm audit findings. Dependency changes require separate review.
