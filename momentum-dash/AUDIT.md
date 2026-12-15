# Publication audit: Stillwater (Momentum Dash replica)

This file records the publication audit for this project: what was checked, what was found, what was fixed and what remains open. It contains no secret values or personal details.

## How the audit was done

- **Tool:** Claude Code (Anthropic's AI coding assistant, model Claude Opus 5.5). Each audit ran in a fresh assistant session started in this project's root folder, using the audit prompt from the course submission guidelines, unchanged.
- **Rules given to the auditor:** do not print secret values, change files, run project code, commit or push.
- **Scope:** all project files, Git status, tracked files, the full Git history of this folder, commit author and committer metadata, and image metadata. The audit checked for:
  - secrets and personal data
  - files that should be excluded
  - `.gitignore` rules
  - missing dependencies or setup instructions
  - README coverage of purpose, data collection, persistence, user interaction, setup, learning and limitations
- **I reviewed every finding myself** and decided which ones needed action, as recorded below.

| Round | Date | Repository |
|---|---|---|
| Earlier round 1 and 2 | 19 November 2026 | The project's original standalone repository |
| Round 1 | 25 November 2026 | This repository (`data-projects`), after the project was moved in |
| Round 2 | 25 November 2026 | This repository, after the fixes |
| Round 3 | 15 December 2026 | This repository, final independent check before submission |

## Earlier audits (19 November 2026)

The first two rounds ran on the original standalone repository. They found and fixed these issues:

- my first name was used as the default greeting name for every user (changed to "friend")
- a personal email address in the commit metadata (changed to GitHub's private noreply address)
- missing `LICENSE`, `.gitignore`, screenshot and README sections
- an inaccurate code comment calling all quotes "public-domain"

No secrets were found.

## Round 1 findings (25 November 2026)

| # | Finding | Type | Decision | Reason |
|---|---|---|---|---|
| 1 | Secrets, tokens or keys in the files or history | Confirmed OK | No action | None found. The extension makes no network requests and has no host permissions. |
| 2 | `AUDIT.md` described the old standalone repository and did not mention the move into this repository | Confirmed | **Fixed** | Rewritten (this file). |
| 3 | The very first commit still contained my first name as the old default greeting name | Possible concern | **Fixed** | The history was rewritten before the first public push, so no commit contains it anymore. |
| 4 | This repository also contains other contributors' commits (projects 2 and 3) | Possible concern | No action | They use GitHub noreply addresses, so no personal email addresses are exposed. |
| 5 | The folder name and README use the product name "Momentum Dash" | Possible concern | No action | The README says this is an original replica "inspired by" Momentum Dash, as the assignment asks. |
| 6 | Some quote attributions may be traditional rather than exact | Possible concern | No action | The quotes are short, attributed and only displayed. The README describes them as "short, attributed quotes and proverbs". |
| 7 | `.gitignore` could also list `Thumbs.db` and `*.log` | Optional | No action | Neither file type is produced by this project. The root `.gitignore` covers editor and macOS files. |

## Fixes made

Each fix is its own commit:

- Rewrote this `AUDIT.md` for the combined repository.
- Rewrote the Git history so the first commit no longer contains my first name. The final files did not change.
- Updated the README setup step to point to the `momentum-dash` folder.

## Round 2 results (25 November 2026)

- **Secrets and personal data:** none found in the 15 tracked files or in this folder's history. Every commit uses a GitHub noreply address, and no real name appears in the files or the history.
- **Images:** the screenshot and icons contain no metadata.
- **README:** covers all required sections, and its claims match the code.
- **Confirmed issues, fixed:**
  - A duplicate branch file created by iCloud sync inside the repository's local `.git` folder. It was local-only and contained no data. Deleted.
  - This section was still marked "pending". It is now filled in.
- **Possible concerns, no action:** the product name "Momentum Dash" and quote attributions (see round 1). Old pre-rewrite commits in the local Git cache were cleared before publishing.
- **Optional ideas, not done:** a minimum Chrome version in `manifest.json`, and a README note that clearing extension data deletes the saved data.

## Round 3: final check (15 December 2026)

A new assistant session, with no knowledge of the earlier rounds, ran the same audit prompt once more before submission.

- **Confirmed issues:** none.
- **Checked again:**
  - no secrets in the files or any commit
  - every commit uses a GitHub noreply address, and no first name appears in the history
  - the icons and screenshot contain no metadata
  - the README matches the code
- **Recommendations and my decisions:**
  - Record this round in `AUDIT.md`: **done** (this section).
  - Add a minimum Chrome version to `manifest.json`: not done. The README already says a browser with Manifest V3 support is needed.
  - The product name and quote attributions: no action, as decided in round 1.
- **Related change:** the README's Data collection section now starts with "Not applicable", as the guidelines ask for sections that do not apply.

## Remaining limitations

- The audit is pattern-based. Finding no issues does not prove the project is completely safe.
- The auditor did not run the extension. I tested it by hand in Chrome when taking the screenshot.
- The icons were checked by their metadata only.
- Settings on GitHub itself, such as visibility and forks, are outside the audit. They were checked separately when publishing.
