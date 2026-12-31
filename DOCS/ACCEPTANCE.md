# Student workspace acceptance checks

[Rules](RULES.md) · [Pilot requirements](PRD.md) · [Current design](DESIGN.md)

Use an isolated browser profile and the production export. Keep the original gallery and HTML demo outside the test profile. The checks below cover the current 1,285-question version. A pilot requirement stays open until all of its conditions are met.

| ID | Entry point and visibility | Observable acceptance condition | Evidence |
| --- | --- | --- | --- |
| W01 | Today opens directly at / | No account prompt. The current three subjects, timer setting, start button, plan, weekly answers and review count are visible. A new student starts with zero answers and XP. | Browser, desktop and phone screenshots |
| W02 | Practice and Today | Choose one question or a three-question mix. Check is disabled until selection. Submission locks the answer, shows the key and explanation, and leads to a finite summary. Exit returns to the previous section. | Browser and manual keyboard pass |
| W03 | Code lab | Select SQL, JavaScript or DSA. The exercise displays code when supplied and labelled choices beside it on desktop. On narrow screens the content stacks without clipping. No execution or editor is implied. | Browser and visual check |
| W04 | Recall and Notes | Reveal and hide a spoken answer. Moving to another card resets the reveal. Notes list missed skills first. Print preview excludes navigation and buttons. Spoken answers do not change automatic scores. | Browser plus print preview |
| W05 | Sprints | Start the three-prompt challenge or one of three topics. Use the same scoring and review rules as daily practice. XP is capped at ten per example in retained history. | Browser and unit tests |
| W06 | Planner | Choose General, TCS or Amazon and either week of seven dates. Display an unofficial plan. Save the target across reloads. After the first attempt the base plan rotates by local date. A due review can take priority today. | Browser and unit tests |
| W07 | Review | A hint, wrong answer or timeout creates a review. Show every applicable reason, the next due time and an early practice action. Only a timely, independent first submission on an unopened reserved check at least 24 hours later clears the topic. Opening consumes the example even on abandonment. Label exhausted repeats. | Browser with simulated elapsed time and unit tests |
| W08 | Time per question | Untimed by default. Select 60 or 90 seconds before a set. At zero the question remains answerable. The original elapsed outcome survives late submission. | Browser with simulated timeout |
| W09 | Storage status and reset | After reload, previously submitted outcomes remain. Corrupt data gives a temporary-session warning and is preserved. Cancelled reset keeps data. Confirmed reset clears the guest profile and both migration keys. Unrelated keys and offline files remain. | Browser, reset and unit tests |
| W10 | Navigation and layout | Each section is reachable by keyboard. Focus is visible. At 320, 390, 768, 1024 and 1360 CSS pixels, inspect layouts and verify no horizontal page overflow. Check zoom and reduced motion separately. | Automated width checks plus manual inspection |
| W11 | Data boundaries | After 501 attempts keep the most recent 500. Reject an invalid target, repeated ID, malformed JSON and oversized payload. A duplicate event cannot award points twice. Pending reviews and exposure persist beyond the window. | Unit tests |
| P01 | Content and upgrades | At least eight examples per skill, three reserved. Repeated v1 migration preserves retained attempts, target, XP, pending state and original bytes. Broken or future data is preserved. | [Content](../tests/content.test.mts) and [engine](../tests/practice.test.mts) |
| P02 | Sprints and direct challenge link | Fixed SQL, aptitude and DSA order. Timer optional. Results show three squares. Copy sends only the URL unless the score is selected. Blocked clipboard offers plain text. Cancellation sends nothing. A new profile receives the same round and no history. | [Browser](../tests/phase1.js) and [policy](../tests/public.test.mts) |
| P03 | Notes and direct SQL link | View the answer, row trace, query, mistake, printable takeaway and practice link without JS. With JS change Pine to three tickets and check both counts. | Browser, print emulation and SQLite |
| P04 | Discovery | Preview has no approved URLs. A production fixture indexes only the allowed guide and challenge. Every other HTML file stays noindex. | [Export](../tests/export.mjs) and [evidence](PHASE-1.md) |

## Phase 15 acceptance

| ID | Required outcome | Evidence |
| --- | --- | --- |
| PY01 | Four 40-item forms cover 40 concepts with three new transfers per chapter. Check each key and retain the earlier catalogue. | [Ledger](PYTHON.md), [fixtures](../tests/python_cases.py), [key tests](../tests/phase15.test.mts) |
| PY02 | Exercise timed and untimed scopes, hint recovery, interrupted grading, missed-concept practice and printable notes. | [Walkthrough](../tests/phase15.js), [report](Python-report.png), [note](Python-note.png) |
| PY03 | Prioritise due work and rotate 65 skills across four pages. Validate delayed recovery, assistance, exhaustion and backup. | [Forecast](../tests/networks.test.mts), [last page](Python-planner.png), [adaptive cases](../tests/phase15.test.mts) |
| PY04 | Download Python separately. Reject damaged, stale or incomplete updates. Upgrade only the existing Java and Networks subset with Advanced Java pinned. | [Offline](../tests/offline.cjs), [manifest](../tests/export.mjs), [results](PHASE-15.md) |

## Phase 14 acceptance

| ID | Student outcome | Evidence |
| --- | --- | --- |
| J01 | Four independent 40-item forms, three transfers per chapter, all keys checked and 923 earlier questions preserved | [Matrix](JAVA.md), [compiler cases](../tests/JavaCompileCases.java), [runtime cases](../tests/JavaCases.java), [key and history tests](../tests/phase14.test.mts) |
| J02 | Use timed and untimed full, chapter and topic scopes, resume after hints, flag, skip, revisit, submit once and practise an alternate | [Browser](../tests/phase14.js), [report](Java-report.png), [phone](Java-exam-phone.png) |
| J03 | Print selected notes, preserve due priority, cover all skills, restore and undo | [Notes](Java-note.png), [rotation](../tests/networks.test.mts), [adaptive checks](../tests/phase14.test.mts) |
| J04 | Install Java separately, reject failed or stale operations, carry forward only Networks during Phase 13 upgrade and resume offline twice | [Persistent cases](../tests/offline.cjs), [manifest tests](../tests/export.mjs), [results](PHASE-14.md) |

## Phase 13 acceptance

| ID | Expected result | Evidence |
| --- | --- | --- |
| CN01 | 160 independent public questions plus 18 reserved, every answer anchored, 68 definitions with both clocks | [Matrix](NETWORKS.md), [forms](../tests/phase13.test.mts) |
| CN02 | Independently verify timing, error codes, addressing, routing, TCP numbering, application exchanges and full rotation under due work | [Calculations](../tests/networks.test.mts), [planner](Networks-planner.png) |
| CN03 | Recover hints and flags, preserve reports through missing text, handle failed writes, verify scope, keyboard, focus, widths, zoom, reduced motion and print | [Walkthrough](../tests/phase13.js), [report](Networks-report.png) |
| CN04 | Verify exact manifests, byte budgets, integrity, staged activation, cross-tab changes, quota, removal and retry | [Export](../tests/export.mjs), [offline](../tests/offline.cjs), [settings](Networks-packs.png) |
| CN05 | Carry Phase 12 Advanced OS through failure, retry, server shutdown, two cold restarts and one grade | [Results](PHASE-13.md) |

## Phase 12 acceptance

| ID | Expected result | Evidence |
| --- | --- | --- |
| OS01 | Each of 40 concepts has four different objectives and keys with worked feedback. Six skills have three reserved transfers each. | [Ledger](OS.md), [assertions](../tests/phase12.test.mts) |
| OS02 | Reproduce numerical keys, adversarial execution, safety and replacement choices using independent models. | [Fixtures](../tests/os-traces.test.mts) |
| OS03 | Recover both hints, maintain absolute clocks, reject stale writes, score once, retry after damaged text, print and navigate at phone widths. | [Browser](../tests/phase12.js), [report](OS-report.png) |
| OS04 | Reach all 65 skills after due work. Preserve earlier IDs, backups and exhaustion rules. | [Planner](OS-planner.png), [rotation](../tests/phase8.test.mts), [recovery](../tests/phase10.test.mts) |
| OS05 | Keep the Phase 11 Advanced DBMS draft intact through failure and two cold restarts. Install all three subjects within the original caps. | [Offline](../tests/offline.cjs), [measurements](PHASE-12.md) |

## Phase 11 acceptance

| ID | Check | Evidence |
| --- | --- | --- |
| B01 | 40 DBMS concepts, four independent forms, three reserved transfers per chapter, anchored keys and worked alternatives | [Matrix](DBMS.md), [key checks](../tests/phase11.test.mts) |
| B02 | SQLite fixtures cover every executable example, errors, empty groups, duplicates, ties and nulls. Check histories and design counterexamples separately. | [SQL](../tests/sql.test.mts), [assumptions](DBMS.md#verification-and-sources) |
| B03 | Topic, chapter, form, printable notes, progressive hints, scoring, retry after failed file and stale writes | [Walkthrough](../tests/phase11.js), [report](DBMS-report.png), [note](DBMS-note.png) |
| B04 | Existing IDs and backups, 58-skill forecast, private revision, adaptive recovery and 24-hour rule | [Forms](../tests/phase11.test.mts), [transfer checks](../tests/phase10.test.mts), [planner](../tests/phase9.test.mts) |
| B05 | Compressed and raw integrity, offline removal protection, stopped-server OOP and DBMS, exact Phase 10 draft, retry and older upgrades | [Upgrade suite](../tests/offline.cjs), [results and open gates](PHASE-11.md) |

## Phase 10 acceptance

| ID | Observable outcome | Evidence |
| --- | --- | --- |
| O01 | Four original 40-item forms cover the supplied OOP syllabus. Preserve 208 earlier prompts, 12 recipes and all 280 cards. Check keys, explanations, hints, option positions, public eligibility and transfers. | [Matrix](OOP.md), [technical checks](../tests/phase10.test.mts), [Java cases](../tests/OopCases.java) |
| O02 | Choose a topic, chapter or form. Use notes, graded learning with two saved hints or self-study. Optional learning and assessment timers have different outcomes. | [Sets](OOP-sets.png), [note](OOP-note.png), [browser test](../tests/phase10.js) |
| O03 | Withhold solutions during the assessment. Save flags, skips, choices and original deadline. Reject invalid plans, stale tabs and failed writes. Score once. Blanks create no weakness. | [Phone exam](OOP-exam-phone.png), [mock concurrency](../tests/mock-storage.js), [report](OOP-report.png) |
| O04 | Show skill and concept accuracy, error categories, misconception feedback, follow-up and revision. Preserve delayed transfer rules, XP, backup merge and undo. Rotate all 65 skills after due work. | [Feedback](OOP-solution.png), [planner cases](../tests/phase9.test.mts), [results](PHASE-10.md) |
| O05 | Verify bounded subject reads, damaged files and retry. Prove interrupted Phase 9 upgrade, earlier upgrades, cold restart and offline OOP. Keep modern assets within budget. | [Export check](../tests/export.mjs), [offline](../tests/offline.cjs), [measurement](PHASE-10.md) |

## Phase 9 acceptance

| ID | Outcome | Evidence |
| --- | --- | --- |
| R01 | Shuffle 16 situations across eight methods. No method picker, recommendation or accessible topic label before reveal. Check three decisions, two hints, timeout, retry, explanation and a graded next action. | [Mixed browser script](../tests/phase9.js), [solution](Study-solution.png) |
| R02 | Preserve 184 earlier questions and ten recipe definitions. Check all 24 new answers, eight traces, eight interview references and a nine-day base with due work occupying today. | [Fixtures](../tests/phase9.test.mts), [exhaustive checks](../tests/phase8.test.mts), [lab walkthrough](../tests/phase8.js) |
| R03 | Open all seven subjects. Complete a 40-question private set, retry marked items, select an inheritance chapter, drill one topic and print a filtered note. Confirm unchanged profile data. | [Curriculum](CURRICULUM.md), [sets](Study-subjects.png), [notes](Study-notes.png) |
| R04 | Verify a timed Sequence practice mock from Phase 8 survives an interrupted upgrade, cold offline restarts and exact-once submission. Exercise both new company mixes. | [Offline harness](../tests/offline.cjs), [report](PHASE-9.md) |

## Phase 8 acceptance

| ID | Observable requirement | Evidence |
| --- | --- | --- |
| L01 | Preserve 160 items, old revisions, eight earlier drills and pinned assessments. Test 24 new keys and public versus delayed roles. | [Ledger](CONTENT.md), [fixtures](../tests/phase8.test.mts), [digest](../tests/phase7.test.mts) |
| L02 | Step through five examples, boundaries and empty arrays. Predict and reverse a move, inspect the textual state and compare against independent results. | [Browser](../tests/phase8.js), [trace](Lab-counts.png), [phone](Lab-phone.png) |
| L03 | Rehearse with two hints, expire the clock, retry untimed, mark and print the rubric. Verify no profile writes. | [Rehearsal](Lab-rehearsal.png), [print](Lab-print.png) |
| L04 | Reach every skill for all three targets while leaving today available for due checks. Verify history-aware practice, delayed Review, backup and two company mixes. | [Planner](Lab-week.png), [rotation](../tests/phase3.js), [tests](../tests/phase8.test.mts) |
| L05 | Roll back a broken pack, update and resume the same timed diagnostic with the server stopped. Check cold starts, keyboard, zoom, print, contrast and budget. | [Offline](../tests/offline.cjs), [measured evidence and limits](PHASE-8.md) |

## Phase 7 acceptance

[QA record](PHASE-7.md) · [Archived brief](PHASE-7-BRIEF.md) · [Key checks](../tests/phase7.test.mts)

| ID | Pass condition | Evidence |
| --- | --- | --- |
| F01 | Preserve the earlier 112 active prompts and old revisions. Verify 48 original additions with five public and three delayed examples per skill. Integrate aliases, notes, recall and daily rotation. | [Ledger](CONTENT.md), [prior digest](../tests/phase6.test.mts), [planner](../tests/phase3.js) |
| F02 | Preview six distinct skills, two per area, optional nine minutes, scoring and repeats. Use no reserved checks, even on exhaustion. | [Entry](Diagnostic-entry.png), [phone](Diagnostic-phone.png), [selection tests](../tests/phase7.test.mts) |
| F03 | Recover original deadline and answer. Distinguish errors, blanks, expiry, repeats and missing topics. Recommend public practice and leave Review intact. | [Report](Diagnostic-report.png), [browser walkthrough](../tests/phase7.js) |
| F04 | Generate a dated plan from local evidence. Print without navigation, controls or reserve exposure. Open an independent due check after the delay. | [Plan](Diagnostic-revision.png), [print](Diagnostic-print.png), [mobile](Diagnostic-revision-phone.png) |
| F05 | Keep issued company drills and add both new mixes under new IDs. Resume a pinned Phase 6 company assessment after failed update and stopped-server restart. | [Cold restart](../tests/offline.cjs), [recipes](../lib/recipes.ts) |

## Phase 6 acceptance

[Execution record](PHASE-6.md) · [Original brief](PHASE-6-BRIEF.md) · [Research and limits](COMPANY-PREP.md)

| ID | Pass condition | Evidence |
| --- | --- | --- |
| H01 | Find five paths, distinguish both TCS options, combine search and path type, clear an empty state and restore keyboard focus. | [Directory](Company-hub.png), [phone](Company-filter-phone.png), [browser](../tests/phase6.js) |
| H02 | Show 2022–26 and 2017–26, isolate undated evidence, expose gaps and prevent unsupported paper labels and unsafe URLs. | [History](Company-history.png), [validators and tests](../tests/phase6.test.mts) |
| H03 | Pin six public-only plans, rotate through five draws before repeats, show the score rule, preserve a company clock, and offer relevant untimed practice. | [TCS](Company-tcs.png), [engine](../lib/mock.ts), [walkthrough](../tests/phase6.js) |
| H04 | Preserve the earlier 96 questions and all revisions. Add 16 technical checks for new keys within two curriculum tests. Keep ten self-check tasks out of persisted progress. | [Ledger](CONTENT.md), [rubric](Company-rehearse-phone.png) |
| H05 | Recover an interrupted Phase 5 upgrade with a pinned timed mock. Open history and submit a company mock offline. Check old JSON, cache removal and retained progress. | [Cold starts](../tests/offline.cjs), [QA record](PHASE-6.md) |

## Phase 5 acceptance

[Execution record](PHASE-5.md) · [Original brief](PHASE-5-BRIEF.md)

| ID | Pass condition | Evidence |
| --- | --- | --- |
| D01 | Preserve the original 48 active revisions and earlier wording. Validate five public and three reserved per skill, hints, keys and option feedback. | [Content ledger](CONTENT.md), [automated checks](../tests/phase5.test.mts) |
| D02 | Display public counts and goals for all 65 skills and 12 subjects. Suggest another example after a miss and label exhausted sets. | [DSA](Coverage-dsa.png), [personal recommendation](Personalised-practice.png), [exhaustion](Coverage-exhausted.png) |
| D03 | Draw two disjoint full mixed rounds from a fresh profile. Consume remaining unseen before repeats. Show shortfalls and rotate exhausted choices. | [Preview](Mock-repeat.png), [browser](../tests/phase5.js), [selection](../lib/coverage.ts) |
| D04 | Keep reserve exposure, 24-hour eligibility, grading, XP, JSON and undo intact. Recover a real Phase 4 timed mock across failed update, retry and cold offline restart. | [Upgrade script](../tests/offline.cjs), [storage](../tests/mock-storage.js) |
| D05 | Test filter focus, keyboard disclosure, phone, tablet, desktop, simulated zoom, reduced motion, print and the starter limits. | [Mobile question](New-question-phone.png), [QA record](PHASE-5.md) |

## Phase 4 acceptance

| ID | Observable check | Evidence |
| --- | --- | --- |
| M01 | Open from Planner or Sprints. Show two unofficial presets, custom selection, requested duration, known repeats and reduced lengths. Reject empty selections and invalid time. | [Builder](Mock-builder.png), [phone](Mock-custom-phone.png), [browser](../tests/phase4.js) |
| M02 | Select only unique public IDs with pinned revisions. Prefer unseen items and preserve all reserved checks. | [Unit checks](../tests/mock.test.mts) |
| M03 | Flag, skip, revisit, clear, navigate by keyboard and cancel submission. No early explanations, grades or XP. | [Exam](Mock-exam.png), [confirmation](Mock-confirm.png), [browser](../tests/phase4.js) |
| M04 | Keep one absolute clock. Reject late edits and stale tabs. Grade once at expiry or on return. Handle clock reversal and quota failure. | [Storage test](../tests/mock-storage.js), [expiry](Mock-expiry.png) |
| M05 | Separate skips, timeouts and wrong answers. Show per-skill evidence, private solutions and untimed next practice. Preserve review rules, XP, backup and undo. | [Report](Mock-report.png), [unit checks](../tests/mock.test.mts), [browser](../tests/phase4.js) |
| M06 | Preserve the earlier profile and working pack through a broken update. Reopen a draft twice without the server. | [Cold restart](../tests/offline.cjs), [run record](PHASE-4.md) |

## Phase 3 acceptance

| ID | Observable requirement | Evidence |
| --- | --- | --- |
| S01 | Primary controls use the same sage gradient. Keyboard focus, disabled controls, dark code, print and reduced motion remain usable. Eight sections fit at 320 CSS pixels and simulated 200% zoom. | [Browser](../tests/phase3.js), [access](../tests/access.js), [screenshots](PHASE-3.md) |
| S02 | Validate 65 skills, 1,285 active prompts, 3,855 distinct per-choice explanations within their items, 65 notes and recall cards. Grade a saved older revision. | [Tests](../tests/phase3.test.mts), [authoring evidence](CONTENT.md) |
| S03 | Search by alias, combine with subject, clear empty results and return focus. Each seven-day base plan reaches all skills. | [Search](Search-phone.png), [browser](../tests/phase3.js) |
| S04 | Hide warm-ups without pending work. Rank misses first, cap at three, use public examples and preserve delayed checks. | [Unit](../tests/phase3.test.mts), [warm-up](Last-minute.png) |
| S05 | Read a real Phase 2 export, fail a damaged upgrade safely, retry, cold restart without a server and retain a timed answer and hint. | [Persistent browser](../tests/offline.cjs), [run record](PHASE-3.md) |

## Phase 2 acceptance

| ID | Path | Expected result | Evidence |
| --- | --- | --- | --- |
| C01 | First load | Migrate v1 or v2 once. Keep recovery bytes. Survive interruption. Preserve corrupt and future data. | [Migration](../tests/phase1.js), [continuity](../tests/phase2.js), [storage](../tests/storage.js) |
| C02 | Two tabs | One concurrent start succeeds. A takeover invalidates the other tab. A stale write fails without BroadcastChannel. Reset cannot be undone by stale state. | Continuity and storage |
| C03 | Resume later or reopen browser | Preserve question, revision, choice, hint, deadline, first outcome and next question. Explain a backwards clock. Discard never makes a seen item fresh. | [Transitions](../tests/continuity.test.mts), continuity and storage |
| C04 | Offline & backup | Validate, preview, confirm, cancel, merge and undo a private export in a second clean profile. Reject malformed, oversized and conflicting imports. Failed writes leave previous state. | Transitions and continuity |
| C05 | Download pack | Show version, bytes and readiness. Reject a damaged update. After browser restart with the server stopped, resume a round, open the guide and challenge, remove files and verify Review. | [Persistent browser](../tests/offline.cjs) |
| C06 | Static build | Validate all file digests, URLs, overall size, metadata and sitemap. Keep the developer server free of generated workers. | [Export](../tests/export.mjs) and [Phase 2 record](PHASE-2.md) |

See [Phase 2 evidence](PHASE-2.md) for the earlier test run and reproduction steps.

## Run and inspect

1. Use Node 24. Run `npm run check` at the root. Verify the unit suite, typecheck and static export complete. The test suite uses Node's TypeScript stripping support.
2. Serve `out/` on loopback port 4382, for example with `npm start -- -l tcp://127.0.0.1:4382`. Use an isolated Playwright CLI session. [Workspace checks](../tests/workspace.js) clear and replace the study key in that test session. Never run them in a student's personal profile.
3. With Playwright CLI open a blank page, then run `playwright-cli run-code --filename=tests/workspace.js`. Inspect the returned PASS or errors. The script captures the desktop and phone home screens in DOCS. A CLI process exit alone is insufficient. Use [the gallery checks](../output/playwright/gallery.js) for comparison-page changes.
4. For manual review, use Tab, Shift+Tab, Enter and Space. Inspect focus after switching sections and after grading. At 200% zoom check form labels, the answer key, timer and actions. Inspect printed notes. Try a denied storage write and a cancelled reset. Record browser version, viewport and failures with the release.
5. If the new workspace regresses, restore the last known-good static artifact. Keep local data intact. Older gallery builds ignore the study key. Do not downgrade a stored schema in place.

## Phase 1 verification record · 29 December 2026

- 15 Node tests, TypeScript and the static export passed. The unit suite includes the 500-record cap, repeated IDs, simultaneous late and assisted outcomes, and next-day scheduling.
- [Workspace checks](../tests/workspace.js) passed in headless Chrome on loopback. The run exercised all eight sections, reloaded progress, simulated expiry and a 24-hour delayed review, and checked the dashboard at five widths. The follow-up used a simulated clock. These checks do not establish learning outcomes.
- [Access checks](../tests/access.js) passed using the same isolated session after the workspace test. They checked keyboard selection, reduced-motion mode, print visibility for all five notes, cancellation and confirmation of reset, and a simulated quota error. Run with `playwright-cli run-code --filename=tests/access.js` only on a disposable profile. This script confirms a reset.
- The gallery navigation and preview toggle checks passed. The offline 21st.dev check of 11 UI files returned 24 colour findings. The existing palette remains. See [Phase 1](PHASE-1.md) for the new page checks and screenshots.
- [Desktop capture](Workspace-1360.png) and [phone capture](Workspace-390.png) show an empty profile. Testing used simulated viewport widths, without physical devices or a full accessibility audit.

## Still required before the wider pilot

- Independent content review and additional reserved variants. Each skill starts with three unseen delayed checks per fresh profile.
- Test the Phase 2 continuity features on physical devices, including eviction, private browsing, interrupted upgrades and browser-specific storage restrictions.
- Device and keyboard testing with students, contrast and assistive-technology review, and validation of the company-specific material.
- Verify dependency advisories, hosting allowance, cache policies and rollback on a private deployment preview.
