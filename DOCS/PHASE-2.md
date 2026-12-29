# Phase 2 · Saved progress and offline practice

29 December 2026 · Local verification only · [Brief](PHASE-2-BRIEF.md) · [Acceptance](ACCEPTANCE.md) · [Architecture](ARCHITECTURE.md) · [Phase 3](NEXT-PROMPT.md)

## Try it locally

Run `npm.cmd run check` with Node 24 at the project root. Serve the generated files with `python -m http.server 4382 --bind 127.0.0.1 --directory out`. Keep this origin separate from the development server. Open [Prepverse](http://127.0.0.1:4382/).

1. Choose 60 seconds per question and start practice. Use a hint, select an answer and wait for the saved state. Choose **Resume later**, or close and reopen the tab. Choose **Resume set**. The original deadline continues. A late response can still be checked. A submitted response stays locked after reload.
2. Open the same origin in another tab. Refresh progress if prompted, then resume the saved set. A stale tab cannot overwrite the new owner's answers. **Exit set** ends the set. A saved set can also be discarded after confirmation. Submitted history and opened checks remain.
3. Open **Offline & backup** at the bottom of the workspace. Choose **Download pack** and wait for **Ready offline**. Reopen the same address in the same browser profile while disconnected. The five skills, [challenge](http://127.0.0.1:4382/challenge/placement-01/) and [guide](http://127.0.0.1:4382/sql/count-after-left-join/) work offline. **Check for updates** retrieves the latest manifest. **Update pack** downloads and verifies a fresh copy. **Remove pack** keeps study data.
4. Choose **Export JSON**. Store the readable file privately. In a second clean browser, choose **Import JSON**, review the target and totals and confirm or cancel. Matching attempts count once. A conflicting record is rejected. **Undo restore** is available until the next set, target change, restore or reset. An undo keeps previously opened questions marked as seen. Unfinished questions stay on their original browser. No credentials, rollback copies or cached assets travel in the file.

[Saved set on desktop](Resume-set.png) · [Offline starter](Offline-ready.png) · [Mobile restore preview](Restore-phone.png) · [Workspace on mobile](Workspace-390.png)

## Test evidence

The Phase 1 baseline passed before editing. On Windows, the final `npm.cmd run check` passed 20 Node tests with zero failures, strict TypeScript, static export and HTML and offline manifest assertions. Node emitted test-time module detection and experimental SQLite warnings. No new npm dependency was installed.

| Check | Observed result |
| --- | --- |
| Preview and release fixture | 12 HTML files checked. The isolated production fixture approved two routes. The final local build has zero approved URLs and an empty sitemap. |
| Atomic changes | Only one simultaneous start committed. A takeover and reset rejected stale state. A write failed safely even when BroadcastChannel was disabled. |
| Migration and failures | Preserved source bytes, repeated startup, simulated quota failure during migration, retry, invalid revisions, malformed records, newer profile and newer database, denied storage and interrupted saves. |
| Checkpoints | Timed, untimed, assisted, delayed and challenge paths. Verified a submitted answer stayed locked after reload, original deadline survived takeover and a backwards clock blocked continuation. Review exposure survived discard and rollback. |
| Private backups | Downloaded a real browser file and imported it into another isolated profile. Invalid file, cancellation, failed write, confirmation, repeated import, undo, history cap and conflict tests passed. |
| Cold restart | Closed Chrome, stopped the temporary HTTP server and launched a new browser process offline against the same disposable persistent profile. Resumed a timed question with the selected answer and hint, graded it and navigated between workspace, guide and challenge. 18 distinct responses came from the service worker. |
| Pack integrity | Preview build `1f4650f66edf` had 27 static files totalling 1,024,135 body bytes. A corrupt challenge response during update left the prior pointer intact. Retry installed a new verified cache. Removal left the review queue usable. No console errors in the cold restart check. |

The byte count excludes the manifest, service worker, browser metadata and temporary staging space. An update can briefly need two complete packs. Version and size may change each build. The preview uses static files on loopback. No hosting or external sending took place.

The workspace and access scripts passed, including keyboard navigation through Resume later, reduced motion, print, quota failure and reset. Gallery navigation and all five archived studies returned empty error lists. One challenge regression run encountered a refused loopback connection while loading a JS chunk. An isolated rerun on the same build completed with three distinct matching prompts in separate profiles, no external requests or console errors, native share cancellation simulated and the no-JS guide readable. Direct route checks also returned HTTP 200. The cold profiles recorded 12 resource entries each, with 636,720 decoded bytes for the challenge and 618,197 for the guide.

## Browser commands

Use Playwright CLI with Chrome in a disposable test session. The tests replace study data. Keep the ordinary export server running at the loopback address above. Inspect the script result even when the CLI returns exit code zero.

~~~powershell
playwright-cli -s=prep-phase2 open about:blank
playwright-cli -s=prep-phase2 run-code --filename=tests/phase2.js
playwright-cli -s=prep-phase2 run-code --filename=tests/storage.js
playwright-cli -s=prep-phase2 run-code --filename=tests/phase1.js
playwright-cli -s=prep-phase2 run-code --filename=tests/workspace.js
playwright-cli -s=prep-phase2 run-code --filename=tests/access.js
playwright-cli -s=prep-phase2 run-code --filename=output/playwright/gallery.js
playwright-cli -s=prep-phase2 run-code --filename=output/playwright/designs.js
~~~

For [the cold test](../tests/offline.cjs), use the Playwright module from the existing CLI installation. If Node cannot resolve it, set `NODE_PATH` to the CLI's parent node_modules directory in a disposable shell. Run `node tests/offline.cjs`. It uses its own random loopback port, a temporary profile and synthetic progress. No student profile is used. The temporary browser directory can remain in the OS temporary folder.

To rehearse release metadata, follow the isolated environment fixture in [Phase 1](PHASE-1.md). Rebuild with normal settings before local use. Never publish a fixture build.

## Limits and recovery

- Chrome 159.0.8154.113 passed on simulated desktop and mobile viewports. Real phones, iOS Safari, Firefox, screen readers, storage eviction and an actual blocked browser upgrade remain unverified. This is local QA evidence, independent of learning outcomes or editorial approval.
- The optional offline pack requires secure browser APIs on localhost or HTTPS. Development builds cannot install it. Install before disconnecting. Browser data is origin-specific and can be evicted. Private windows can erase data when closed. Use backups. Only one active set is supported per profile. Device clocks are trusted between checkpoints.
- If a write fails, retry after resolving space or permissions. Refresh progress after a conflict. A temporary session loses unsaved changes on reload. For an unknown record version, use a compatible reader. Do not delete the user's database or overwrite legacy keys to force a migration.
- On a release regression, preserve IndexedDB and legacy copies. Restore a previously verified compatible static build. Remove or update the starter separately when online. Phase 1 code cannot read v3 progress. Never let an older build write through stale snapshots.
- No paid API, cloud account, deployment or recurring service was added. The owner's sage-green palette request is the first task in Phase 3. The existing student colours were preserved during the continuity work.
