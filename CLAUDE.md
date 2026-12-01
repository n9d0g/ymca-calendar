# CLAUDE.md

## Conventions

- PR titles are conventional commits with a gitmoji shortcode (`feat: :sparkles: …`, `fix: :bug: …`, `chore: :wrench: …`). PRs are squash-merged, so the title becomes the commit on `main`. The repo isn't versioned.
- Merging to `main` publishes the Feeds to GitHub Pages straight away (see the README's "CI" section). Never break a Feed's URL (`<space-slug>.ics`): people are subscribed to them.
- Write domain words from `GLOSSARY.md` (Session, Space, Room, Category, Feed…) in code, tests and docs.
- `vpr test` and `vpr check` touch nothing live. `vpr build` fetches VirtuaGym's live pages (ADR-0001).

## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues for `n9d0g/ymca-calendar`, via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

### Testing

Before adding or changing a test, read `docs/agents/testing.md` (one seam, `build()`, fed VirtuaGym's saved pages).

### Monthly check

The repo-specific part of the monthly maintenance check. See `docs/agents/monthly-check.md`. The repo follows [n9d0g/baseline](https://github.com/n9d0g/baseline)'s `baseline.md`.
