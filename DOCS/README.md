# Prep-verse · Product and build plan

**Help a student go from “I know this” to “I can explain it and solve a new version on the clock.”**

## Combined student workspace

[Phase 15 evidence](PHASE-15.md) · [Python matrix](PYTHON.md) · [Python 3.14 practice](http://127.0.0.1:4382/#python) · [Python notes](http://127.0.0.1:4382/#python-notes) · [Six downloads](Python-packs.png)

[Phase 14 evidence](PHASE-14.md) · [Java answer matrix](JAVA.md) · [Java 21 practice](http://127.0.0.1:4382/#java) · [Java notes](http://127.0.0.1:4382/#java-notes) · [Five downloads](Java-packs.png)

[Phase 13 evidence](PHASE-13.md) · [Networks matrix](NETWORKS.md) · [Practice](http://127.0.0.1:4382/#networks) · [Notes](http://127.0.0.1:4382/#networks-notes) · [Subject downloads](Networks-packs.png)

[Phase 12 evidence](PHASE-12.md) · [OS matrix](OS.md) · [OS assessments](http://127.0.0.1:4382/#os) · [OS notes](http://127.0.0.1:4382/#os-notes)

[Phase 11 evidence](PHASE-11.md) · [DBMS matrix](DBMS.md) · [DBMS assessments](http://127.0.0.1:4382/#dbms) · [DBMS notes](http://127.0.0.1:4382/#dbms-notes)

[Phase 10 evidence](PHASE-10.md) · [OOP matrix](OOP.md) · [Authoring](CONTENT.md) · [Phase 16 master prompt](NEXT-PROMPT.md) · [Two-group script](LAUNCH.md#two-group-script)

Try the [placement diagnostic](http://127.0.0.1:4382/#diagnostic) in Sprints. See [area results](Diagnostic-report.png), then open your [revision plan](http://127.0.0.1:4382/#revision) from Planner. [Phone](Diagnostic-phone.png) · [Print preview](Diagnostic-print.png)

Open [Practice by subject](http://127.0.0.1:4382/#sets) or [searchable Notes](http://127.0.0.1:4382/#notes). Choose a topic drill, a chapter or a 40-question subject set. [Curriculum and scoring boundaries](CURRICULUM.md) · [Graded OOP forms](OOP-sets.png) · [Phone](OOP-sets-phone.png) · [Report](OOP-report.png)

Try [Choose a pattern](Study-decision.png) from Code lab for a mixed problem with no topic label. Try [Code lab](http://127.0.0.1:4382/#code). Predict a move, compare the state, then explain an interview problem aloud and print your self-check. [Trace](Lab-trace.png) · [Mobile](Lab-phone.png) · [Rubric](Lab-print.png)

Open [Companies](http://127.0.0.1:4382/#companies) and search for TCS, Infosys, Amazon or PostHog. Choose **Mocks**, **Rehearse** or **History**. [Directory](Company-hub.png) · [India hiring drill](Company-tcs.png) · [Source ledger](COMPANY-PREP.md)

[Build a mock](http://127.0.0.1:4382/#mock) from Sprints or Planner. Choose placement, backend developer or custom subjects. Check the coverage and repeat count. Try a flag, skip and return before you submit. [Builder](Mock-builder.png) · [Phone exam](Mock-exam-phone.png) · [Private report](Mock-report.png)

For offline practice, run `npm.cmd run check` then `python -m http.server 4382 --bind 127.0.0.1 --directory out`. Open [the static app](http://127.0.0.1:4382/). Choose **Offline & backup** at the bottom of the workspace. Wait for **Ready offline**, then select the required graded subjects under **Subject packs**. Verify **Saved offline** for each before disconnecting. Keep using the same profile, hostname and port. Offline installation is disabled in development.

[Saved set](Resume-set.png) · [Offline pack](Offline-ready.png) · [Restore on mobile](Restore-phone.png) · [Earlier milestone](PHASE-1.md)

[Design decision](DESIGN.md) · [Acceptance checks](ACCEPTANCE.md) · [Product requirements](PRD.md) · [Stack decision](STACK.md) · [Rules](RULES.md) · [Agent guide](AGENTS.md) · [Project memory](MEMORY.md)

Run `npm ci` and `npm run dev` from the project root, then open [the student workspace](http://localhost:3000/). The app combines the five selected concepts in one interface. Start a mix, use a hint and check Review. Submitted progress stays in this browser. The [original studies](http://localhost:3000/designs/) use sample data.

Try [Placement challenge 01](http://localhost:3000/challenge/placement-01/) from Sprints or the [interactive SQL guide](http://localhost:3000/sql/count-after-left-join/) from Notes. Both routes are local previews. Search [Practice](Library.png) for CN or OOPS. The library covers 65 skills across 12 subjects, with at least five public practice examples and three reserved checks per skill. See [coverage](Coverage-dsa.png) and [repeated rounds](Mock-repeat.png).

[Phone screenshot](Workspace-390.png) · [Challenge](Challenge.png) · [Result](Challenge-result.png) · [Guide](SQL-guide.png)

![Unified practice dashboard](Workspace-1360.png)

Start with a student in India who has a placement round in two weeks, a phone on the way to college and occasional access to a laptop. They have already studied. The product should help them decide what to do with the next 15 minutes. This audience and timeframe are a starting hypothesis.

| Open | What you get |
| --- | --- |
| [Interactive design prototype](../prototype/index.html) | Open the file in a browser. Try **I'm stuck**, finish three prompts, then replay a weak topic and check Quick notes. No install, account or network required. |
| [Product and curriculum](PRODUCT.md) | Student journey, screen design, sample session, practice formats, subject roadmap, company packs and rewards |
| [Engineering blueprint](ARCHITECTURE.md) | Adaptive scheduling, content contracts, offline storage, code execution, optional AI, AWS limits and release checks |
| [Launch and discovery](LAUNCH.md) | Competitive positioning, first six public pages, campus pilot, success criteria and search strategy |

The prototype is a design experiment. It uses a small local question bank, a simplified review queue and browser storage. It has no production accounts, code execution, analytics or deployment. File storage may be temporary or unavailable in some browsers. The rest of this plan describes proposed work.

![Desktop practice question with a hint button, optional timer and three-topic plan](../output/playwright/desktop.png)

[View the phone layout](../output/playwright/mobile.png)

## The first bet

Two people miss a timed SQL question. One can solve it without the timer. The other still counts the wrong rows. The first needs another timed start. The second needs a tiny example of what a left join produces. Giving both a long SQL course wastes their time.

Build a short practice session that separates those cases. Record whether a person needed help, how they got unstuck and what happened on a fresh example tomorrow. Show that evidence in plain language. Reward solving the new version independently. Keep this whole loop free.

## Release order

Indicative schedule for one full-time builder with part-time technical review. Ship on the exit checks below. If authoring takes longer, reduce the number of topics before reducing review quality.

| Window | Deliverable | Exit check |
| --- | --- | --- |
| Days 1–3 | Watch five students use the prototype, including one on a small phone and one doing a spoken answer. Ask for one recent moment they went blank. | At least four start unaided, find help and can say what to practise next. Revise confusing parts first. |
| Weeks 1–2 | Build one production path for SQL joins and counting. Add local attempts, a fresh follow-up, notes, timing and backup. | A guest completes the whole cycle across two days, including an offline restart and a restore. |
| Weeks 3–4 | Expand to 12 skills, 48 original prompts and 12 short notes. Add a paper sheet, spoken rubric and configurable round builder. | Every skill has four checked variants. Withhold a fresh problem for a delayed check. Every scoring rule has tests. |
| Weeks 5–6 | Pilot with 30 students. Add a short mixed mock, mobile fixes and last-minute review. Publish the first six guides after naming and hosting checks. | Measure delayed performance and report denominators. Resolve lost data, grading and keyboard issues before wider promotion. |
| Weeks 7–10 | Pilot browser SQL execution and one coding language. Grow the weakest content areas and test two sourced company guides. | Reproduce solutions on low-end devices. Disable execution if isolation, device or transfer budgets fail. Show gaps in pack coverage. |
| After evidence | Add more languages and subjects, optional account sync, local-language explanations and peer practice. | Prioritise requests from returning students. Each new runtime, account feature or paid dependency gets its own cost and safety review. |

### Original engineering backlog

The [verification record](PHASE-3.md) covers the sage-green redesign, expanded library and offline upgrades. The [mock milestone](PHASE-4.md) adds configurable rehearsal. [Phase 5](PHASE-5.md) adds deeper practice and rotation. [Phase 6](PHASE-6.md) adds company paths. [Phase 7](PHASE-7.md) adds placement foundations and printable revision. [Phase 8](PHASE-8.md) adds DSA traces, interviews and a two-week planner. [Phase 9](PHASE-9.md) adds mixed recognition, subject sets and short notes. [Phase 10](PHASE-10.md) adds an assessed OOP curriculum. [Phase 11](PHASE-11.md) adds DBMS with SQL. [Phase 12](PHASE-12.md) adds Operating Systems. [Phase 13](PHASE-13.md) adds Computer Networks and separate offline subject downloads. [Phase 14](PHASE-14.md) adds Java 21. [Phase 15](PHASE-15.md) adds Python 3.14. The [next milestone](NEXT-PROMPT.md) proposes DSA. Public release requires a separate decision.

1. **Content** — define a skill, four variants, answer keys, hint, runnable fixture, short note and editorial review record for counting after a left join. Fail the build on broken references or wrong outputs.
2. **Practice** — render a guest question immediately. Support keyboard, touch, untimed, optional clock, stuck, hint and first submission. Freeze the first result on refresh.
3. **Feedback** — explain one specific error, allow a cause correction and give one next action. Save the attempt and review date together.
4. **Review** — prioritise the next eligible unseen variant. Show timing and accuracy separately. Test repeated answers, clock changes, assistance and an empty queue.
5. **Continuity** — allow pack download, offline relaunch, export, validation, restore and delete. Warn about device-only history.
6. **Distribution** — render the same example in indexable HTML and print CSS. Validate the preview build, then approve the public identity and publish on Amplify Basic.

### Product boundaries

- Keep core practice, mocks, explanations, weak-topic review, backup and notes free. Do not require an AI key or a university email.
- No live-assessment assistance, leaked papers, copied problem banks, public scores by default or hiring guarantees.
- Reserve time for correctness and student interviews before video courses, feeds, native apps, leaderboards or a chat assistant.
- Treat **Prep-verse** as a working name. [Another interview-prep service used PrepVerse](https://www.prepverse.io/). Check a distinctive public name, handles and domain before building search authority.
