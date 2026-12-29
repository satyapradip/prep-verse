# Phase 2 archived brief · Protect progress and practise offline

[Evidence](PHASE-2.md) · [Current prompt](NEXT-PROMPT.md)

~~~text
Start Phase 2 of Prepverse in D:\Prep-verse. Build, verify and document the milestone end to end. Read DOCS/AGENTS.md, RULES.md, MEMORY.md, PRD.md, PRODUCT.md, STACK.md, ARCHITECTURE.md, DESIGN.md, ACCEPTANCE.md, LAUNCH.md and PHASE-1.md. Inspect the actual app and run npm.cmd run check before editing. Preserve existing user work, all eight sections, the combined design, challenge, SQL guide, /designs/ archive and original HTML demo.

Goal. A student can start a timed question, lose connectivity or close the browser, resume honestly, keep a 24-hour review valid and recover their progress on another device using a private backup. Keep guest practice free, static and local-first. Ask only about genuine blockers.

1. Use a small transactional IndexedDB adapter. Consider Dexie only if the maintenance benefit justifies its size and license. Support v1 and v2 migration with validated reads, atomic commits, readback checks, repeated startup and preserved recovery copies. Handle permission, quota, blocked upgrades, corrupted or future data and interrupted migration visibly. Never silently reset or overwrite unreadable data. Keep reset scoped and confirmed.

2. Prevent lost updates across tabs. Use unique submission IDs, transactional exposure reservation, conflict handling and visible refresh or takeover choices for active sessions. Preserve the selected target, timestamped history, XP cap, pending reviews and all seen IDs beyond the 500-attempt window. No double credit, stale resurrection after reset or duplicate fresh checks.

3. Restore unfinished sets across reloads. Save the original item IDs and revisions, order, choices, progress, hint use, absolute deadline and first graded outcome. Offer resume or deliberate discard. Closing or discarding an opened reserved item cannot make it new. Resuming the same attempt cannot reset a timer or hide a hint. Explain timeouts, expired content, unexpected clock changes and exhausted checks. Keep the fixed share link free of session data.

4. Provide local JSON export, validated import preview, explicit restore confirmation and safe rollback. Explain privacy and what is included. Reject oversized, malformed, duplicate, unsupported, conflicting and unknown records before mutation. Test export to a second clean profile, repeat import, cancellation, failed writes and reset. Resolve conflicts explicitly and preserve previously seen checks across restore.

5. Add a voluntary offline starter download for the workspace, five skills, guide and fixed challenge. Show size, readiness, version, update, retry and removal. Use versioned same-origin caches for necessary static assets only. Verify completeness before activation and retain a usable previous version on failed update. Keep study data separate from caches. Test real offline navigation and cold restart in a disposable persistent browser profile. Preserve JS-free guide readability, noindex defaults, canonical approval gates and private result sharing. Never install stale service workers during development.

6. Preserve Next.js static export, strict TypeScript, local assets, keyboard use, responsive layout and reduced motion. No public deployment, external messages, paid services, analytics, accounts, AI APIs or arbitrary code execution. Keep the scope focused on continuity. Independent editorial approval still requires a real reviewer.

7. Run npm.cmd run check, existing Playwright checks and new migration, multi-tab, storage failure, offline update, resume and backup tests on loopback. Test mobile and desktop, timed and untimed, delayed and assisted cases, denied storage, failure recovery, print and console/network errors. Measure cached bytes and requests. Fix regressions. Document any browser limitations and what remains unverified.

Update relevant DOCS files, acceptance evidence, screenshots, local run and rollback steps and MEMORY.md. Replace DOCS/NEXT-PROMPT.md with an evidence-based Phase 3 brief. Show the working local implementation, actual test results, limitations and recommendations. Finish with a copy-ready Phase 3 master prompt.
~~~
