# YMCA Calendar

Subscribable calendars of the McDonald Family YMCA Centre's schedule: one iCal Feed per Space (the Pool, the Gyms, Studio 1 and Studio 2), so its Sessions show up in a personal calendar app. The Feeds are built from VirtuaGym's public schedule pages (ADR-0001) and published to GitHub Pages:

- `https://n9d0g.github.io/ymca-calendar/pool.ics`
- `https://n9d0g.github.io/ymca-calendar/gyms.ics`
- `https://n9d0g.github.io/ymca-calendar/studio-1.ics`
- `https://n9d0g.github.io/ymca-calendar/studio-2.ics`

Domain language is in [GLOSSARY.md](GLOSSARY.md), and decisions are in [docs/adr/](docs/adr/).

## Setup

Requires [Vite+](https://viteplus.dev) (`vp`). It brings the Node version in `.node-version` and pnpm (pinned in `package.json`).

```sh
vp install
```

There's no app to run locally and no secrets are needed. `vpr build` fetches the live pages and writes the Feeds to `public/`.

## Everyday commands

| Command      | What it does                                                                                    |
| ------------ | ----------------------------------------------------------------------------------------------- |
| `vpr check`  | Runs formatting, lint and type checks. Changes nothing.                                         |
| `vpr format` | Fixes formatting.                                                                               |
| `vpr test`   | Runs the tests once, against saved VirtuaGym pages. `vp test` watches.                          |
| `vpr build`  | Fetches VirtuaGym's live pages and writes the Feeds to `public/`. Keeps its cache in `.state/`. |

A pre-commit hook (`.vite-hooks/pre-commit`) fixes formatting and lint in staged files.

`vpr build` posts alerts to Discord only when `DISCORD_WEBHOOK_URL` is set, so a local build sends nothing.

## CI

- **Pull requests** run the `check` and `test` scripts through the shared workflow in [n9d0g/baseline](https://github.com/n9d0g/baseline) (`.github/workflows/ci.yml`). `main` requires that check to pass. The repo follows that baseline: same scripts, CI and docs as the other code repos.
- **Publish Feeds** (`.github/workflows/publish.yml`) builds and deploys the Feeds to GitHub Pages on every push to `main`, on a schedule, and by hand. The schedule asks for every 2 hours (`:17`), but GitHub skips many of those runs, so expect a few a day. Runs go one at a time and are never cancelled:
  1. on a push, check and test, skipped when a passing PR CI run already tested exactly this code (n9d0g/baseline's `actions/tested`)
  2. build the Feeds, restoring and saving `.state/` (the detail-page cache and the last run's counts) through the Actions cache
  3. upload and deploy to Pages
  4. a Discord notification (n9d0g/baseline's `actions/notify-discord`)
- **Holding back:** when a Category comes back empty or a week page can't be fetched, the build exits non-zero and nothing is deployed, so the last good Feeds stay live. The build posts its own alert (failure, warning or recovered) to Discord.
- **Notifications:** pushes and manual runs always post the deploy's outcome. Scheduled runs post only when the upload or deploy fails, so routine successes don't drown out real alerts.
- **Merging:** pull requests are squash-merged only, and PR titles are conventional commits with a gitmoji shortcode. The repo isn't versioned: there are no tags or Releases.

GitHub Actions secret: `DISCORD_WEBHOOK_URL`. Without it, alerts and notifications are skipped.
