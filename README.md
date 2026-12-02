# Data projects

Three small projects about collecting, storing and presenting data. Each project is in its own folder, with its own README (purpose, data collection, data persistence, user interaction, setup, learning, limitations and assistance), a screenshot and a publication audit (`AUDIT.md`).

| # | Project | What it is | Built with |
|---|---|---|---|
| 1 | [**Momentum Dash replica: Stillwater**](momentum-dash/) | My version of the Momentum Dash browser extension: a calm new tab page with clock, greeting, daily focus, to-dos, quote of the day and a focus timer | Chrome extension (Manifest V3), HTML, CSS, JavaScript |
| 2 | [**Books to Scrape**](books-to-scrape/) | Scrapes all 1,000 books from books.toscrape.com, stores them in a Supabase database and presents them in a searchable catalogue page | Python, requests, BeautifulSoup, Supabase (PostgreSQL) |
| 3 | [**TVmaze API**](tvmaze-api/) | A web app that searches TV shows and actors through the TVmaze API, shows details, cast and the next episode, and tracks watched episodes | HTML, CSS, JavaScript, TVmaze REST API |

## Quick start

```bash
git clone https://github.com/fritzberni/data-projects.git
cd data-projects
```

Then follow the **Setup** section in the README of the project you want to run:

- **Stillwater:** load the `momentum-dash` folder as an unpacked extension in Chrome.
- **Books to Scrape:** needs Python 3.9+ and a free Supabase account. To only look at the result, open `books-to-scrape/index.html`.
- **TVmaze API:** open `tvmaze-api/tv-episodes/index.html` in a browser. No installation or API key is needed.

## Repository structure

```
data-projects/
├── README.md            This overview
├── momentum-dash/       Project 1: Stillwater Chrome extension
├── books-to-scrape/     Project 2: scraper, Supabase storage and catalogue page
└── tvmaze-api/          Project 3: TVmaze API web app
```

## What I learned across the projects

Each project's README has its own Learning section. Two lessons apply to all three:

**Reading the requirements before starting the work**
- **Challenge:** We first prepared our three group repositories for submission. Only later did I realise that each of us had to submit the projects individually, in our own repository, so I had to restructure everything into this repository.
- **What I learned:** Read the submission guidelines completely at the start, and clarify unclear points, such as group or individual submission, before doing the work. It saves a lot of rework.

**Giving an AI assistant clear instructions**
- **Challenge:** When my instructions to the AI assistant were vague, for example "the document I uploaded" without saying which one, or a message I sent before finishing it, the assistant had to guess or ask back, which cost time.
- **What I learned:** An AI assistant works much better with clear and complete instructions: which file, what the goal is, and what "done" looks like. Working with AI is a communication skill, not only a technical one.

## About this repository

- **Projects 2 and 3 were group projects**, with `maxxeickhoff-eng` and `yannik-isw`. I brought them into this repository together with their full commit history, so every commit still shows who made it. Project 1 is my own.
- **Git history:** each project's history was moved into its own folder and merged here. Commit email addresses use GitHub's private noreply addresses.
- **Audits:** before publishing, each project was audited with the course's audit prompt, the findings were reviewed and fixed, and the audit was repeated. The results are in each project's `AUDIT.md`.
- **AI assistance:** the projects were built with help from Claude (Anthropic). Details are in each project's "Limitations and assistance" section.
- **Licence:** each project has its own MIT `LICENSE` file in its folder.
