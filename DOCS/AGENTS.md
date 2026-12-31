# Contributor and agent guide

Start with [Memory](MEMORY.md), [Rules](RULES.md), [Requirements](PRD.md) and [Stack](STACK.md). This file lives in DOCS at the owner's request. Tools relying on root-level instruction discovery may need an explicit reference to this file when editing app code.

## Map

- Read [Content](CONTENT.md) before editing questions or changing skill IDs. [Library](../components/Library.tsx) uses [local search and warm-up rules](../lib/discovery.ts). Scope new student styles to the workspace and guide. Use the shared primary action token.

- [app/page.tsx](../app/page.tsx) is the combined workspace. [Rounds](../components/Round.tsx), [study modes](../components/StudyModes.tsx), [workspace styles](../app/workspace.css) and [practice logic](../lib/practice.ts) implement the student flow. [The archive](../app/designs/page.tsx) lists design previews.
- The dynamic design route in `app/[design]/page.tsx` prebuilds each concept. [Studio](../components/Studio.tsx) renders the interaction and [Artwork](../components/Artwork.tsx) contains the custom illustrations.
- [Shared styles](../app/styles.css) and [direction styles](../app/directions.css) contain responsive rules. Keep the scopes independent while designs are under review.
- [Student catalogue](../lib/catalogue.ts) owns stable IDs and roles. Preserve the [legacy mapping](../lib/storage.ts) and immutable revisions. The HTML demo and design archive still use [the original bank](../prototype/bank.js). [CountUp](../components/CountUp.tsx) is vendored upstream source.
- [Challenge](../app/challenge/placement-01/Challenge.tsx) and workspace share [the study hook](../components/useStudy.ts). Reserve fresh checks before display. Never log student answers or append progress to links. [Guide](../app/sql/count-after-left-join/page.tsx) and challenge use [the same release policy](../lib/publicPages.ts). Keep release variables unset locally.
- [Architecture](ARCHITECTURE.md) describes the intended production system. Check actual imports and the [manifest](../package.json) for what exists now.

## Verification

Use [the transactional adapter](../lib/database.ts) for mutations. The localStorage keys are recovery sources. [Session transitions](../lib/session.ts), [validated imports](../lib/backup.ts) and [offline downloads](../lib/offline.ts) are separate. Preserve absolute deadlines, hint use, version checks and previously opened questions. Never put student records in the starter pack.

1. From the repository root run `npm.cmd run check`. Follow [Acceptance](ACCEPTANCE.md) for browser and manual cases. Use a separate browser profile for [workspace tests](../tests/workspace.js) because they change browser storage.
2. Serve the export locally. Check desktop and mobile preview toggles, route links, timer-free answering, notes, close, retry and company selection. The [browser script](../output/playwright/designs.js) uses Playwright CLI with the static export served on 127.0.0.1 port 4382.
3. Regenerate changed previews from the actual running app into `public/previews/` and rebuild before showing the gallery. Check the browser console and narrow-width layout.
4. Run the [Phase 1 browser checks](../tests/phase1.js) in a disposable profile. Use [the verification record](PHASE-1.md) to repeat the export and browser checks. Verify each script's result and console.
5. Follow [Phase 2 checks](PHASE-2.md) for the storage and continuity browser scripts and the persistent cold restart. Run the static export via the npm build script so the manifest and worker are present.
6. Repeat [Phase 3 checks](PHASE-3.md) including the upgrade from a separate earlier export. Record decisions and remaining limitations in [Memory](MEMORY.md). Preserve shared interactions across modes.

7. For [Phase 4](PHASE-4.md) changes, run [the mock walkthrough](../tests/phase4.js), [conflict and clock checks](../tests/mock-storage.js), and the offline test with a separate Phase 3 build. Keep mock transitions inside the existing profile transaction.

8. Follow [Phase 5](PHASE-5.md) for [coverage tests](../tests/phase5.test.mts), [browser rotation](../tests/phase5.js) and a real Phase 4 offline upgrade. Preserve the starter budget, pinning and ordered exposures. Consult [company evidence](COMPANY-PREP.md) before adding employer paths.

9. Read [the source ledger](COMPANY-PREP.md) and [Phase 6](PHASE-6.md) before changing Companies. Preserve [issued round definitions](../lib/recipes.ts) and old mock plans. Test search, history, rubrics and a timed round via [the company walkthrough](../tests/phase6.js). Add `node tests/offline.cjs --phase5` to previous upgrade checks.

10. For [Phase 7](PHASE-7.md) run the [diagnostic and revision walkthrough](../tests/phase7.js) plus prior checks. Exercise `node tests/offline.cjs --phase6` against a real Phase 6 export. Keep the CLI script a single function expression without a leading or trailing semicolon.

11. For [Phase 8](PHASE-8.md) run [trace fixtures](../tests/phase8.test.mts), [the lab walkthrough](../tests/phase8.js), prior scripts and `node tests/offline.cjs --phase7`. Capture the actual current export before changing the catalogue. Keep trace examples independent of the held-back questions. Test the planner from every starting offset.

12. Follow [the curriculum contract](CURRICULUM.md), [Phase 9](PHASE-9.md) and [the mixed walkthrough](../tests/phase9.js). Use [independent fixtures](../tests/phase9.test.mts), preserve the original ten recipe definitions and test the Phase 8 Sequence practice upgrade with `node tests/offline.cjs --phase8`. Keep all earlier offline cases.

13. Before changing graded subject content read [OOP coverage](OOP.md) and [Phase 10](PHASE-10.md). Keep immutable files LF-only, revision-specific and hash pinned. Run `npm.cmd run check` to hydrate and validate the complete bank. For individual Node tests use `node --import ./scripts/validate.mjs --test tests/phase10.test.mts`. Repeat the [browser checks](../tests/phase10.js), Java fixtures and offline runs including --phase9. Keep the Phase 10 export for the next upgrade.

14. For [Phase 11](PHASE-11.md), read the [DBMS ledger](DBMS.md), then run the Node 24 suite, [SQL fixtures](../tests/sql.test.mts), [DBMS walkthrough](../tests/phase11.js) and earlier browser scripts. Keep the installed starter compatible with the previous OOP draft. Include --phase10 in the offline matrix. Before Phase 12 preserve a verified Phase 11 export under output/phase11-baseline. Never execute student input.

15. For [Phase 12](PHASE-12.md), use the [OS ledger](OS.md), [trace fixtures](../tests/os-traces.test.mts), [form tests](../tests/phase12.test.mts) and [walkthrough](../tests/phase12.js). Include --phase11 in offline checks. Save a verified output/phase12-baseline before new work. Phase 12 used all 40 starter entries. Keep the existing byte and file caps, verify every forecast page and preserve active drafts before changing downloads.

16. For [Phase 13](PHASE-13.md), read the [Networks ledger](NETWORKS.md). Run [deterministic models](../tests/networks.test.mts), [form checks](../tests/phase13.test.mts), [browser walkthrough](../tests/phase13.js) and all prior checks. Verify the app shell and each subject independently. Add --phase12 to the offline matrix. Preserve the verified Phase 13 export at output/phase13-baseline before the next milestone. Never probe a live network or run student code.

17. For [Phase 14](PHASE-14.md), check the [Java key and reference ledger](JAVA.md), [forms](../tests/phase14.test.mts) and [walkthrough](../tests/phase14.js). Run the positive and diagnostic compiler fixtures separately as documented. Keep learner input inert. Include --phase13 with only Networks installed in the offline matrix.
18. For [Phase 15](PHASE-15.md), follow the [Python ledger](PYTHON.md), run `python -I -B tests/python_cases.py` on GIL-enabled CPython 3.14 and include the [browser flow](../tests/phase15.js). Run --phase14 with Java and Networks. Preserve an unchanged verified output/phase15-baseline before Phase 16.

## Milestone handoff

The owner wants a copy-ready next-step master prompt at the end of every Prep-verse milestone. Keep [the current brief](NEXT-PROMPT.md) aligned with verified progress, open issues, cost constraints and acceptance checks. Ask only for information or authorisation that materially blocks the next step. A proposed future prompt is not an instruction to start that work in the current turn.
