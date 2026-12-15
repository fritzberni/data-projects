# Publication audit: TVmaze API (TV Episodes)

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
| Earlier round 1 and 2 | 19 November 2026 | The team's original group repository |
| Round 1 | 25 November 2026 | This repository (`data-projects`), after the project was moved in |
| Round 2 | 25 November 2026 | This repository, after the fixes |
| Round 3 | 15 December 2026 | This repository, final independent check before submission |

## Earlier audits (19 November 2026)

The first two rounds ran on the team's group repository. They found and fixed these issues:

- the README contained only a title
- no `LICENSE` and no `.gitignore`
- no credit to TVmaze, whose data is licensed CC BY-SA
- the macOS-only launcher was the only way to start the app described
- no screenshot

No secrets were found. A team member's personal email address in the commit history was left unchanged at the time, because it was a shared repository.

## Round 1 findings (25 November 2026)

| # | Finding | Type | Decision | Reason |
|---|---|---|---|---|
| 1 | Secrets, tokens or keys in the files or history | Confirmed OK | No action | None found. The TVmaze API needs no key. |
| 2 | `AUDIT.md` was out of date: it still described a personal email address in the history and the old repository name | Confirmed | **Fixed** | Rewritten (this file). When the project was moved into this repository, the history was rewritten so every commit uses a GitHub noreply address. |
| 3 | A team member is credited as an author but has no commits in this project | Possible concern | No action | All three of us worked on the project as a team. Not every contribution was a commit. |
| 4 | The screenshots show TV show posters and TVmaze summaries | Possible concern | No action | They contain no personal data. The README says posters belong to their rights holders and credits TVmaze. |
| 5 | A ZIP download may drop the executable setting of `start.command` | Possible concern | No action | The README also explains how to open `index.html` directly, which always works. |
| 6 | Code safety | Confirmed OK | No action | Show summaries are cleaned to plain text, there is no `innerHTML`, search input is URL-encoded and external links use `rel="noopener"`. |

## Fixes made

Each fix is its own commit:

- Rewrote this `AUDIT.md` for the combined repository.
- Replaced a team member's personal email address in the commit history with their GitHub noreply address, before the history was added to this repository.
- Updated the README setup step to point to the project folder.

## Round 2 results (25 November 2026)

- **Secrets and personal data:** none found in the 10 tracked files or in this folder's history. Every commit uses a GitHub noreply address.
- **Screenshots:** they show only the app, with no browser bars or personal data.
- **README:** covers all required sections, and its claims match `app.js`.
- **Confirmed issues, fixed:**
  - A duplicate branch file created by iCloud sync inside the repository's local `.git` folder. It was local-only and contained no data. Deleted.
  - This section was still marked "pending". It is now filled in.
- **Possible concerns, no action:** author credit and poster rights (see round 1).
- **Optional ideas, not done:** a `<noscript>` message and a meta description in `index.html`.

## Round 3: final check (15 December 2026)

A new assistant session, with no knowledge of the earlier rounds, ran the same audit prompt once more before submission. It also covered the README's Learning section, which I rewrote after round 2.

- **Confirmed issues:** none.
- **Checked again:**
  - no secrets in the files or any commit
  - every commit uses a GitHub noreply address
  - the screenshots show only the app and contain no metadata
  - the README matches `app.js`
- **Recommendations and my decisions:**
  - Record this round in `AUDIT.md`: **done** (this section).
  - The Learning section mentions that my first name was once a default value in another project: no action. It names no person and describes a problem that is already fixed.
  - The Learning section uses both "we" and "I": no action. "We" describes what the team did, "I" what I learned.
  - A `<noscript>` message and a meta description: not done (optional, as in round 2).

## Remaining limitations

- The audit is pattern-based. Finding no issues does not prove the project is completely safe.
- The auditor did not run the app. I tested it by hand in Chrome when taking the screenshots.
- TVmaze's current terms and rate limits were not re-checked online during the audit.
- Settings on GitHub itself, such as visibility and forks, are outside the audit. They were checked separately when publishing.
