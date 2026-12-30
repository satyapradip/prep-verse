# Phase 12 · Operating Systems

31 December 2026 IST · [Archived brief](PHASE-12-BRIEF.md) · [Full coverage, sources and answer ledger](OS.md) · [Acceptance](ACCEPTANCE.md) · [Next prompt](NEXT-PROMPT.md)

## Try it locally

1. Open [OS assessments](http://127.0.0.1:4382/#os) in a new tab. Choose a complete subject form, a chapter at one level, or four questions on a single concept. [Desktop](OS-sets.png) · [Phone](OS-sets-phone.png).
2. In Learn with hints, use one public question untimed or with 60 or 90 seconds. [Both hints](OS-hints.png) persist through a reload. In [OS notes](http://127.0.0.1:4382/#os-notes), search Round robin. Print the [matching example and trap](OS-note.png) or follow its graded link.
3. Try CPU scheduling, Advanced, question 5. Draw the [queue at each boundary](OS-scheduling.png) before answering. In assessments, use [the question map](OS-exam.png) to skip, flag and revisit. [Phone view](OS-exam-phone.png). Optional timed sets allow 90 seconds per question rounded up to a whole minute for the set. The 60-minute deadline continues during interruptions. No coaching appears during assessment.
4. After submission inspect [the report](OS-report.png) and [worked feedback](OS-solution.png). Correct answers score one. Blanks score zero and supply no weakness evidence. Error labels describe the tested decision. Try an alternate on a missed concept and open the [revision plan](http://127.0.0.1:4382/#revision). A fresh, independent success after 24 hours can clear a pending review. Today gives due checks priority. The following 15 days cover all skills, including [days 15 and 16](OS-planner.png).
5. Use Offline & backup to install or update before disconnecting. Wait for Ready offline. Keep private exports safe. A JSON progress backup leaves the current draft and latest detailed report on the original browser. Retry failed downloads without clearing site data.

## New coverage

| Chapter | Beginner | Intermediate | Advanced | Pro | Public | Adaptive skill |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| System basics | 3 | 3 | 3 | 3 | 12 | execution |
| Processes and threads | 6 | 6 | 6 | 6 | 24 | execution |
| CPU scheduling | 7 | 7 | 7 | 7 | 28 | scheduling |
| Synchronisation | 6 | 6 | 6 | 6 | 24 | sync |
| Deadlocks | 5 | 5 | 5 | 5 | 20 | deadlocks |
| Memory | 8 | 8 | 8 | 8 | 32 | memory |
| Files and storage | 5 | 5 | 5 | 5 | 20 | files |
| Total | 40 | 40 | 40 | 40 | 160 | Six new skills |

Each new skill also has three original reserved checks. The 178 new questions add 534 individual wrong-choice explanations. All 40 OS concepts gain note supplements. There are 72 OS form definitions, 64 OOP and 68 DBMS. The full bank contains 745 active graded items, 610 public and 135 reserved, with 2,235 distractor explanations across 45 skills in 12 subjects. The existing eight Deadlock conditions questions remain available separately. All 280 study cards and 12 company recipes are preserved.

## Verified results

- Baseline main `cd17b03ef36e873c1f711cc9dbd7b0fb213d4e39` passed 138 tests. Saved the untouched Phase 11 export in ignored output/phase11-baseline. Its starter.json SHA-256 is `02c125c674c007c974a85cbcf8938739bbef2f632126978ecd50eab772b05fe9`. [Compatibility assertions](../tests/phase12.test.mts) pin the serialized 567 earlier active items. Prior suites cover original cards, recipes and revisions.
- Final `npm.cmd run check` passed 157 tests with zero skipped or failed, strict TypeScript, content validation, production build and export checks. 12 static HTML files checked, zero approved indexing URLs. Node warned about module type and experimental SQLite. [SQLite fixtures](../tests/sql.test.mts) ran in the suite. The separate [Java cases](../tests/OopCases.java) passed 16 assertions with JDK 25 targeting release 21.
- [Answer checks](../tests/phase12.test.mts) cover all 178 expected answers and 72 form definitions in both timer modes, invalid plans, timing, reserve injection, reporting, revision, backups, merge, undo and exhausted reviews. [Calculations](../tests/os-traces.test.mts) reproduce keys and model idle gaps, ties, interleavings, permit bounds, Banker safety, memory references, optimal victim choice, disk travel and allocation. The numeric coverage check caught a missing assertion for the cylinder-zero return in C-SCAN. Added the keyed check. [Rotation tests](../tests/phase8.test.mts) cover every track and starting offset, with a [full due day](../tests/phase9.test.mts) checked separately.
- All 18 Playwright CLI walkthroughs passed on the final export in Windows Chrome 159.0.8154.113. [OS walkthrough](../tests/phase12.js) exercised all levels, topic and chapter, hint recovery, one-file learning, six-file whole form, corrupted start, resume and report recovery, keyboard, focus, flags, skips, backwards clock, failed writes, tab conflict, personalised next practice, print selection and synthetic 3/40 and 40/40 submissions. Existing scripts cover migration, invalid imports, rollback, simultaneous expiry, company rounds, diagnostic, labs, challenges, guide without JavaScript and design previews.
- The first parallel run hit a refused loopback request and a storage timeout. Both passed in a separate run. The Phase 5 test still expected 75 eligible placement questions. Verified 5 SQL + 20 Aptitude + 40 DSA + 165 OS + 5 Networks and updated the assertion to 235 with 230 unseen after five SQL exposures. The test passed. The scheduling screenshot now waits for the saved fifth question. No unexpected errors in the successful runs.
- Checked widths 320, 390, 768, 811, 900, 960, 1024 and 1360 CSS pixels, 200% CSS zoom, reduced motion and print media. Sampled primary contrast against white was 10.57, 8.36 and 6.60 to one. Screenshots use disposable sessions.
- All 11 [offline scenarios](../tests/offline.cjs) passed. The actual Phase 11 app saved a timed Advanced DBMS form with 40 pinned questions, 3,600,000 ms allowance, first answer and flag, second slot skipped and position three. Corrupting the OS scheduling binary rejected the update. The earlier app reopened offline with its original draft. After retry and server shutdown, two browser restarts preserved the exact draft, plan and absolute deadline. One submission and report reload retained two total attempts including prior practice and one pending review. Each run exercised all three assessed subjects offline, saved at slot 40, resumed, submitted and removed the starter while preserving progress. Each observed 21 distinct worker-served URLs and zero errors.

## Delivery measurements

| Surface | Phase 11 bytes | Phase 12 bytes | Final requests or files |
| --- | ---: | ---: | ---: |
| Workspace | 1,087,658 | 1,100,258 | 15 |
| Subject selector | 1,058,670 | 1,071,270 | 15 |
| Challenge | 810,415 | 816,458 | 12 |
| Guide | 644,588 | 644,611 | 12 |
| Installed starter | 1,245,167 | 1,293,027 | 40 |

Route figures are decoded loopback responses. No question text files loaded on selector startup. OS adds six text files totalling 85,413 bytes, largest 19,702, and 35,260 compressed bytes. All 19 subject files total 275,000 bytes raw and 112,458 compressed. The uncompressed starter would require 1,455,569 bytes. Verified starter `036f9b3892d9` fits the original cap with 6,973 bytes and zero entries remaining. Keep the single optional download for this milestone. Browser metadata and temporary staging space are extra. [Export checks](../tests/export.mjs) verify sizes and decompressed content.

The Node 24.14.1 [lookup probe](../scripts/lookup.mjs) measured five samples of 100,000 ID and revision reads. Baseline median 47.57 ms. Final run 48.95–71.73 ms, median 54.98 ms. Synthetic 5,000-key map 50.96–63.05 ms, median 54.44 ms. These local samples measure map access only.

## Reproduce

Run `npm.cmd run check` and `node scripts/lookup.mjs`. Follow the [previous reproduction instructions](PHASE-11.md#reproduce), including Java, prior browser scripts and earlier offline baselines. Serve the export with `python -m http.server 4382 --bind 127.0.0.1 --directory out`. With Playwright CLI available, run `playwright-cli -s=prep12 open about:blank` then `playwright-cli -s=prep12 run-code --filename=tests/phase12.js`. Inspect the actual result and console. Run scripts sequentially to reduce loopback contention. They regenerate screenshots. Include `node tests/offline.cjs --phase11` with the genuine Phase 11 output and Playwright on NODE_PATH.

## Costs and open gates

Added recurring service cost ₹0. No new dependency, account, hosted service, telemetry, learner execution, indexing or deployment. Future hosting and traffic charges depend on provider and usage. Offline downloads require modern secure browser APIs including native gzip decompression. Older packs need an online update. Reconnect to repair missing content. Older versions cannot read later IDs.

Obtain independent educator review for ambiguity and difficulty, observe learners and test physical devices, screen readers, print and other browser engines before release. There is no measured hiring or learning outcome. Prioritise [safe subject downloads](NEXT-PROMPT.md) before expanding beyond the file cap.
