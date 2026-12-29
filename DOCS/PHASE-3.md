# Phase 3 · Sage green and a deeper practice library

29–30 December 2026 IST · Local verification · [Brief](PHASE-3-BRIEF.md) · [Acceptance](ACCEPTANCE.md) · [Next milestone](NEXT-PROMPT.md)

## Try it locally

Use Node 24. On a fresh checkout install locked dependencies with `npm.cmd ci`. Leave release variables unset.

~~~powershell
npm.cmd run check
python -m http.server 4382 --bind 127.0.0.1 --directory out
~~~

1. Open [Today](http://127.0.0.1:4382/). Compare the [earlier dashboard](Before-sage.png) with [desktop](Workspace-1360.png) and [phone](Workspace-390.png). Compare the [earlier challenge](Before-challenge.png) with [the new invitation](Challenge.png) and [result](Challenge-result.png).
2. Go to [Practice](http://127.0.0.1:4382/#practice). Search for CN and choose Python as the subject to try the empty state. Clear filters, search CN again and start TCP byte streams. In a disposable profile choose the first option on the first example. Read the specific explanation and expand the others. [Library](Library.png) · [Phone search](Search-phone.png) · [Phone feedback](Feedback-phone.png)
3. Visit Review, then Practice or Notes. Try [last-minute practice](Last-minute.png). It uses up to three unresolved skills, prioritising missed answers and then older attempts. A correct independent warm-up leaves the delayed review in place. Further help, lateness or a miss resets the 24-hour interval. A fresh independent solve in Review is still required to clear the topic.
4. Try [String equality](Code-sage.png), the Python spoken prompt in Recall, Planner's seven days and the 12 printable notes. Sprints keeps [the fixed challenge](http://127.0.0.1:4382/challenge/placement-01/). Notes links to [the SQL guide](http://127.0.0.1:4382/sql/count-after-left-join/).
5. Choose **Offline & backup**. Export private JSON before updating. Download or update to the [12-skill pack](Offline-ready.png) before disconnecting. Reopen on the same host, port and profile. [Resume a saved set](Resume-set.png) or [preview an import](Restore-phone.png). Keep backups private. They contain submitted study state in plaintext and exclude active drafts.

## What changed

The shared primary gradient runs from #174734 to #39664d. White text measured 10.57, 8.36 and 6.60 to one at the start, midpoint and end. [Design](DESIGN.md) covers dark code panels, disabled states and print. The archive and HTML prototype keep their original designs.

[Content](CONTENT.md) covers the seven additions, their verification and revision policy. The 48 active prompts cover 12 skills in 10 subjects with 24 public examples and 24 reserved checks. Each has a hint, worked solution and three explanations for incorrect choices. Opening a reserved check still consumes exposure. XP, repeat labels and history use stable item IDs. A saved round uses its original revision. Navigation and search work locally with the entire bank downloaded.

## QA record

- Baseline passed 20 tests. Final `npm.cmd run check` passed 29 tests, strict type checking, static production build and export validation across 12 HTML files. The [isolated metadata fixture](PHASE-1.md) approved two example.test URLs. The subsequent ordinary build approved zero, with an empty sitemap and indexing disabled. Node emitted a non-fatal module-format warning for direct TypeScript imports.
- In a disposable Playwright CLI session against the export, run `playwright-cli -s=prep-phase3 open about:blank`, then `playwright-cli -s=prep-phase3 run-code --filename=tests/phase3.js`. Repeat the run-code command for each of the seven scripts in [Phase 2 browser commands](PHASE-2.md#browser-commands), using the same disposable session. Inspect results for errors even when the CLI exits zero. These scripts alter local data and write screenshots.
- All eight scripts passed on Chrome 159.0.8154.113. [Phase 3](../tests/phase3.js) checked keyboard filter order, focus restoration, aliases, empty results, disabled and hover states, contrast, feedback, targeted practice, Recall, Notes and seven-day coverage. All eight modes fit at 320 CSS pixels and at 200% CSS zoom after fixing Sprints wrapping. Print media and reduced motion were simulated. The workspace suite also checked five viewport widths. The guide remained readable with JavaScript disabled. The fixed challenge matched across profiles. Sharing cancellation was simulated. No external invitations were sent. Browser runs reported no unexpected errors.
- Storage and continuity covered migration, stale writers without notifications, expiry, unsupported versions, restore, undo, reset and simultaneous tabs. For persistent Chrome, resolve Playwright with the [existing CLI module](PHASE-2.md#browser-commands). Run `node tests/offline.cjs`. For `node tests/offline.cjs --upgrade`, first build the Phase 2 source at `2cc48b3` separately with default settings and copy its exported files into ignored `output/phase2-baseline/`. The top level there must contain starter.json and index.html.
- Both persistent runs passed. The upgrade used the earlier app to submit os.order revision 1, export a backup readable by the new parser and save a timed selection with a hint. A corrupted challenge response left the prior pack working offline. Retrying activated the verified new cache. After closing Chrome and stopping the temporary server, the same profile restarted offline. Both runs retained the selection and hint, exercised new practice, SQL and the challenge, observed 18 distinct worker response URLs and removed the pack while retaining Review. No console errors.

## Transfer and cost

Body sizes are decoded bytes on loopback. Cold navigation counts use fresh browser contexts. Pack counts are manifest files, excluding metadata and worker requests. Build hashes can vary on rebuild.

| Surface | Phase 2 count | Phase 3 count | Phase 2 bytes | Phase 3 bytes |
| --- | ---: | ---: | ---: | ---: |
| Today | 14 | 14 | 748,860 | 785,992 |
| Challenge | 12 | 12 | 636,720 | 670,845 |
| SQL guide | 12 | 12 | 618,197 | 623,876 |
| Offline starter | 27 | 27 | 1,024,135 | 1,061,301 |

Preview pack `ed8e57a88ce8` grew 37,166 bytes, about 3.63%. Challenge scripts grew from 523,711 to 552,157 bytes. Guide scripts stayed at 464,991. The authored modules are separate. Keeping the small library bundled avoids another request and keeps every topic available offline. Reassess subject downloads before exceeding 40 files or 1,300,000 bytes. No new dependency, paid service, account, tracking or public deployment. These measurements cannot predict hosting charges.

## Limits and recovery

- Chrome desktop, emulated phones, synthetic learner data and simulated timing establish functional behaviour. Physical phones, native browser zoom, assistive technology, other engines, storage eviction, independent editorial review and learning outcomes remain unverified. Java examples use reasoning checks. Python uses reference models. The app never runs student code.
- On update failure, keep the old pack, reconnect and retry. An older five-skill app cannot interpret newer skills. Refresh the pack before taking new work offline. Do not reset or overwrite a profile to make an older build load.
- Before rollback, export committed history with a compatible build and finish any active set if possible. Keep IndexedDB and legacy sources. Restore a verified static export that reads every used ID and revision, or revert the affected UI change while keeping the current reader and catalogue. The Phase 2 baseline is suitable for isolated tests only once newer data exists. Updating or removing the pack is separate from resetting progress.
- Next, verify curriculum quality with a human reviewer and rehearse on real phones. [Phase 4](NEXT-PROMPT.md) proposes a configurable mock with deferred feedback to test pacing across the existing public pool.
