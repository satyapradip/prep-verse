# Phase 4 · Mock assessment rehearsal

30 December 2026 IST · Local verification · [Original brief](PHASE-4-BRIEF.md) · [Acceptance](ACCEPTANCE.md) · [Next brief](PHASE-5-BRIEF.md)

## Try it

On Node 24, install from the lockfile with `npm.cmd ci` for a fresh checkout. Leave release variables unset. Run the checks and serve the static export.

~~~powershell
npm.cmd run check
python -m http.server 4382 --bind 127.0.0.1 --directory out
~~~

1. Open [the local mock builder](http://127.0.0.1:4382/#mock) or use **Build a mock** from Sprints or Planner. Try the five-question placement mix or the six-question backend developer preset. Both are unofficial. In Custom, choose SQL and request five questions. The preview offers two unique examples. [Desktop](Mock-builder.png) · [Phone](Mock-custom-phone.png)
2. Choose untimed or a total of 1–180 minutes. Check the actual subjects, pace and repeats. Start, flag a question, skip another and jump back via the map. Native radio controls support arrow keys. **Resume later** keeps the clock running. Reload in the same profile to resume or discard. [Exam](Mock-exam.png) · [Phone](Mock-exam-phone.png)
3. Choose **Submit mock**. Check unanswered and flagged counts, then return to work or confirm. Compare a [manual report](Mock-report.png) and [expired round](Mock-expiry.png). Open each solution to inspect your choice and its reasoning. Print the summary or choose **Practise untimed**. Reopen the most recent report from Today, Sprints or Planner. [Confirmation](Mock-confirm.png) · [Phone report](Mock-report-phone.png)
4. Before disconnecting, open **Offline & backup** in the workspace and update or download the current pack. Wait for **Ready offline** and check there is no earlier-pack warning. Use the same profile, hostname and port.

## Behaviour specified before implementation

Enter from Sprints or Planner. The default is untimed. Choose a whole-round time budget before starting. The clock can be hidden and keeps running when leaving or closing the app. The deadline is exclusive. At expiry, finalise the last committed answers automatically on the next running tick, write or reopening. Ignore late changes. A clock earlier than the last saved event blocks editing until corrected. Forward jumps count as elapsed time. Browser storage and clocks are trusted for personal practice only.

Use native controls, visible keyboard focus, a quiet timer and a labelled question map. No coaching or grading feedback during the attempt. A deliberate skip clears the current answer. On manual submission all blanks count as skipped. At expiry explicitly skipped blanks stay skipped, other blanks count as timed out. Neither creates a graded attempt or review. Confirm early submission, support leaving to resume, and confirm discard without grading before expiry. Preserve exposure for opened items. Final submission makes the entire set available for solution review and marks it seen.

Only one set may be active. A private report remains on this browser until replaced by another mock, a restore or reset. Backups retain submitted attempts and exposures, excluding drafts and reports. Only an unseen reserved review can clear pending work.

## Verification and reproduction

- The baseline at `0b5758e` passed 29 tests. The final `npm.cmd run check` passed 35 of 35, strict TypeScript, static export and validation of 12 HTML files. The preview has zero approved URLs. Node emitted non-fatal warnings about the experimental SQLite fixture and direct TypeScript module detection.
- [Six new unit tests](../tests/mock.test.mts) cover the 24-question pool, unseen preference, scarcity, protected follow-ups, old revisions, malformed plans, empty submissions, XP caps, review timing, clock jumps, idempotence, backups, undo and a v3 profile with an open set. No questions or keys were changed.
- Ten Playwright CLI scripts passed in Chrome 159.0.8154.113 with synthetic profiles and no unexpected console errors. Use the loopback server above and the commands below with a disposable session. Run the [eight prior scripts](PHASE-3.md#qa-record) in that same session. Inspect each script result, including error output when the CLI exits zero. These tests change local progress.

~~~powershell
playwright-cli -s=prep-phase4 open about:blank
playwright-cli -s=prep-phase4 run-code --filename=tests/phase4.js
playwright-cli -s=prep-phase4 run-code --filename=tests/mock-storage.js
~~~

- [The walkthrough](../tests/phase4.js) covered Planner and Sprints, empty and smaller selections, keyboard radio input, timer visibility, flag, skip, clear, return, no early solutions, cancel and confirm, reload, private debrief, print media, next practice, discard, cross-profile JSON transfer and undo. A full 24-question map predicted seven known repeats after the scripted interactions. Submitting it empty added zero attempts. The builder, exam, report and full map fit 320, 390, 768 and 1360 CSS pixels and simulated 200% zoom. The browser requested reduced motion. Primary button white text contrast measured 10.57, 8.36 and 6.60 to one along the shared gradient.
- [The concurrency run](../tests/mock-storage.js) disabled BroadcastChannel, forced a backwards clock, injected a quota failure, retried successfully, took over in another tab and rejected the stale submission. Simultaneous expiry yielded one graded attempt. The report separated one correct answer, one skip and three timeouts. A second expiry during reload remained single after another reload.
- Prior scripts covered the guest challenge and cancelled sharing, SQL without JavaScript, restore and rollback, migration, all eight sections, adaptive recovery, accessibility, the gallery and all five archived studies. Direct checks returned HTTP 200 for the workspace, challenge, SQL guide, gallery, worker and manifest.
- [Persistent Chrome tests](../tests/offline.cjs) passed for a fresh pack, an upgrade from Phase 2 and an upgrade from Phase 3. Each injected a damaged update. The previous pointer survived and retry installed the verified pack. Both upgrades reopened the prior app offline before retrying and parsed an actual earlier JSON export. Chrome then restarted with the temporary server stopped, resumed a timed practice selection and hint, and restarted again offline to recover a timed mock, flag, selection and index. The run submitted the mock, navigated through Practice, SQL and the challenge, observed 19 distinct worker response URLs and removed the pack while retaining Review.
- To reproduce, make separate default builds of `2cc48b3` and `0b5758e`. Copy the contents of their out directories respectively to ignored output/phase2-baseline and output/phase3-baseline. The earlier manifests must be at the roots of those folders. Resolve Playwright via the [existing CLI module](PHASE-2.md#browser-commands). Run `node tests/offline.cjs`, `node tests/offline.cjs --upgrade` and `node tests/offline.cjs --phase3`. Each uses a disposable Chrome profile and a temporary server on a random loopback port.

## Size and cost

Cold Chrome navigation entries and decoded bytes on loopback are shown below. Pack totals are manifest file counts and body bytes. Build hashes vary.

| Surface | Phase 3 count | Phase 4 count | Phase 3 bytes | Phase 4 bytes |
| --- | ---: | ---: | ---: | ---: |
| Workspace | 14 | 15 | 785,992 | 820,274 |
| Challenge | 12 | 12 | 670,845 | 684,922 |
| SQL guide | 12 | 12 | 623,876 | 631,712 |
| Offline starter | 27 | 28 | 1,061,301 | 1,095,639 |

Pack `aba95e448010` added 34,338 bytes or about 3.24%. It remains under 1,300,000 bytes and 40 files. No account, analytics, new dependency, paid API, deployment or recurring service was added. Future hosting costs depend on the selected plan and actual usage.

## Limits and rollback

- One active activity and one most recent report per browser profile. Requires working IndexedDB for mocks. Timer enforcement uses local wall time. Browser suspension defers processing until the next wake or reopen. Failed writes require a retry. Private sessions or storage eviction can erase local history. Back up submitted work in advance.
- The public pool has just two examples per skill. All 24 reserved checks remain protected. A static bundle allows inspection, so these are self-directed simulations. The report describes attempts and wall-clock time. It makes no claim about readiness, speed causes or hiring outcomes. Real phones, native browser zoom, screen readers, other browser engines, independent editorial review and learning outcomes remain unverified.
- For a failed download, reconnect and retry without clearing progress. Once a mock has started, Phase 3 cannot read the v4 profile. Use a compatible Phase 4 build to finish it, print any report and export committed history. Roll back UI changes while retaining the v4 reader, catalogue, scoring rules and pack support. Keep the original profile intact. Rehearse older builds only on isolated profiles. Restore preview warns that undo restores study state without the report.
- [Phase 5](PHASE-5-BRIEF.md) proposes deeper coverage and varied repeat sets. Prioritise independent review and on-device trials before any public launch.
