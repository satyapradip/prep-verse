# Phase 5 · Deeper practice and varied mocks

30 December 2026 IST · [Archived brief](PHASE-5-BRIEF.md) · [Acceptance](ACCEPTANCE.md) · [Next brief](PHASE-6-BRIEF.md)

## Try the build

From the project root with Node 24, run the following commands in PowerShell. The second command starts a local server if one is not already running.

~~~powershell
npm.cmd run check
python -m http.server 4382 --bind 127.0.0.1 --directory out
~~~

1. Open [Practice](http://127.0.0.1:4382/#practice) in a disposable profile. Filter to [DSA](Coverage-dsa.png) to see two goals and ten unseen prompts. Open SQL, answer incorrectly and leave the set. The [next recommendation](Personalised-practice.png) explains why another example would help.
2. Visit all five SQL items. Opening an item consumes freshness even without submitting. [Repeat or broaden the search](Coverage-exhausted.png). A correct public answer cannot clear Review.
3. Open [Build a mock](http://127.0.0.1:4382/#mock), choose Custom, SQL and two questions. Inspect [the repeat notice and goals](Mock-repeat.png). Start and revisit a flagged item. Use Resume later to access Offline & backup and keep the original deadline. Restore a backup only after resolving the draft.
4. Compare [the full library](Library.png), [phone question](New-question-phone.png), [builder](Mock-builder.png) and [private report](Mock-report.png).

## Curriculum and selection

The [Phase 4 baseline](PHASE-4.md) passed 35 tests. The original 12 skills had two public and two delayed examples each. Added 48 original scenarios with worked answers, first steps and three misconception explanations each. The [ledger](CONTENT.md) records checks and IDs. The original content digests, older os.order revision, challenge and v1 mapping remain covered.

| Subject grouping | Skills per subject | Public per subject | Reserved per subject |
| --- | ---: | ---: | ---: |
| SQL, DBMS, OS, Networks, JavaScript, OOP, Java, Python | 1 | 5 | 3 |
| Aptitude, DSA | 2 | 10 | 6 |
| All ten subjects combined | 12 | 60 | 36 |

[Selection](../lib/coverage.ts) prioritises unseen IDs and balances subject and skill coverage. An exhausted subject may be omitted while other subjects have new questions. The builder explains omissions, repeats and shortened rounds before the start transaction pins the selection. Recommendations use observed attempts within the filter. Skips and unanswered questions cannot produce an error diagnosis. Earlier profiles may gain a third fresh review without a reset or bypass of the 24-hour delay. See [architecture](ARCHITECTURE.md).

## QA record

- Final `npm.cmd run check` passed 51 tests including 16 [new tests](../tests/phase5.test.mts), type checking, the production build and export checks on 12 HTML files. No approved indexing URLs. Node emitted a module-type warning during direct TypeScript execution. Nothing was deployed.
- Automated checks covered all 96 active questions, 288 distractor explanations, 12 goals, SQLite scenarios, JavaScript closures, model and reasoning checks, arithmetic and search boundaries, old revisions, deliberate failures, backup and undo. Two fresh mixed 24-item mocks had no overlap. The next plan used the last 12 unseen examples before repeats. Tests preserve review-only boundaries.
- All 11 browser scripts passed on loopback in Chrome 159.0.8154.113 using synthetic profiles. Use the [Phase 4 browser instructions](PHASE-4.md) for the previous ten scripts, then run `playwright-cli -s=prep-phase4 run-code --filename=tests/phase5.js` in the same disposable session. Inspect each result, including error text. Scripts modify local progress.
- [The new walkthrough](../tests/phase5.js) saw five distinct SQL IDs before repeat practice. The overall unseen count fell to 55. Two familiar two-question mock plans were disjoint. Only one submitted wrong answer became an attempt. The [mock walkthrough](../tests/phase4.js) now fits five of eight requested SQL items. A 24-item mixed preview after seven exposures showed zero repeats. Conflict and clock tests included a failed write, stale tab, simultaneous expiry and expiry on reload. Earlier scripts exercised all eight sections, the five design studies, sharing cancellation, the SQL guide without JavaScript, old storage and recovery.
- Checked 320, 390, 768 and 1360 CSS pixel widths, keyboard choice and disclosure controls, restored search focus, print media, reduced motion and simulated 200% CSS zoom. Measured white-on-sage contrast at three gradient points was 10.57, 8.36 and 6.60 to one. No unexpected browser errors were reported.
- [Persistent Chrome checks](../tests/offline.cjs) passed for fresh install and upgrades from Phases 2, 3 and 4. All four retained the original cache after a damaged update, installed the verified pack on retry, passed stopped-server cold restarts, observed 19 distinct cached response URLs and removed the pack while retaining progress. The Phase 4 path opened a real timed mock on the old build, saved a choice and flag, advanced to question two and paused. A failed update reopened the original offline pack. Retry and cold restart preserved the draft including order, answers, index and deadline. Submission and navigation to Practice, challenge and guide worked offline.
- Reproduce with separate exports of `2cc48b3`, `0b5758e` and `5d96c81` copied into ignored `output/phase2-baseline`, `output/phase3-baseline` and `output/phase4-baseline` respectively. Put each starter.json directly at its baseline root. Use [the existing Playwright module](PHASE-2.md#browser-commands) and run `node tests/offline.cjs` once without flags and once each with `--upgrade`, `--phase3` and `--phase4`.

## Size and cost

Decoded navigation bytes from cold local runs and manifest body bytes for the starter. Request counts and file count were unchanged.

| Surface | Requests or files | Phase 4 bytes | Phase 5 bytes |
| --- | ---: | ---: | ---: |
| Workspace | 15 | 820,274 | 851,719 |
| Challenge | 12 | 684,922 | 713,479 |
| SQL guide | 12 | 631,712 | 632,824 |
| Offline starter | 28 | 1,095,639 | 1,127,084 |

Starter `1d9759e478ef` grew by 31,445 bytes (2.87%). A single pack stays within 40 files and 1,300,000 bytes. No additional dependency, account, tracker, paid service or hosting charge. Future traffic and hosting costs depend on actual use.

## Recovery, limitations and recommendation

- Leave installed packs intact during an interrupted update. Reconnect, close stale tabs and retry Offline & backup. Timers continue while away. Keep the original browser profile for unfinished work. JSON format 1 carries committed progress, excluding drafts and reports. Undo preserves exposures. Never reset a profile as a migration step.
- For code rollback retain catalogue 5 and its reader including every new ID and revision, v3/v4 profile support and cache validation. An unmodified Phase 4 reader cannot interpret new IDs. Revert the affected interaction in a compatible build, rerun upgrade and rollback checks on copies and replace the pack only after validation.
- Three reserved checks per skill are finite. Static answers can be inspected. No supervised testing claim. Java examples were checked by reasoning without a compiler. Native Python checks were separate from the automated model. Independent subject review, assistive technology, physical phones, native zoom, other browser engines and student learning outcomes remain open.
- Pilot the repeat and recovery flows with consent before launch. [Phase 6](PHASE-6-BRIEF.md) should prioritise [verified company-specific evidence](COMPANY-PREP.md) and clearly labelled original rehearsals.
