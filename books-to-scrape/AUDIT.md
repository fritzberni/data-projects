# Publication audit: Books to Scrape

This file records the publication audit for this project: what was checked, what was found, what was fixed and what remains open. It contains no secret values, keys or personal details.

## How the audit was done

- **Tool:** Claude Code (Anthropic's AI coding assistant, model Claude Opus 5.5). Each audit ran in a fresh assistant session started in this project's root folder, using the audit prompt from the course submission guidelines, unchanged.
- **Rules given to the auditor:** do not print secret values, change files, run project code, commit or push.
- **Scope:** all project files, Git status (including ignored files), tracked files, the full Git history, commit author and committer metadata, and image metadata. The audit checked for:
  - secrets and personal data
  - files that should be excluded
  - `.gitignore` rules
  - missing dependencies or setup instructions
  - README coverage of purpose, data collection, persistence, user interaction, setup, learning and limitations
- **Secret scan:** pattern searches over every file and every commit, covering:
  - Supabase keys and project URLs
  - JWTs, GitHub tokens, private keys and other API keys
  - database connection strings
  - email addresses and local user paths

  The scan reported counts and file names only, never values.
- **I reviewed every finding myself** and decided which ones needed action, as recorded below.

| Round | Date | Repository |
|---|---|---|
| Earlier rounds | 19 November 2026 | The team's original group repository |
| Round 1 | 25 November 2026 | This repository (`data-projects`), after the project was moved in |
| Round 2 | 25 November 2026 | This repository, after the fixes |
| Round 3 | 15 December 2026 | This repository, final independent check before submission |

## Earlier audits (19 November 2026)

Audits of the team's group repository found and fixed these issues:

- the README was missing sections
- `.gitignore` was minimal
- no Python version was stated
- `.env` was written with default file permissions
- contributors' personal email addresses were in the commit history (rewritten to GitHub noreply addresses)

Two bugs on the overview page were also found and fixed in my own copy:

- books without a star rating
- search highlighting garbling text

No secret was ever committed.

## Round 1 findings (25 November 2026)

| # | Finding | Type | Decision | Reason |
|---|---|---|---|---|
| 1 | Secrets in the files or any of the commits | Confirmed OK | No action | None found. `.env` was never committed, and `.env.example` holds placeholders only. Every commit uses a GitHub noreply address. |
| 2 | A team member's earlier audit recorded that a database key and a GitHub token were exposed **outside** Git during setup | Confirmed (outside the repository) | **Done by the key owner** | The values were never in this repository. Exposed credentials must be rotated or revoked by their owner. I asked the team member to do this, and on 5 December 2026 they confirmed that the credentials were rotated. |
| 3 | `AUDIT.md` was out of date for this repository. It said there was no `LICENSE` and listed steps for the old group repository. | Confirmed | **Fixed** | Rewritten (this file). |
| 4 | The original group repository could still contain personal email addresses | Possible concern | No action | That repository is private and is not part of this submission. Its history was already rewritten to noreply addresses. |
| 5 | `.gitignore` could also cover tool caches and build output | Optional | **Fixed** | Added `.mypy_cache/`, `.ruff_cache/`, `.coverage`, `build/`, `dist/`, `*.egg-info/`, `.ipynb_checkpoints/` and `supabase/.temp/`. |
| 6 | `setup_supabase.py` writes `.env` a moment before restricting it to its owner, and overwrites an existing `.env` without asking | Minor | No action | The gap lasts a fraction of a second on a personal computer. The script is meant to (re)create the file. |
| 7 | The generated `index.html` (about 320 KB) is tracked | Possible concern | No action | Deliberate: graders can open the result without a database. This is documented in the README. |
| 8 | The page loads Google Fonts and the cover images from books.toscrape.com | Possible concern | No action | Normal for a demo page. Documented under Limitations. |

## Fixes made

Each fix is its own commit:

- Added an MIT `LICENSE`.
- Fixed the overview page for books without a star rating.
- Fixed search highlighting garbling text, for example a search for "amp".
- Replaced the Learning section with my own reflection, and pointed the setup steps to this repository.
- Extended `.gitignore` with tool caches and build output.
- Rewrote this `AUDIT.md` for the combined repository.

## Round 2 results (25 November 2026)

- **Secrets and personal data:** none found in the 16 tracked files or in any of this folder's commits. No `.env` was ever committed, and every commit uses a GitHub noreply address.
- **Fixes confirmed:**
  - the page bug fixes are present in both `templates/page.html` and `index.html`
  - `.gitignore` covers `.env`, virtual environments, caches and editor files
  - the `LICENSE` is present
- **Confirmed issues, fixed:**
  - A duplicate branch file created by iCloud sync inside the repository's local `.git` folder. It was local-only and contained no data. Deleted.
  - This section was still marked "pending". It is now filled in.
  - The README now warns that the secret key must never be used in browser code.
- **Closed after round 2:** on 5 December 2026 the team member confirmed that the credentials in finding 2 were rotated.
- **Optional ideas, not done:**
  - a pause and a custom User-Agent in the scraper (listed as a limitation)
  - a `pyproject.toml` stating the Python version
  - creating `.env` with private permissions from the start

## Round 3: final check (15 December 2026)

A new assistant session, with no knowledge of the earlier rounds, ran the same audit prompt once more before submission.

- **Confirmed issues:** none.
- **Checked again:**
  - no secrets in the 16 tracked files or any commit, and no `.env` was ever committed
  - every commit uses a GitHub noreply address
  - the generated `index.html` contains only public book data
  - the screenshot shows only the catalogue page and contains no metadata
- **Recommendations and my decisions:**
  - Record this round in `AUDIT.md`: **done** (this section).
  - Confirm that the old credentials from finding 2 are revoked, not only replaced: the team member confirmed the rotation on 5 December 2026. Checking it is up to the key owner.
  - Teammates are named by their public GitHub usernames: no action. Both took part in preparing the project for publication.
  - A Python version file, a pause between requests, private `.env` permissions from the start and automated tests: not done. These are optional, and the README lists them as limitations where relevant.
- **Related change:** the README's Learning section now refers to my teammate neutrally.

## Remaining limitations

- The audit is pattern-based. Finding no issues does not prove the project is completely safe.
- The auditor did not run the scraper or connect to Supabase. Whether Row Level Security is active in the live database was not checked, only `schema.sql`.
- The rotation of the credentials in finding 2 is based on the team member's confirmation. It cannot be checked from the repository.
- Whether the pinned package versions install on every Python version was not tested by the auditor.
- Settings on GitHub itself, such as visibility and forks, are outside the audit. They were checked separately when publishing.
