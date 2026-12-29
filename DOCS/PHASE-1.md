# Phase 1 verification · 29 December 2026

[Original brief](PHASE-1-BRIEF.md) · [Acceptance](ACCEPTANCE.md) · [Architecture](ARCHITECTURE.md) · [Two-group pilot](LAUNCH.md#two-group-script) · [Phase 2](PHASE-2.md)

## Walkthrough

Use the exported app on loopback port 4382. Start in [Sprints](http://127.0.0.1:4382/), then open [Placement challenge 01](http://127.0.0.1:4382/challenge/placement-01/). Keep it untimed or choose 60 or 90 seconds per question. Use a hint, answer and read the feedback. Finish the set. Copy the invitation and open it in a separate clean profile on the same device. A local URL does not reach classmates on other devices.

Go back to the original profile and open Review. Early practice keeps the review pending. Wait 24 hours after the last missed, assisted or late submission to open a fresh check. Return on the same origin and browser. An independent success clears that topic. Leaving the question uses one exposure. Once both checks are gone, the queue offers repeat practice without recovery credit.

Open [Notes and the SQL example](http://127.0.0.1:4382/sql/count-after-left-join/). Change Pine's ticket count from zero to three and compare the grouped counts. Print the revision note or follow the practice link.

| Screen | Capture |
| --- | --- |
| Workspace | [Desktop](Workspace-1360.png) · [Phone](Workspace-390.png) |
| Challenge | [Desktop](Challenge.png) · [Phone](Challenge-phone.png) |
| After submission | [Spoiler-free result](Challenge-result.png) · [Review queue](Challenge-review.png) |
| SQL guide | [Desktop](SQL-guide.png) · [Phone](SQL-phone.png) |

The result and queue screenshots show a scripted disposable test session. No learner outcomes have been collected.

## Content evidence

All 20 items in [the catalogue](../lib/catalogue.ts) are revision 1. Each row has two original public prompts mapped to their earlier variants and two new reserved follow-ups. Technical checks passed. Independent editorial approval is pending for all five rows.

| Skill | Public suffixes | Reserved suffixes | Checks |
| --- | --- | --- | --- |
| sql | club, deliveries | attendance, repairs | In-memory SQLite joins, filters and grouped guide outputs for zero through three tickets |
| aptitude | price, discount | audience, bandwidth | Factor, reversal and time comparisons |
| dsa | discard, stall | threshold, cutoff | Boundary updates, two-element progress and lower-bound trace |
| js | binding, loop | factory, snapshot | Trusted closure examples with expected values |
| os | order, release | printer, cycle | Explicit conceptual answer assertions. A human reviewer still needs to examine the reasoning and ambiguity. |

For a correction, record the ID, revision, ambiguity, expected output and a minimal example. Verify the change with a regression test and a second reader. Preserve old scoring evidence. Never silently reassign an ID or change a live challenge in place. No anonymous learner code runs.

## Reproduction and results

1. On Node 24 run `npm.cmd run check` at the project root. All 15 tests passed, strict TypeScript passed, Next.js exported and the [HTML checker](../tests/export.mjs) inspected 12 HTML files. Normal preview contained zero indexable routes. Node emitted warnings about experimental SQLite and module type detection during testing.
2. In a disposable PowerShell process only, set `PREPVERSE_RELEASE` to `production`, `PREPVERSE_ORIGIN` to the reserved fixture `https://example.test` and `PREPVERSE_APPROVED` to `guide,challenge`. Run `npm.cmd run build` and `node tests/export.mjs` there. Two approved URLs matched canonicals and sitemap entries. All other HTML stayed noindex. The tests also exercised a single approval, missing settings and invalid origins. Never publish this fixture. In the ordinary shell rebuild with `npm.cmd run check` to restore the empty sitemap and noindex preview.
3. Serve `out/` locally with `python -m http.server 4382 --bind 127.0.0.1 --directory out`. Open a disposable Playwright CLI session. The following checks replace and reset local study data. Use a separate profile from any student and inspect each returned result.

~~~powershell
playwright-cli -s=prep-phase1 open about:blank
playwright-cli -s=prep-phase1 run-code --filename=tests/phase1.js
playwright-cli -s=prep-phase1 run-code --filename=tests/workspace.js
playwright-cli -s=prep-phase1 run-code --filename=tests/access.js
playwright-cli -s=prep-phase1 run-code --filename=output/playwright/gallery.js
playwright-cli -s=prep-phase1 run-code --filename=output/playwright/designs.js
~~~

- Chrome 159.0.8154.113 on Windows passed the [challenge and guide checks](../tests/phase1.js) with no recorded console errors. The recipient started with empty storage, saw identical prompts and ended with only their own three attempts. Browser stubs captured link-only and opt-in text, rejected clipboard writes and simulated share cancellation on an intercepted HTTPS origin served entirely from loopback. No actual external delivery or OS share sheet was tested.
- Verified 320 px challenge entry, phone and desktop captures, Review layout at 200% CSS zoom, reduced motion, blocked storage reads, failed exposure writes, abandoned fresh checks, exhausted repeats and navigation to Review. Guide checked with JS disabled, changed counts and print styles. Network checks observed only local responses. A fresh context recorded 12 entries and 612,368 decoded bytes for the challenge including 501,135 script bytes. The guide had 12 entries and 616,421 decoded bytes including 464,991 script bytes. These are browser resource measurements on loopback. They do not predict compressed transfer size or mobile latency.
- Workspace and access scripts returned PASS. Gallery and all five concept results returned empty error lists. Coverage includes keyboard selection, print visibility, timed expiry, simulated 24-hour delay, saved target, reset and corrupt data. No physical phone, screen-reader audit or real-time student follow-up has been completed.

## Release status and rollback

This record describes Phase 1. The [Phase 2 brief](PHASE-2-BRIEF.md) follows it. Phase 1 used local data and static assets. Noindex controls discovery only. A static bundle cannot keep answer keys secret. XP reflects the last 500 attempts.

If grading or migration regresses, stop distributing that artifact, preserve both storage keys and restore the last verified static build. Older builds only see the original v1 snapshot. Avoid studying on divergent versions. Recover newer progress using a compatible validated reader. Never rewrite a newer record from the older snapshot automatically.
