# Monthly check: ymca-calendar

The repo-specific part of the monthly check. Read it alongside the shared checklist. Run commands from the repo root after `vp install`.

## Extra checks

- **Publish Feeds is running and succeeding.** It's scheduled every 2 hours, but GitHub skips many runs (#25). Expect at least two a day; gaps of more than 12 hours are a finding, and the surer fix is an outside trigger.
  `gh run list --workflow publish.yml --event schedule --limit 100`
  Any `failure` is a held-back build or a crash: open it with `gh run view <id> --log-failed` and look for which Category came back empty.
- **The published Feeds are reachable.** Each should print `200`:
  `for s in pool gyms studio-1 studio-2; do curl -s -o /dev/null -w "$s %{http_code}\n" https://n9d0g.github.io/ymca-calendar/$s.ics; done`
  Check the Space slugs against `SPACES` in `src/build.ts` first, in case one was added.
- **VirtuaGym still has the shape the fixtures assume** (ADR-0001). Parse this week's live pages with the real parser:
  ```sh
  node --input-type=module -e '
  import { parseWeek, weekUrl, parseDetail, detailUrl } from "./src/virtuagym.ts";
  const get = async (u) => (await fetch(u, { headers: { "User-Agent": "Mozilla/5.0 (compatible; ymca-calendar/1.0)" } })).text();
  const d = new Date(); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  const monday = d.toISOString().slice(0, 10);
  for (const t of [1, 2, 3, 4]) {
    const sessions = parseWeek(await get(weekUrl(t, monday)));
    const detail = sessions[0] ? parseDetail(await get(detailUrl(sessions[0].id))) : null;
    console.log(`event_type=${t}: ${sessions.length} Sessions, first Room: ${detail?.room ?? "none"}`);
  }'
  ```
  Every Category should have Sessions and a Room. A throw, zero Sessions or `none` means the markup moved: compare a fresh page with `fixtures/virtuagym/`. Community and Leadership (`event_type=5`) is left out because it's always empty.
- **No Room warnings in recent runs.** A new Room string leaves its Sessions out of every Feed (ADR-0002):
  `gh run view <latest scheduled run id> --log | grep -i "no space covers"`

## Fixes the run may make itself

- Add a new Room string to its Space in `SPACES` (`src/build.ts`), when the name makes the Space obvious (e.g. "Gym 3" would go in Gyms). Add a test case, then open a PR.
- Re-run a scheduled Publish Feeds run that failed on a transient fetch error: `gh run rerun <id>`.
- Refresh a fixture in `fixtures/virtuagym/` when VirtuaGym changed markup the parser still handles, so the tests match what's live.

## Leave alone

- Parser changes for a real markup break, and a new or renamed Category: open an issue labelled `needs-triage` with the failing output instead.
- A Room whose Space isn't obvious: ask, don't guess.
- The Actions cache (`.state`): never delete it. It holds the detail-page cache and the run state the health checks compare against.
- `publish.yml`'s schedule and its Discord notification rules.
- A `@types/node` major ahead of `.node-version`: it moves with the Node pin, not on its own.
