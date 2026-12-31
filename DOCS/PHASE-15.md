# Phase 15 · Python 3.14

1 January 2027 IST · [Archived brief](PHASE-15-BRIEF.md) · [Coverage, keys and official references](PYTHON.md) · [Acceptance](ACCEPTANCE.md) · [Phase 16](NEXT-PROMPT.md)

## Try the study loop

1. Open [Python practice](http://127.0.0.1:4382/#python) or choose Practice → Subject sets → Python. Compare the [desktop](Python-sets.png) and [phone](Python-sets-phone.png) selectors. Choose a level for the whole subject or one chapter. Choose a topic to test it at all four levels. Timed assessments allow 90 seconds per question rounded up to a whole minute for the set. A full timed form runs for 60 minutes. Untimed mode has no deadline.
2. Try Containers → Advanced → [question 3](Python-intersection.png). Before answering, explain what the method accepts and what the outer operation returns. Try [two hints](Python-hints.png) during individual practice, untimed or with 60 or 90 seconds. The learner can pause and resume with prior assistance recorded. Examples are inert text.
3. In the [exam](Python-exam.png), [flag, skip and revisit](Python-exam-phone.png). A timed deadline continues through an interruption. After submission, inspect the [private report](Python-report.png) and [individual feedback](Python-solution.png). Each correct answer earns one mark. Blanks and errors score zero. Blanks alone do not imply a weakness. Try another example of the missed concept.
4. Filter [Python notes](http://127.0.0.1:4382/#python-notes) to [JSON and CSV](Python-note.png). Print the result or follow the graded practice link. Use Recall and the [revision plan](http://127.0.0.1:4382/#revision). The [fourth planner page](Python-planner.png) shows days 22–23. Only an independent success on a fresh due check clears a pending skill.
5. Under Offline & backup install the starter and [select Python](Python-packs.png). Confirm [Saved offline](Python-packs-phone.png) for each subject needed. Offline forms, mixed rounds and transfers need their corresponding downloads. Private JSON backups move progress. Local drafts, downloaded files and the latest detailed report stay in this browser.

## Coverage

| Chapter | Beginner | Intermediate | Advanced | Pro | Public | Reserved |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Language basics | 6 | 6 | 6 | 6 | 24 | 3 |
| Containers | 5 | 5 | 5 | 5 | 20 | 3 |
| Objects | 7 | 7 | 7 | 7 | 28 | 3 |
| Iteration and functions | 6 | 6 | 6 | 6 | 24 | 3 |
| Files and errors | 4 | 4 | 4 | 4 | 16 | 3 |
| Modules and packages | 6 | 6 | 6 | 6 | 24 | 3 |
| Concurrency and internals | 6 | 6 | 6 | 6 | 24 | 3 |
| Total | 40 | 40 | 40 | 40 | 160 | 21 |

Python adds seven adaptive skills, 543 specific wrong-choice explanations, [40 examples and traps](../lib/content/pythonNotes.ts) and 72 definitions across four full forms, 28 chapter forms and 40 topic ladders. The original mutable-object skill remains separate. The app now has 1,285 graded questions with 1,090 public items and 195 reserved checks, 3,855 distractor explanations, 65 skills, 12 subject labels, 416 fixed assessment definitions, 280 original cards and 12 company recipes.

## Verification

- Starting commit 67c6cab4d56fda9594245c159045e0e00c13b5b9 passed all 189 tests, type checks, build and export checks before editing. Saved the unchanged export and optional assets in ignored output/phase14-baseline. Starter ef2e93ffcbd0, manifest SHA-256 9790fb58b53e2624ab99d7800a9b0a3523f05217906b3b503c2010e2538babe8. All five previous optional subject descriptors match the new export byte for byte when serialized. A [digest test](../tests/phase15.test.mts) protects all 1,104 prior hydrated questions.
- Production `npm.cmd run check` passed 201 tests, zero failed or skipped, TypeScript, content validation, Next build and export assertions on 12 HTML files. Zero URLs approved for indexing. Node issued module-format and experimental SQLite warnings. Included SQL, OS and Networks fixtures, earlier revisions, company recipes, adaptive recovery, backup restore and undo. JDK 25.0.5.1 targeting release 21 passed 137 checks with assertions enabled and again disabled, 16 OOP assertions and 23 separate compilation outcomes.
- GIL-enabled CPython 3.14.3 passed 123 isolated scripts and 58 contextual checks and models covering every new ID. The first local reference-count assertion assumed an extra reference in every context. The corrected test checks a module-level call separately from the function-local observation. [Methods and limitations](PYTHON.md#verification-method). Independent exact-answer tests match keys by text and verify all 72 definitions with both clocks, scope and order tampering, scoring, alternate recommendations, expired drafts, fresh 24-hour recovery, assisted attempts and exhaustion. [Rotation tests](../tests/networks.test.mts) exercise every track and offset with today's three slots occupied by reviews. The following 66 slots reach every skill with one repeat.
- Passed 21 Playwright CLI walkthroughs in Windows Chrome 159.0.8154.113 using synthetic profiles. The access walkthrough initially matched two elements containing “Exit set”. Selecting the exact button by role fixed the test and the rerun passed. [Python flow](../tests/phase15.js) verified zero Python question files on selection, one for focused practice and seven for a full form. Covered lost or damaged text at start, resume and report, quota failure, stale tabs, hint recovery, reversed clock, flags, skipping, all levels and scopes, 3/40 and 40/40 submissions, recommendations, revision, notes, temporary storage and invalid import. Regression flows include access denial, migrations, restore, rollback, simultaneous expiry, company preparation, Code Lab, diagnostics, placement challenge, guide without JavaScript and designs.
- Layout checks ran at 320, 390, 768, 811, 900, 960, 1024 and 1360 CSS pixels with reduced motion, 200% CSS zoom, keyboard start, prompt focus and print visibility. Three samples of the primary button against white measured 10.57, 8.36 and 6.60 to one.
- All 14 [persistent offline scenarios](../tests/offline.cjs) passed, fresh and actual Phase 2–14 exports. Phase 14 installed only Java and Networks alongside the starter, saved a choice and flag on question one of timed Advanced Java, skipped question two and reached question three. Corrupting the Java pipeline asset stopped the upgrade. The prior application reopened offline. After retry, server shutdown and two cold restarts, the selected subset and complete draft including order, revisions, choice, flag, skip and deadline matched. Submission retained two attempts including earlier practice, one pending skill and a stable report after reload.
- Fresh installation covered absent offline text, malformed Python payload, simulated quota failure, cancelling a staged replacement by closing its tab, retry, removal, concurrent installations and a stale tab attempting to remove a newer Python copy. All six installed subjects resumed offline. [Export checks](../tests/export.mjs) verify historical membership, hashes, sizes, compressed files and decoded text.

## Measurements

| Surface | Phase 14 bytes | Phase 15 bytes | Requests or files |
| --- | ---: | ---: | ---: |
| Workspace | 1,130,006 | 1,141,716 | 15 |
| Subject selector | 1,101,018 | 1,112,728 | 15 |
| Challenge | 833,831 | 840,065 | 12 |
| Guide | 645,152 | 645,152 | 12 |
| Starter | 1,210,317 | 1,222,027 | 21 |

Route bytes are decoded loopback responses. Starter 0a07e2cd0691 has 77,973 bytes and 19 files of headroom. Python c10952406214 uses 81,273 raw bytes or 33,960 compressed bytes in seven files. The six subjects total 512,345 raw or 211,914 compressed bytes across 39 optional files. Cache metadata, service worker, manifest and temporary staging require additional space.

Node 24.14.1 [lookup](../scripts/lookup.mjs) ran five batches of 100,000 ID and revision lookups. The baseline median was 78.94 ms. The new catalogue measured 74.23–97.37 ms with median 81.42 ms. A synthetic 5,000-key map measured 58.25–71.44 ms with median 63.60 ms. Local timing varies with concurrent activity.

## Reproduction and limits

Run `npm.cmd run check`, `python -I -B tests/python_cases.py`, `node scripts/lookup.mjs` and the [JDK commands](JAVA.md#reproduction-and-corrections). Serve locally with `python -m http.server 4382 --bind 127.0.0.1 --directory out`. Open a disposable session with `playwright-cli -s=prep15 open about:blank`. Run `playwright-cli -s=prep15 run-code --filename=tests/phase15.js` and repeat for phase1 through phase14, workspace, access, storage, mock-storage and output/playwright/gallery.js and designs.js. Inspect the result and console. With Playwright on NODE_PATH run `node tests/offline.cjs`, then separately --upgrade and --phase3 through --phase14 using the matching output/phaseN-baseline exports. Browser scripts regenerate screenshots.

Incremental recurring service cost ₹0. No deployment, new dependencies, tracking, accounts or paid services. Hosting and traffic costs remain untested. Offline use needs a modern secure browser context, storage permission and free space. Eviction is possible. Repair requires connectivity. Older application versions cannot interpret new IDs.

Before a public pilot, obtain independent educator review, calibrate difficulty with learners and check physical devices, screen readers, printing, additional browser engines and storage pressure. Free-threaded builds were not run. [Phase 16](NEXT-PROMPT.md) proposes DSA, the remaining self-study book without complete graded forms.
