# Phase 11 · DBMS with SQL

31 December 2026 IST · [Archived brief](PHASE-11-BRIEF.md) · [Coverage, sources and key ledger](DBMS.md) · [Acceptance](ACCEPTANCE.md) · [Next prompt](NEXT-PROMPT.md)

## Try the implementation

1. Open [DBMS sets](http://127.0.0.1:4382/#dbms) in a fresh tab. Select Whole subject for the independent 40-question forms. Select a chapter to keep the current level or a concept for four questions in increasing difficulty. Compare [desktop](DBMS-sets.png) and [phone](DBMS-sets-phone.png). Self-study stays available separately.
2. In Learn with hints, try one question untimed or with 60 or 90 seconds. [Both hints](DBMS-hints.png) survive reload. A helped or late response creates a review even if the answer is correct. Open [DBMS notes](http://127.0.0.1:4382/#dbms-notes), search for Inner join, then [print the selection or start graded practice](DBMS-note.png).
3. Select SQL operations and Advanced for the [grouping example](DBMS-sql.png). All SQL is inert text in the browser. [Full exam](DBMS-exam.png) · [Phone](DBMS-exam-phone.png). Optional clocks allow 90 seconds per item, rounded up to a whole minute for the set. Flag, skip, revisit or resume later with the original deadline. Correct answers earn one mark. Incorrect answers and blanks earn zero. Blanks add no attempts or weaknesses. No hints appear during assessment.
4. Open the [private report](DBMS-report.png). Inspect accuracy by skill and topic, expand the [worked solution](DBMS-solution.png), try a related question and open the [printable revision plan](http://127.0.0.1:4382/#revision). Error categories identify the tested decision. The software cannot infer the learner’s intent. Plans prioritise eligible delayed checks. Forecast days 2–14 cover all 39 skills even when due checks occupy today.
5. Use Offline & backup to install or update before disconnecting. Wait for Ready offline. Keep personal JSON exports private. An export preserves progress but leaves unfinished sets and the most recent detailed report on the original browser. Do not clear site data to recover from a download error.

## Coverage

| Chapter | Beginner | Intermediate | Advanced | Pro | New public | Reserved |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Foundations | 4 | 4 | 4 | 4 | 16 | 3 |
| Relational model | 6 | 6 | 6 | 6 | 24 | 3 |
| SQL operations | 9 | 9 | 9 | 9 | 36 | 3 |
| Database design | 7 | 7 | 7 | 7 | 28 | 3 |
| Transactions | 6 | 6 | 6 | 6 | 24 | 3 |
| Storage and indexes | 8 | 8 | 8 | 8 | 32 | 3 |
| Total | 40 | 40 | 40 | 40 | 160 | 18 |

Six new adaptive skills, one per chapter, complement the existing SQL and atomicity skills. The new material adds 534 wrong-choice explanations. The full bank has 567 active items, 450 public and 117 reserved, with 1,701 distractor explanations across 39 skills and 12 subjects. The 40 DBMS cards have additional examples and traps in a separate layer. All 280 original cards remain unchanged.

## Verified results

- Began at GitHub main `e039350298354d4acfd384d478c084d1903152ac`. The Phase 10 check passed 93 tests before editing. Preserved the original exported app under ignored output/phase10-baseline. The [compatibility tests](../tests/phase11.test.mts) pin the JSON digest of the first 389 active items. Earlier checks also pin all seven books, old revisions, all twelve company recipes and the OOP forms.
- Final `npm.cmd run check` passed 138 tests, zero failures or skips, strict TypeScript, full content validation, Next production build, static metadata and pack checks. All 12 HTML files checked. No approved indexing URLs. Node emitted module-type and experimental SQLite warnings. The separate [Java fixtures](../tests/OopCases.java) passed 16 assertions targeting release 21.
- [DBMS tests](../tests/phase11.test.mts) check all 178 intended answers against independent wording anchors, scopes for 68 DBMS forms with both timer settings, key closures, conflicts, exact-once scoring, backup merge and undo, decompression limits and invalid files. [SQL suite](../tests/sql.test.mts) executes all 30 code examples with disposable SQLite fixtures and checks additional constraint and fan-out counterexamples. A test exposed case-insensitive alias shadowing in a correlated maximum. The corrected query returns both equal leaders and the second team. PostgreSQL-specific answers were checked against documentation.
- All 17 Playwright CLI walkthroughs passed in isolated Chrome 159.0.8154.113 profiles on Windows. [New walkthrough](../tests/phase11.js) verifies empty initial chapter requests, single-file practice, six-file full form, failure and retry on start, resume and report, persisted hints, keyboard start, prompt focus, no coaching in exams, flags and skips, clock reversal, failed transaction, tab conflict, 40 map slots, all levels, topic, chapter, recommendations and a synthetic 40/40 submission. Prior checks include simultaneous expiry, restore, rollback, guide without JavaScript, company mocks, lab and design routes. No unexpected console or HTTP errors in final runs.
- Tested 320, 390, 768, 811, 900, 960, 1024 and 1360 CSS pixels, reduced motion, 200% CSS zoom and print visibility. Sampled sage primary action contrast ratios against white were 10.57, 8.36 and 6.60 to one. Screenshots use disposable test sessions.
- Ten [offline scenarios](../tests/offline.cjs) passed on the final export. Saved a real Phase 10 Advanced OOP form with 40 pinned IDs and revisions, a 3,600,000 ms time allowance, one answer, a flag, a skip and position three. A deliberately damaged DBMS binary failed staging. The prior app reopened offline with the same draft. After retry, stopped the server and reopened the browser twice. Both snapshots matched the entire draft and absolute deadline. Submission and report reload preserved the two total recorded attempts including prior practice and one pending review. Every path tested both subjects offline, saved at slot 40, reloaded, submitted and removed the pack while retaining progress. On two earlier runs navigation raced a challenge discard. The pack removal guard blocked deletion. Tests now wait for the committed session to clear. Final runs each observed 21 distinct worker-served URLs and zero errors.

## Delivery measurements

| Surface | Phase 10 bytes | Phase 11 bytes | Final requests or files |
| --- | ---: | ---: | ---: |
| Workspace | 1,074,577 | 1,087,658 | 15 |
| Subject selector | 1,045,589 | 1,058,670 | 15 |
| Challenge | 803,231 | 810,415 | 12 |
| Guide | 644,588 | 644,588 | 12 |
| Installed starter payload | 1,256,177 | 1,245,167 | 34 |

Route figures are decoded loopback responses. The six DBMS text files total 88,298 bytes, with a largest chapter of 18,638. All 13 subject files total 189,587 bytes raw. Including them uncompressed would require 1,357,556 bytes. Native gzip reduces the stored subject payload to 77,198 bytes. The combined opt-in starter `e85d9cd19ac1` leaves 54,833 bytes and six files under the payload limits. No additional download is required. Figures exclude browser metadata and temporary staging space. The [export test](../tests/export.mjs) verifies actual stored lengths and byte equality after decompression.

A local Node 24.14.1 [lookup probe](../scripts/lookup.mjs) ran five samples of 100,000 ID and revision reads. Before expansion the median was 33.43 ms. One standalone post-expansion pass measured 33.29–37.59 ms, median 35.46 ms. A synthetic 5,000-key map measured 30.37–41.82 ms, median 31.68 ms in that run. Concurrent browser testing produced slower samples. This measures map access only.

## Reproduce

Use Node 24.14.1 with SQLite 3.51.2. Run `npm.cmd run check` then `node scripts/lookup.mjs`. Follow [Phase 10 reproduction](PHASE-10.md#reproduce) including Java fixtures, browser scripts and earlier export baselines. Serve out locally with `python -m http.server 4382 --bind 127.0.0.1 --directory out`. Add `playwright-cli -s=prep11 open about:blank` and `playwright-cli -s=prep11 run-code --filename=tests/phase11.js`. Inspect actual results and console. Include a separate `node tests/offline.cjs --phase10` with the original Phase 10 export in output/phase10-baseline and Playwright available on NODE_PATH. Scripts regenerate screenshots.

## Costs, limitations and recommendations

Added recurring service cost ₹0. No package, account, telemetry, hosting provision, deployment or public indexing. Future hosting and transfer charges depend on the chosen provider and traffic. Modern secure browser APIs including gzip decompression are required for offline downloads. Older packs need an online update. If text is missing or damaged, reconnect and repair the pack, then retry. Index-based deadline grading remains available. Keep versioned assets and fix forward. Prior applications cannot interpret new IDs.

Content is editorial and inspectable. Get an independent database educator to check ambiguity and difficulty. Test with students, screen readers, physical phones, printers and other engines before public release. No outcome or recruitment-frequency claims. Prioritise those checks and remeasure capacity before adding [Operating Systems](NEXT-PROMPT.md).
