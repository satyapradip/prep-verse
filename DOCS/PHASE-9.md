# Phase 9 · Choosing an approach and practising by subject

31 December 2026 IST · [Archived brief](PHASE-9-BRIEF.md) · [Subject map](CURRICULUM.md) · [Acceptance](ACCEPTANCE.md) · [Next prompt](PHASE-10-BRIEF.md)

## Local walkthrough

From the project root with Node 24, run these commands. Skip serving if the local preview is already running.

~~~powershell
npm.cmd run check
python -m http.server 4382 --bind 127.0.0.1 --directory out
~~~

1. Open [Code lab](http://127.0.0.1:4382/#code) and select Choose a pattern. Pick untimed or 90 seconds each. Read the [problem](Study-decision.png), decide which constraint drives the answer, pick a method and justify it. Use two hints if needed. [Phone](Study-decision-phone.png).
2. Review the [counterexample](Study-solution.png), retry untimed or trace the method. Try the new [monotonic stack](Study-mono.png), queues and stacks, including Boundary and Empty. Switch to Interview for the spoken task. Only a deliberate graded action creates progress.
3. Open [Subject sets](http://127.0.0.1:4382/#sets). Pick OOP and a level for 40 questions, or select Inheritance for seven. Choose a term for a four-question drill. Retry marked decisions before leaving. [Desktop](Study-subjects.png) · [Mobile](Study-subjects-phone.png). See [the scope and limits](CURRICULUM.md).
4. In [Subject notes](http://127.0.0.1:4382/#notes), search OOP for diamond. [Inspect the note](Study-notes.png), print the selection or start its drill. Quick revision still contains the short rules for graded skills.
5. In [Practice](http://127.0.0.1:4382/#practice), use Graded topics for recorded attempts and By company for the directory. Try the original Data structures or Event streams mocks. No hiring claim or source date changed. Review prioritises independent checks after 24 hours. Planner’s days 2–10 cover all 26 skills.

## Verification

- Baseline `3288bc19ed5cb6be4b45d7086c2069ed02a827a5` passed 76 tests. Captured the real pre-edit Phase 8 export under ignored output/phase8-baseline. The manifest was catalogue 8, 28 files and 1,241,380 bytes.
- Final `npm.cmd run check` passed 84 tests, strict TypeScript, production build, offline budget and static export checks. 12 HTML files, zero approved indexing URLs. Node still emits a module-type warning when executing TypeScript directly.
- [Tests](../tests/phase9.test.mts) pin the earlier 184 graded entries and ten company recipes, verify the 24 new keys and exercise the new trace frames against 1,092 nonempty short arrays. [All eight traces](../tests/phase8.test.mts) matched independent results for 3,906 arrays of lengths 0–5 plus authored examples and limit cases. Planner coverage ran for 26 starting days on each of three tracks and with three due checks occupying today. Existing tests cover history exhaustion, saved revisions, XP, delayed Review, JSON merge, undo, clock changes and conflicts.
- Fifteen Playwright CLI scripts passed on Windows in headless Chrome 159.0.8154.113. [Mixed and subject walkthrough](../tests/phase9.js) covered every shuffled problem, accessible labels, hints, timed expiry, missing answers, retry, reveal, navigation to trace and graded practice. Checked all seven subjects, four levels, a complete 40-question OOP round, retry, chapter and topic drills, filtered print and unchanged profile data. Opened both new company mocks. [Expanded lab checks](../tests/phase8.js) covered 24 trace combinations and eight interviews. Other scripts exercised diagnostics, grading, takeover, failed writes, sharing and earlier design studies.
- Checked widths 320, 390, 768, 811, 900, 960, 1024 and 1360 CSS pixels on the new study surfaces. Tested keyboard entry, focus, emulated print and reduced motion, 200% CSS zoom, console and request errors. White text on the sage gradient measured 10.57, 8.36 and 6.60 to one at three positions. Screenshots use synthetic profiles. Native print calls were stubbed.
- [Eight cold-start runs](../tests/offline.cjs) passed for fresh installation and upgrades from Phases 2–8. The Phase 8 export pinned the nine-minute Amazon Sequence practice mock with a saved choice and flag on the first slot, positioned at question two. A corrupt update retained the installed cache. After retry and server shutdown, two cold restarts preserved the entire draft. Submitted offline. The full profile was unchanged after reloading the report, with exactly two lifetime attempts in this fixture and one outstanding review. Checked offline recognition, subject sets, notes, earlier routes and pack removal. Observed 21 distinct cached response URLs in the Phase 8 upgrade and 20 in each other run.
- One initial upgrade fixture answered both items correctly while expecting a pending review. Corrected the fixture to deliberately miss the mock item and verify exact history. Also fixed regenerated subject objects allowing a duplicate answer by comparing terms. Unit checks exclude the correct term from alternatives on every card. Browser checks require four unique choices across the full beginner set.

### Reproduce

Serve out at the local address above. Use a disposable Playwright CLI session and run `playwright-cli -s=prep9 open about:blank`, then `playwright-cli -s=prep9 run-code --filename=tests/phase9.js`. Repeat for the [14 previous scripts](PHASE-8.md#repeat-the-checks). Inspect the CLI results, including errors. Scripts write local screenshots.

Use [the CLI module](PHASE-2.md#browser-commands) and keep [earlier exports](PHASE-8.md#repeat-the-checks). Build the original Phase 8 commit separately with release variables unset and copy out into output/phase8-baseline with starter.json at the folder root. Run `node tests/offline.cjs` once without flags, then separately with --upgrade, --phase3, --phase4, --phase5, --phase6, --phase7 and --phase8.

## Performance and cost

| Surface | Phase 9 requests or files | Phase 8 bytes | Phase 9 bytes |
| --- | ---: | ---: | ---: |
| Workspace | 15 | 966,015 | 1,048,287 |
| Challenge | 12 | 778,751 | 789,678 |
| SQL guide | 12 | 644,701 | 643,444 |
| Starter | 22 | 1,241,380 | 1,241,192 |

Route sizes are decoded loopback responses. Two local #code navigations reported loadEventEnd at 424 and 133.5 ms while other tests ran. These are individual observations. The workspace grew by 82,272 bytes. The first full starter measured 1,326,685 bytes and failed the budget check. Restricting the two display fonts to their local Latin files retained all study content and the complete DM Sans body face. Other display characters can use fallback fonts. Catalogue 9 pack `09621f03e948` leaves 58,808 bytes and 18 files of headroom. No extra downloads, new dependency, service, billing resource or deployment. Hosting and bandwidth remain unpriced until a provider and traffic are confirmed.

## Limits and recovery

Content has technical fixtures, with independent subject review outstanding. The seven-subject library reuses 40 cards per subject across four different exercises. There are 208 graded questions overall. Temporary practice answers and self-ratings disappear on exit and never earn XP. No verified prediction of exam frequency, learner outcome, physical print, native zoom, physical phones, screen readers, cross-engine support or large-bank throughput.

Retry interrupted updates through Offline & backup while online. Preserve the browser profile for drafts. Backup format 1 transfers committed study progress. A corrective rollback must preserve catalogue 9 IDs, old revisions, recipes, profile v3/v4 and pack compatibility. Test on a copy. An earlier unmodified app can reject newer content. Keep previous caches until replacement verification succeeds. Prioritise original OOP assessment forms and delivery measurement in [Phase 10](PHASE-10-BRIEF.md).
