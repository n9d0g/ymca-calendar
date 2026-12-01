# Writing tests

Read this before adding or changing a test.

## How the tests work

- **One seam: `build()`** (`src/build.ts`). Every test in `test/build.test.ts` calls `build()` with a fake `Fetcher`, a fixed `now` and, where it matters, a detail cache and the previous run's state. It asserts on what comes out: the Feeds' iCal text, the publish or hold-back decision, the alerts, and the cache and state for the next run. Nothing touches the network, the file system (apart from reading fixtures) or Discord, so `vpr test` is safe to run anywhere.
- **Fixtures are VirtuaGym's real pages,** saved as they were in `fixtures/virtuagym/`: week pages for each Category (`week-<event_type>-<category>-<monday>.html`) and two detail pages (`detail-*.html`). Most tests build on them; a test that needs a particular Room or description swaps in a small hand-written detail page. Formatting skips `fixtures/` so they stay byte for byte.
- **Time is fixed:** `NOW` is Monday 2026-11-23, noon in Toronto, so the window (7 days back to 2 weeks ahead) covers the captured weeks. Week pages outside the captured set are served the real empty page.

## What's tested

The sections in `test/build.test.ts` follow the build's rules:

- **Feeds and the window:** which week pages are fetched, one Feed per Space, Sessions in and out of the window, filler slots ignored, start order.
- **Spaces:** which Rooms make up each Space (ADR-0002), Sessions without a Room, Rooms in no Space.
- **Events:** how a Session becomes an event (Toronto time, Leader, Category, Room, ⓢ Sign-up and ⓡ Registration, stable UIDs).
- **Detail cache:** detail pages fetched once and reused, stale entries dropped, failed fetches.
- **Hold back:** when the build refuses to publish.
- **Run state, soft warnings and recovery:** warnings that still publish, failed runs, and the one recovered alert.

The Discord message format (`src/discord.ts`) and the CLI (`src/cli.ts`) have no tests of their own: they're thin, and the build's alerts are tested at the seam.

## Adding a test

1. **Test a rule once,** through `build()`. Search `test/` first; extend a test that already covers the rule instead of adding another.
2. **Use the fixtures** for anything about VirtuaGym's markup. When VirtuaGym changes its pages, save fresh ones into `fixtures/virtuagym/` (keep the naming) rather than editing the old ones by hand.
3. **A regression test names its issue** (`… (#12)`).
4. **A new test earns its place when it fails without its rule.** Break the rule once, watch the test fail, then restore it. Say so in the PR.
