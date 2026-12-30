# Phase 8 · DSA and coding interviews

30 December 2026 IST · [Brief](PHASE-8-BRIEF.md) · [Acceptance](ACCEPTANCE.md) · [Next prompt](PHASE-9-BRIEF.md)

## Try it locally

Use Node 24 in the project root. Skip serving if the export is already open at port 4382.

~~~powershell
npm.cmd run check
python -m http.server 4382 --bind 127.0.0.1 --directory out
~~~

1. Open [Code lab](http://127.0.0.1:4382/#code). Choose a pattern. Predict the move and press Step forward. Read the previous step’s explanation, inspect the updated state and compare it with the invariant. Try Step back and Reset trace. Select Boundary or Empty. [Desktop](Lab-trace.png) · [Phone](Lab-phone.png) · [Frequency counts](Lab-counts.png).
2. Switch to [Interview](Lab-rehearsal.png). Pick untimed or five minutes and speak aloud. Use hints if needed. Finish or wait for the timer. Compare the reference, check your own rubric and print before leaving. Retry untimed clears hints and self-checks. [Phone](Lab-rubric-phone.png) · [Print](Lab-print.png).
3. The suggestion uses local DSA progress. A due fresh DSA check comes first, followed by public recommendations. The new practice links are untimed. The existing snippet set below has its own per-question control. Switching patterns, leaving or refreshing clears the rehearsal. The application never executes learner code, requests a microphone or saves self-ratings. A printed sheet can contain private self-ratings.
4. Try [Practice](http://127.0.0.1:4382/#practice) with hashmap, rolling sum or cumulative. Check Recall and printable Notes. Open Planner and select [Next week](Lab-week.png). All 23 skills appear across days 2–9 of the forecast, as detailed in [the rotation contract](ARCHITECTURE.md). Today can prioritise due checks.
5. Open [Companies](http://127.0.0.1:4382/#companies) and try the new Array patterns or Sequence practice drill. Both are original Prepverse selections. See [the source ledger](COMPANY-PREP.md). No employer claims changed.

## Scope

The [content ledger](CONTENT.md) covers 24 new graded items across frequency maps, sliding windows and prefix sums. Each skill has five practice prompts and three reserved reviews. The complete collection contains 184 items across 23 skills in 12 subjects, 115 public prompts and 69 delayed checks. Earlier items, revisions and all eight issued company recipes retain digest coverage. Five ungraded interviews extend the five trace patterns. The five company guides retain ten original exercises and now have ten graded drill definitions.

## Acceptance evidence

- At the original Phase 7 commit `9a3b10f3152a7b4fab7708cdcd0131b71bc67f47`, `npm.cmd run check` passed 68 tests. Captured the actual export in ignored output/phase7-baseline before editing. Catalogue 7 contained 28 files and 1,206,057 bytes.
- Final `npm.cmd run check` passed 76 tests, strict TypeScript, production build, static export and metadata checks. 12 static HTML files and zero approved indexing URLs. Node printed a module-type warning on direct TypeScript execution. No deployment, external invitations or release configuration.
- [Phase 8 unit tests](../tests/phase8.test.mts) checked all 24 keys, 3,906 arrays of lengths zero through five over five values, all authored sample and edge arrays and an eight-value boundary. Used linear and brute-force references for five trace results, checked intermediate answers and rejected invalid inputs. Checked clock rollback and expiry, old recipes, search, new-topic backup, early versus fresh checks, recovery XP, undo, three tracks and all 23 daily starting positions.
- Fourteen Playwright CLI scripts passed in headless Chrome 159.0.8154.113 on local Windows. [Code lab walkthrough](../tests/phase8.js) checked all 15 trace combinations, keyboard prediction, back and reset, five interview references, staged hints, simulated expiry, untimed retry, checklist reset, print visibility and unchanged stored data. An actual graded miss fed a recommendation, then simulated time advanced to a fresh review. Started and submitted both new company drills. Earlier scripts checked failed writes, takeover, expiry, backup, challenge, SQL and archived designs.
- The new walkthrough checked widths 320, 390, 768, 811, 900, 960, 1024 and 1360 CSS pixels, simulated 200% CSS zoom, reduced motion, focus, console and local requests. Print used emulated media and a stubbed dialog. The sage action sampled at 10.57, 8.36 and 6.60 to one against white. Visual inspection led to a fix for a wrapping pattern number and clearer feedback identifying the previous step. Screenshots show synthetic data.
- [Offline tests](../tests/offline.cjs) covered a fresh installation and upgrades from Phases 2–7. Corrupt download left the installed version usable. After successful retry and server shutdown, two cold browser starts retained the pinned Phase 7 nine-minute diagnostic including its answer, flag, current index and deadline. Submitted offline. Checked company history, new diagnostic, revision plan, Code lab trace and interview, practice, SQL guide, challenge and removal without clearing pending reviews. Observed 20 distinct cached responses per run.

### Repeat the checks

Use disposable Chrome profiles. Run `playwright-cli -s=prep8 open about:blank`, then `playwright-cli -s=prep8 run-code --filename=tests/phase8.js`. Repeat for phase7, phase6, phase5, phase4, mock-storage, phase3, phase2, storage, phase1, workspace and access in tests, then gallery and designs in output/playwright. Inspect CLI results and errors. The scripts write screenshots and modify the disposable browser profile.

Use the [existing CLI module](PHASE-2.md#browser-commands). Keep the [prior exports](PHASE-7.md#reproduction) and build the original Phase 7 commit separately with release variables unset. Place its out contents in output/phase7-baseline with starter.json at the folder root. Run `node tests/offline.cjs` once without a flag, then separately with --upgrade, --phase3, --phase4, --phase5, --phase6 and --phase7.

## Performance and costs

| Surface | Requests or files | Phase 7 bytes | Phase 8 bytes |
| --- | ---: | ---: | ---: |
| Workspace | 15 | 930,692 | 966,015 |
| Challenge | 12 | 761,178 | 778,751 |
| SQL guide | 12 | 639,689 | 644,701 |
| Starter | 28 | 1,206,057 | 1,241,380 |

The first three rows measure decoded responses. A single local #code navigation recorded loadEventEnd at 521.8 ms while other checks ran. This is a loopback observation and does not establish real-world loading speed. Pack `4216ca933763` grew by 35,323 body bytes (2.93%). Remaining capacity is 58,620 bytes and 12 files. No split required. No dependency, account, subscription or infrastructure cost added. Future hosting and transfer depend on traffic and supplier terms.

## Recovery, limitations and recommendation

Retry a failed pack update online through Offline & backup. Keep the original browser profile for a pending round. Export JSON format 1 moves committed progress, excluding drafts and the last report. For rollback, retain catalogue 8, current IDs, recipes, revisions, profile v3/v4 readers and pack validation in a compatible corrective build. Test recovery on copies. An unmodified older app may reject new IDs. Do not clear storage to downgrade.

No independent subject approval, physical phones, screen readers, native zoom, physical print, cross-engine certification, large-bank load testing or student outcomes. The traces illustrate bounded examples. The private interview timer is for rehearsal and does not survive navigation. Before public launch, check the content with independent educators and observe students applying patterns to unfamiliar problems with consent. [Phase 9](PHASE-9-BRIEF.md) proposes choosing a pattern without seeing its name first.
