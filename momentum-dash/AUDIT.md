# Publication audit

## What was checked

- **Tool:** Claude Code (Anthropic, model Claude Opus 5.5). Each audit ran in a fresh assistant session started in this project's folder, using the same fixed audit prompt.
- **Scope:** all project files, Git status, tracked files and the full Git history. The audit looked for secrets and personal data, files that should be excluded, `.gitignore` rules, missing dependencies or setup instructions, and README coverage (purpose, data collection, persistence, user interaction, setup, learning, limitations).
- **Rounds:** two.
  - Round 1, 19 November 2026, before any changes.
  - Round 2, 19 November 2026, after the fixes.
- The auditor was told not to print secret values, change files, run project code, commit or push.
- In addition, the extension was opened in Chrome to take the screenshot, and no errors were reported.

## Round 1 findings

| # | Finding | Decision | Reason |
|---|---|---|---|
| 1 | Secrets or credentials | No action needed | None found in the files or the history. The extension makes no network requests. |
| 2 | A personal first name was the default greeting name for every user | Action needed | Personal data should not be shown to every user. |
| 3 | A personal email address in the commit metadata | Action needed | It would become public with the history. |
| 4 | No `LICENSE` file | Action needed | Without one, nobody may legally reuse the code. |
| 5 | README missing Data collection, Learning and Limitations sections, and the browser requirement | Action needed | These are required for the assignment. |
| 6 | No `.gitignore` | Action needed | It prevents macOS files and extension signing keys (`*.pem`) from being committed by accident. |
| 7 | A code comment called all quotes "public-domain" | Action needed | Not every quote is in the public domain, so the comment was inaccurate. |
| 8 | Repository name contains the product name "Momentum" | No action needed | The README says the project is an original replica "inspired by" Momentum Dash, which the assignment asks for. |
| 9 | Stored data is not encrypted | No action needed | It is normal for local extension storage. The README now says so. |
| 10 | No screenshot in the README | Action needed | The assignment requires a screenshot or demo. |

## Fixes made

Each fix is its own commit:

- The default greeting name is now the neutral "friend".
- The quote comment now describes the list accurately.
- Added a `.gitignore` for macOS, editor and packaging files, including `*.pem`.
- Added an MIT `LICENSE`.
- Added a screenshot (`docs/screenshot.png`).
- Restructured the README into the required sections, then added the Learning section.
- Rewrote the commit history so every commit uses GitHub's private noreply email address instead of a personal one.

## Round 2 results

- **Secrets:** none found in the files or the full history. The extension has no network access or host permissions.
- **Email:** every commit uses the GitHub noreply address.
- **README:** covers all required sections, and its claims match the code.
- **Confirmed issue:** the README referred to `AUDIT.md`, which did not exist yet. This file resolves it.
- **Possible concerns, no action:**
  - The first commit still contains the old default first name in its history. No action: the first name can already be guessed from the GitHub username, and the current files are clean.
  - Some quote attributions may be traditional rather than exact. No action: the quotes are short, attributed and only used for display.
  - The repository name is unchanged (see finding 8).

## Remaining limitations

- The audit is pattern-based and manual. Finding no issues does not prove the project is completely safe.
- The auditor did not run the extension. It was tested by hand in Chrome instead.
- Image metadata was checked with basic tools only.
- Settings on GitHub itself (visibility, forks) are outside the audit and were checked separately when publishing.
