# Phase 10 · OOP assessment library

31 December 2026 IST · [Brief](PHASE-10-BRIEF.md) · [40-concept matrix](OOP.md) · [Acceptance](ACCEPTANCE.md) · [Next prompt](NEXT-PROMPT.md)

## Try the local export

1. Open [Subject sets](http://127.0.0.1:4382/#sets) in a fresh tab. Choose Graded assessment, keep Whole subject, or narrow Chapter and Topic. [Desktop](OOP-sets.png) · [Phone](OOP-sets-phone.png). The four levels contain different public questions. Selecting one concept gives one item at each level. Self-study still offers the original four private exercises.
2. In Learn with hints, choose a topic and level and try untimed, 60 or 90 seconds. Reveal both [hints](OOP-hints.png). A late or assisted answer enters Review even if correct. [Search Notes](http://127.0.0.1:4382/#notes) for Diamond. Read the [example](OOP-note.png), print or try a graded question.
3. Try a full [assessment](OOP-exam.png) with the optional 60-minute clock. Shorter forms allow 90 seconds per question rounded up to the nearest minute for the total. Use the [phone map](OOP-exam-phone.png), flag, skip and revisit. Resume later keeps the deadline. Only committed answers before expiry count. A correct answer earns one mark. All other outcomes earn zero. Skips and untouched timeouts never create an attempt.
4. Open the [private report](OOP-report.png). Expand the topic table and [solution](OOP-solution.png). Classification identifies the rule tested, without inferring why a person was wrong. A next exercise targets the most missed skill and the selected concept. The [revision plan](http://127.0.0.1:4382/#revision) prioritises eligible reviews and includes gaps. A public retry cannot clear a pending review.
5. Use Offline & backup on a secure origin before travelling. Verify Ready offline and update older packs. Export JSON before changing devices. Backup format 1 includes committed progress. The latest report and unfinished draft remain on this browser.

## Coverage

| Chapter | Beginner | Intermediate | Advanced | Pro | New public | Reserved |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Foundations | 7 | 7 | 7 | 7 | 28 | 3 |
| Encapsulation and abstraction | 7 | 7 | 7 | 7 | 28 | 3 |
| Inheritance | 7 | 7 | 7 | 7 | 28 | 3 |
| Polymorphism and modifiers | 6 | 6 | 6 | 6 | 24 | 3 |
| Relationships and design | 13 | 13 | 13 | 13 | 52 | 9 |
| Total | 40 | 40 | 40 | 40 | 160 | 21 |

The new questions and earlier eight overriding items bring graded OOP to 189. The application now has 389 active items, 290 public, 99 reserved and 1,167 individual distractor explanations. Public graded sets, private drills and interview rehearsal remain separate. The [ledger](OOP.md) records assumptions, primary references, objectives, keyed positions and technical checks.

## Verification record

- Before editing, Phase 9 commit `05cb24329652b70865345c1628b3571db62e2123` passed 84 automated checks. Saved the real export as output/phase9-baseline. Its 22-file catalogue 9 pack measured 1,241,192 bytes.
- Final `npm.cmd run check` passed 93 tests with zero failures or skips, strict TypeScript, the production build, question-file validation and static export checks. 12 HTML files verified. Zero indexing URLs approved. Node emitted module-type and experimental SQLite warnings.
- [New checks](../tests/phase10.test.mts) cover all 181 expected answer values or distinguishing phrases, worked trace and contract cases, all 64 form definitions with both timing options, altered plans, hints, late responses, scoring, JSON, restore and delayed recovery for all seven skills. The tests pin the earlier 208 items, 12 recipes and seven original books. Also ran the [Java fixture](../tests/OopCases.java) using a local JDK 25 compiler targeting release 21 with assertions enabled. All 16 assertions passed. No learner code ran.
- Sixteen Playwright CLI scripts passed on Windows with Chrome 159.0.8154.113 in disposable profiles. [Phase 10](../tests/phase10.js) verified empty startup fetches for question files, a failed file check without history mutation, both hints across reload, one-file learning, a seven-file full form, flag and skip, backwards clock, interrupted submission, takeover, deadline retention, a missing solution and retry, a mixed result, an unseen recommendation, revision plan, chapter and topic scope, all four forms, a complete 40/40 synthetic grade and a late practice answer. No unexpected console or HTTP errors were observed. [Concurrency](../tests/mock-storage.js) also verified simultaneous expiry.
- Narrow and wide checks covered 320, 390, 768, 811, 900, 960, 1024 and 1360 CSS pixels. Checked accessible names, keyboard activation and prompt focus, reduced motion, print visibility and 200% CSS zoom. The existing sage action gradient measured 10.57, 8.36 and 6.60 to one against white. Screenshots show synthetic sessions.
- All nine [offline scenarios](../tests/offline.cjs) passed, with 21 distinct worker response URLs per run plus direct pack reads. A real Phase 9 Amazon Event streams mock with a 540,000 ms deadline had one saved answer, a flag and position two. A corrupted SOLID file failed installation, retaining the prior pack. After retry and server shutdown the complete mock matched on both cold starts. The submitted profile survived another reload with two total attempts and one pending review. Also exercised the offline 40-item form, reload on slot 40, submission, older routes and removal. No errors in final runs.
- Testing caught ambiguity in a package-access prompt, repeated numeric option sets, an incorrect topic heading and a browser selector missing an arrow. A failed stopped-server test exposed a worker transition where pages loaded but new question files could not be fetched. The loader now verifies the installed body directly from the committed cache before using the network. Failed text verification leaves the profile intact.

## Measurements

| Surface | Requests or files | Phase 9 bytes | Phase 10 bytes |
| --- | ---: | ---: | ---: |
| Workspace | 15 | 1,048,287 | 1,074,577 |
| Challenge | 12 | 789,678 | 803,231 |
| Guide | 12 | 643,444 | 644,588 |
| Starter | 28 | 1,241,192 | 1,256,177 |

Loopback route responses use decoded bytes. The dedicated #sets walkthrough observed 15 responses and 1,045,589 bytes before opening a question. Browser caching and navigation affect totals. The seven new files add 101,289 bytes when all are needed. Instead of downloading an unrelated 112,594-byte nomodule fallback on offline installation, the pack retains every modern route dependency. Legacy fallback remains in the online HTML. Pack `84976db3eb56` has 43,823 bytes and 12 files of headroom. A separate OOP installation was unnecessary.

Using Node 24.14.1 on this Windows workstation, five passes of 100,000 cyclic ID and revision lookups took 23.88–27.81 ms before expansion, median 26.21 ms. A final [probe](../scripts/lookup.mjs) measured 31.81–42.93 ms for 389 items, median 36.91 ms. A synthetic 5,000-entry revision map took 31.23–36.62 ms, median 32.05 ms. It measures indexing only. Full-browser performance with thousands of published questions remains unmeasured.

## Reproduce

Run `npm.cmd run check` and `node scripts/lookup.mjs` at the project root. Follow [Java verification](OOP.md#reproduction-and-corrections). Serve out on loopback, for example `python -m http.server 4382 --bind 127.0.0.1 --directory out`. Use a disposable CLI session with `playwright-cli -s=prep10 open about:blank` then `playwright-cli -s=prep10 run-code --filename=tests/phase10.js`. Inspect the actual result for errors. Repeat for phase9, phase8, phase7, phase6, phase5, phase4, phase3, phase2, phase1, workspace, access, storage and mock-storage in tests and gallery and designs under output/playwright. Regression scripts can regenerate historical screenshots.

Keep the baseline exports specified in [Phase 9](PHASE-9.md#reproduce) and copy the unmodified Phase 9 out folder to output/phase9-baseline with starter.json at its root. Use [Playwright’s module path](PHASE-2.md#browser-commands) for `node tests/offline.cjs`. Run once without flags then separately with --upgrade and each --phase3 through --phase9 flag.

## Costs, limitations and recovery

Added recurring cost ₹0. No hosting provisioned, deployment, account, tracking, external grading, paid tool or new package. Actual future hosting and bandwidth cost depends on provider terms and traffic. No independent editorial approval, psychometric calibration, frequency claims, student outcome data, compiled C++ test, real assistive-technology, physical printer, native zoom, mobile hardware or cross-browser certification. Public source files are inspectable. These forms are for learning.

Retry a failed installation online in Offline & backup. Keep the browser profile. An absent or wrong body blocks a new start or resume without rewriting history. A pinned expired exam grades from its original index and offers solution retry. Removal retains progress. Do not roll users back to an older app unable to read new IDs. Restore a compatible build preserving versioned files, keys, roles, profile v3/v4 and the committed cache. Test on a copy before switching. Prioritise educator review and safe content partitioning before [the next expansion](NEXT-PROMPT.md).
