# Publication audit

## What was checked

- **Tool:** Claude Code (Anthropic, model Claude Opus 5.5). Each audit ran in a fresh assistant session started in this project's folder, using the same fixed audit prompt.
- **Scope:** all project files, Git status, tracked files and the full Git history. The audit looked for secrets and personal data, files that should be excluded, `.gitignore` rules, missing dependencies or setup instructions, and README coverage (purpose, data collection, persistence, user interaction, setup, learning, limitations).
- **Rounds:** two.
  - Round 1, 19 November 2026, before any changes.
  - Round 2, 19 November 2026, after the fixes.
- The auditor was told not to print secret values, change files, run project code, commit or push.
- In addition, the app was opened in Chrome for the screenshots. A real search and a show page loaded without errors.

## Round 1 findings

| # | Finding | Decision | Reason |
|---|---|---|---|
| 1 | Secrets or credentials | No action needed | None found in the files or the history. The TVmaze API needs no key. |
| 2 | README was only a title | Action needed | All required sections were missing. |
| 3 | No `LICENSE` file | Action needed | Without one, nobody may legally reuse the code. |
| 4 | No credit to TVmaze | Action needed | TVmaze data is licensed CC BY-SA and asks for a credit link. |
| 5 | A team member's personal email address in the commit history | No action needed | Rewriting a shared repository's history would force the team to re-download it. Left as is unless the team member asks for a change. |
| 6 | No `.gitignore` | Action needed | It prevents macOS and editor files from being committed by accident. |
| 7 | `start.command` only works on macOS | Action needed | The README now explains how to start the app on any system. |
| 8 | Repository name (`API`) differs from the folder name | No action needed | The name belongs to the repository owner, and all README links are relative, so they work either way. |
| 9 | No screenshot in the README | Action needed | The assignment requires a screenshot or demo. |

## Fixes made

Each fix is its own commit:

- Added an MIT `LICENSE`.
- Added a `.gitignore`.
- Added a "Data provided by TVmaze" credit with a licence link to the page footer.
- Added two screenshots (`docs/`).
- Wrote the README with all the required sections, then added the Learning section.
- After round 2: named the Claude models accurately, added a note that posters belong to their rights holders, and made the authors in `LICENSE` match the README.

## Round 2 results

- **Secrets:** none found in the files or the full history.
- **README:** covers all required sections, and its claims match the code.
- **Confirmed issues, fixed:**
  - The README referred to `AUDIT.md`, which did not exist yet. This file resolves it.
  - `LICENSE` and README listed different authors. Now fixed.
  - The README named only one of the two Claude models used. Now fixed.
- **Possible concerns, no action:**
  - The team member's email address in the history (see finding 5).
  - Posters in the screenshots belong to their rights holders. This is noted in the README.
  - A ZIP download may lose the "executable" setting of `start.command`. The README also explains opening `index.html` directly, which always works.

## Remaining limitations

- The audit is pattern-based and manual. Finding no issues does not prove the project is completely safe.
- The auditor did not run the app. It was tested by hand in Chrome instead.
- TVmaze's current terms were not re-checked online during the audit.
- Settings on GitHub itself (visibility, forks) are outside the audit and were checked separately when publishing.
