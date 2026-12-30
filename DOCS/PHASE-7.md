# Phase 7 · Placement foundations

30 December 2026 IST · [Archived brief](PHASE-7-BRIEF.md) · [Acceptance](ACCEPTANCE.md) · [Next brief](PHASE-8-BRIEF.md)

## Try it locally

With Node 24 in the project root, run the following PowerShell commands. Skip the last command if the local export is already served on port 4382.

~~~powershell
npm.cmd run check
python -m http.server 4382 --bind 127.0.0.1 --directory out
~~~

1. Open [Sprints](http://127.0.0.1:4382/#diagnostic) in a disposable profile. Inspect [the six topics](Diagnostic-entry.png) and repeat count. Pick untimed or nine minutes total. The separate sprint timer applies only to the sprint exercises below. Each correct answer receives one mark. No deductions for incorrect responses or blanks.
2. Answer some questions, flag one and skip another. Reload and resume. Confirm submission to see [results by area and skill](Diagnostic-report.png). Untouched questions at expiry count as timeouts. Deliberate skips remain skips. Neither creates a weakness. An attempted incorrect answer schedules Review. Only the latest mock report is retained locally.
3. Open [your revision plan](http://127.0.0.1:4382/#revision) via the report, Sprints or Planner. Check [the dates and next actions](Diagnostic-revision.png) and [print layout](Diagnostic-print.png). A user without history starts with the daily mix. The plan pulls in pending work, unanswered diagnostic topics and an unsampled skill. Public practice cannot remove a pending review. Only a fresh independent check after 24 hours can do that.
4. Try [Practice](http://127.0.0.1:4382/#practice), Notes and Recall. Search for weighted, efficiency, para jumbles, grammar, seating or data sufficiency. In [Companies](http://127.0.0.1:4382/#companies) try the new TCS Applied practice or iON Skills mix. [Source review](COMPANY-PREP.md) explains the labels and iON access limitation.
5. Inspect [phone entry](Diagnostic-phone.png), [phone report](Diagnostic-report-phone.png) and [phone revision](Diagnostic-revision-phone.png). Screenshots use synthetic progress.

## Curriculum and limits

[The key ledger](CONTENT.md) covers 48 original items in averages, time and work, passage structure, sentence clarity, ordering constraints and data sufficiency. Each skill has five public items and three reserved transfers. Totals across 12 subjects are 20 skills, 160 graded prompts, 100 public items, 60 reserved checks and 480 misconception explanations. The previous 112-item digest, historical revisions and fixed guest challenge remain covered. The five company guides retain the previous six drills and ten spoken or practical tasks. Two new practice mixes use separate IDs.

[The diagnostic](../lib/diagnostic.ts) samples two distinct skills in each of three areas. Numerical draws from four skills, verbal and reasoning from three each. The sample covers six of ten possible skills. Repeat disclosure matters when exposures are uneven. A short round cannot predict hiring or establish mastery. Correct public answers preserve existing review obligations. Self-assessment remains separate. One profile stores up to 500 graded attempts plus pending reviews and seen IDs. The plan is reconstructed and contains private information if printed.

## QA evidence

- Phase 6 baseline at `d200a3e` passed 59 tests. Captured its actual export before changes in ignored output/phase6-baseline. Final `npm.cmd run check` passed 68 tests, strict TypeScript, production build and export validation for 12 HTML files with zero approved indexing URLs. No deployment or release settings. Node emitted a module-type warning on direct TypeScript runs.
- [New unit tests](../tests/phase7.test.mts) verify numerical calculations, verbal answer fixtures, enumerated permutations, sufficiency witnesses and aggregate content digests. They cover repeated diagnostic draws through exhaustion, altered configuration and clocks, expiry, help, late answers, a fresh check boundary, JSON transfer and undo. [The expanded mixed test](../tests/phase5.test.mts) consumed 96 unique public questions in four full rounds. The fifth round used four remaining unseen items before twenty repeats.
- Thirteen Playwright CLI scripts passed in headless Chrome 159.0.8154.113. The [diagnostic walkthrough](../tests/phase7.js) started a timed round by keyboard, saved an answer and flag, skipped a question, reloaded, retained the deadline and submitted four answers. Two misses generated two pending skills. Opening and printing the plan preserved state. A simulated 24-hour advance allowed fresh Review. An empty untimed diagnostic added no attempts. Verified all six search terms and new company mixes. Simulated a failed write, retried, resumed in a second tab and advanced its clock to expiry. One saved response was graded at the original deadline and five blanks timed out. Reload added no duplicate.
- Checked 320, 390, 768, 811, 900, 960, 1024 and 1360 CSS pixels on diagnostic surfaces. Verified simulated 200% CSS zoom, reduced motion preference, print media, keyboard use, focus, console and local requests. The print action used a stub for the native dialog. White-on-sage contrast at three gradient points measured 10.57, 8.36 and 6.60 to one. The earlier workflows checked challenge privacy, offline recovery, SQL without JavaScript, storage conflicts, malformed records and archived designs.
- [Cold starts](../tests/offline.cjs) passed for a fresh installation and upgrades from Phases 2 through 6. A damaged update preserved the installed cache and successful retry replaced it. The real Phase 6 export pinned a timed five-minute Foundation drill. Saved a choice, flag and index, then compared the full mock after an interrupted update and stopped-server profile restarts. Submitted offline and navigated to company history, the new diagnostic, plan, Practice, guide and challenge. Each run observed 20 distinct cached response URLs. Removing the pack retained Review.
- During development a preview server holding the output directory blocked one build. Serving the directory from the project root resolved it. Also corrected an optional test fixture type and a formatter-inserted leading semicolon in the Playwright script. Relevant reruns passed.

### Reproduction

Use disposable Chrome sessions. Run `playwright-cli -s=prep-phase7 open about:blank` then `playwright-cli -s=prep-phase7 run-code --filename=tests/phase7.js` and the [twelve earlier scripts](PHASE-6.md#reproduction). Inspect the CLI result as well as exit status. These scripts change local profiles and write screenshots. For offline runs use [the existing Playwright module](PHASE-2.md#browser-commands) and the four earlier baseline folders specified in Phase 6. Build a separate checkout of `d200a3e` with release settings unset. Copy its out contents into output/phase6-baseline so starter.json is directly under that folder. Run `node tests/offline.cjs` once without a flag and once each with `--upgrade`, `--phase3`, `--phase4`, `--phase5` and `--phase6`.

## Performance and costs

Cold loopback navigation decoded bytes and manifest body bytes. Request and file counts were unchanged.

| Surface | Requests or files | Phase 6 bytes | Phase 7 bytes |
| --- | ---: | ---: | ---: |
| Workspace | 15 | 891,801 | 930,692 |
| Challenge | 12 | 730,127 | 761,178 |
| SQL guide | 12 | 637,115 | 639,689 |
| Starter | 28 | 1,167,166 | 1,206,057 |

Pack `d6c4d961fa5c` grew by 38,891 bytes (3.33%). It has 93,943 bytes and 12 files left under the caps. No new dependency, account, remote service or infrastructure charge. Future hosting and transfer depend on use and provider terms.

## Recovery and recommendation

Retry an interrupted update online through Offline & backup. Keep the original browser profile for unfinished rounds. Timers continue while away. Format 1 JSON transfers committed progress without draft or report. Undo retains exposure. For rollback, ship a compatible build retaining catalogue 7, all recipes, diagnostic validation, historical IDs and profile v3/v4 support. Do not open new records with an unmodified earlier build or reset the database. Verify on copies with upgrade and recovery tests.

Independent subject review, physical phones, screen readers, native zoom, real printing, other browser engines and learning outcomes remain unverified. The bundled implementation has not been load-tested with thousands of items. Before expanding the library, measure bundle headroom and adjust the weekly rotation once it exceeds 21 slots. [Phase 8](PHASE-8-BRIEF.md) proposes structured DSA tracing and private coding rehearsal.
