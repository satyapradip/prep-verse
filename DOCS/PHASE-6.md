# Phase 6 · Company preparation

30 December 2026 IST · [Brief](PHASE-6-BRIEF.md) · [Source ledger](COMPANY-PREP.md) · [Acceptance](ACCEPTANCE.md) · [Next brief](PHASE-7-BRIEF.md)

## Try the local build

Run from the project root on Node 24. Skip the server command if the export is already served on port 4382.

~~~powershell
npm.cmd run check
python -m http.server 4382 --bind 127.0.0.1 --directory out
~~~

1. Open [Companies](http://127.0.0.1:4382/#companies). Search TCS NQT to compare [the two paths](Company-filter-phone.png). Open [All India NQT](Company-tcs.png). Inspect the drive year, graduation batches, coverage gaps and source.
2. Choose a timed or untimed Foundation drill. Submit and return to Companies. A wrong answer makes that skill eligible for a public follow-up. Only an independent unused delayed check in Review can clear the pending item.
3. In HackWithInfy, select [History](Company-history.png). Switch to ten years. Compare the 2020 and 2021 formats and inspect the official sample links. Notice the 2023 gap. The year selector never changes original practice into a historical question.
4. In Amazon, open [Rehearse](Company-rehearse-phone.png). Explain a decision aloud and check the rubric. Leaving the view forgets all ticks. Compare the PostHog debugging task. No uploads, code execution, recording or automatic behavioural grades.

## Coverage

[The directory](Company-hub.png) includes six original graded drills and two open rehearsals per path. All mock times below are Prepverse options. Untimed is the default. A correct answer earns one point. Incorrect and blank answers earn zero. Unanswered items create no weakness evidence. Existing XP and 24-hour Review rules apply to submitted answers. Scored items draw from a shared history-aware bank. These brief drills do not reproduce complete recruitment processes.

| Path | Drill | Spoken or practical tasks |
| --- | --- | --- |
| TCS All India NQT | Foundation, 3 questions in 5 min. Advanced warm-up, 3 in 7 min. | Percentage reversal and a duplicate-aware lower bound |
| TCS iON NQT Cognitive | 3 in 5 min | Evidence-preserving summary and a conditional counterexample |
| Infosys HackWithInfy | Algorithm trace, 2 in 6 min | Pairing algorithm and concurrent donation claims |
| Amazon SDE | Coding foundations, 3 in 8 min | Time range counting and behavioural decision |
| PostHog Engineering | Debugging basics, 3 in 6 min | Join fanout and dashboard freshness |

[Curriculum](CONTENT.md) now covers 14 skills across 12 subjects. Reading and conditional reasoning add five public questions and three reserved checks each. The totals are 70 public, 42 reserved, 112 active and 336 misconception explanations. The exact 96 previous items retain a digest check, alongside older fixtures and revisions.

[Research](COMPANY-PREP.md) records 20 evidence entries across 17 unique publisher URLs. Five entries point to official sample material, including three dated Infosys PDFs and two provider pages linking to samples. Zero full previous exam papers were verified. The iON entry used indexed publisher text because the direct research fetch was unavailable. External destinations, availability and access conditions can change. External links require a deliberate click and an internet connection.

## Verification

- Captured the Phase 5 production export from `f20757e` before edits after its 51-test baseline passed. The Phase 6 `npm.cmd run check` passed 59 tests, strict type checking, static build and export validation. Repeated unit, type and export checks after test cleanup. Twelve HTML files, zero approved indexing URLs and empty sitemap. Node emitted a module-type warning for direct TypeScript execution.
- [New tests](../tests/phase6.test.mts) exercise invalid sources, undated entries, five and ten years, filtered search, pages of 12 for a synthetic 500-row list, all six drills over seven draws, tampered records, expiry, backup, undo, truth tables and verbal reasoning. Seven draws gave five fresh rounds then labelled repeats for each recipe in isolation. Prior coverage includes clock rollback, quota failure, stale tabs and simultaneous expiry.
- Twelve Playwright CLI scripts passed in Chrome 159.0.8154.113 on loopback. A trailing semicolon in the new CLI script caused a parsing error after formatting. Removing it and rerunning passed. A concurrent run of the Phase 3 walkthrough encountered a refused loopback connection. Its isolated rerun passed with an empty error list. All six direct HTTP checks returned 200 for the workspace, challenge, SQL guide, gallery, worker and starter manifest.
- [Company walkthrough](../tests/phase6.js) covered both TCS options, keyword and category filters, empty results, history, links, print media, keyboard and focus, private rubric reset and unchanged IndexedDB state. Recovered a timed Foundation mock on question two with a saved answer, flag and original five-minute deadline. One incorrect response with two blanks produced one attempt and a reading recommendation. The suggested untimed question was a different public example.
- Tested company layouts at 320, 390, 768, 811, 900, 960, 1024 and 1360 CSS pixels, reduced motion preference and simulated 200% CSS zoom. Shared sage gradient contrast with white measured 10.57, 8.36 and 6.60 to one. Tests used disposable synthetic profiles. They do not establish learning outcomes.
- [Offline tests](../tests/offline.cjs) passed for a fresh install plus upgrades from Phases 2, 3, 4 and 5. Injected corrupt downloads left the old pack usable. The Phase 5 run exported and parsed old JSON, saved a timed mock answer and flag and paused on question two. Compared the entire draft before and after the failed upgrade and after stopped-server restarts. Retry preserved question identities, order, index and time. All runs submitted an offline company mock, accessed ten years of history and navigated to Practice, SQL and the challenge. Removing the pack preserved progress. Observed 19–20 distinct cached response URLs.

### Reproduction

Use a disposable Chrome profile and the static loopback server above. Run `playwright-cli -s=prep-phase6 open about:blank`, then `playwright-cli -s=prep-phase6 run-code --filename=tests/phase6.js`. Follow [Phase 5](PHASE-5.md) for the previous eleven scripts. Inspect each result including CLI error sections. Use the same Playwright module described in [Phase 2](PHASE-2.md#browser-commands) for offline checks. In addition to [the three earlier exports](PHASE-5.md), build `f20757e` separately and place the contents of out in ignored output/phase5-baseline. Run `node tests/offline.cjs` once without flags and once each with `--upgrade`, `--phase3`, `--phase4` and `--phase5`.

## Measurements and cost

Cold loopback decoded bytes and starter file body bytes. Counts stayed unchanged from Phase 5.

| Surface | Requests or files | Phase 5 bytes | Phase 6 bytes |
| --- | ---: | ---: | ---: |
| Workspace | 15 | 851,719 | 891,801 |
| Challenge | 12 | 713,479 | 730,127 |
| SQL guide | 12 | 632,824 | 637,115 |
| Offline starter | 28 | 1,127,084 | 1,167,166 |

Pack `face585d26ef` grew by 40,082 bytes (3.56%). It retains 132,834 bytes and 12 files of headroom. No new dependency, paid API, account, tracking or hosting charge. No deployment. Publisher products may cost money. Future hosting and transfer depend on the plan and usage.

## Recovery and remaining limits

- Reconnect and retry Offline & backup with stale tabs closed. Do not reset or clear storage. Clocks continue while away. JSON format 1 transfers committed progress only. Keep unfinished mocks on the original profile. Undo retains exposure. Revert UI changes in a compatible build retaining all current IDs, recipes, revisions, catalogue 6 reader and v3/v4 profiles. An unchanged older build cannot read new question IDs. Rerun migration, mock and offline tests before replacing a pack.
- No independent subject review, supervised invigilation, native browser zoom, screen reader, physical phone, other browser engine or student pilot yet. A static bundle can be inspected. Check source availability before each drive. Only five curated paths ship. [Scaling](ARCHITECTURE.md) beyond the starter requires measuring content size and real devices.
- [Phase 7](PHASE-7-BRIEF.md) prioritises broadening the one-skill verbal and reasoning pools, numerical practice and a balanced placement diagnostic.
