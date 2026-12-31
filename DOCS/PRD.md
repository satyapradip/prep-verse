# Prep-verse · Product requirements

**Status** · Combined design selected. The [workspace acceptance matrix](ACCEPTANCE.md) separates implemented interactions from the fuller pilot requirements below. [Design decision](DESIGN.md) · [Learning design](PRODUCT.md).

## Audience and outcome

Start with college students preparing for a technical placement assessment, online coding interview or in-person explanation. A student who recognises a topic but freezes on a fresh problem needs a safe first step, targeted feedback and a second chance to apply it independently.

Measure the fraction of previously missed student-skill pairs solved unaided on a fresh problem 24 hours to seven days later. Report follow-up participation alongside it. The [pilot protocol](LAUNCH.md) describes the denominator and comparison.

## Phase 1 scope

The [local implementation](PHASE-1.md) includes 20 prompts, a fixed guest challenge, opt-in result sharing and the printable SQL guide. A missed, assisted or late attempt starts a 24-hour review. Show the learner why it is pending. A timely independent success on a previously unopened reserved item clears it. Display repeats honestly when all checks have been used. Count only first independent delayed solves within the stated measurement window for pilot reporting. A later recovery may still help a learner.

## Phase 2 scope

The [local implementation](PHASE-2.md) offers a resumable set, conflict detection, backup merge with preview and undo, and optional offline starter download. Students can resume on the same browser with the original deadline. Backups move committed progress across devices. That pack included the original five skills, challenge and SQL guide.

## Phase 3 scope

The [expanded library](PHASE-3.md) has 48 active prompts, 12 skills and 10 subject labels. Use a shared sage primary action. Students can find skills by keyword, alias or subject, read targeted feedback, print all notes and rehearse aloud. Practice and Notes offer short sets only when unresolved work exists. Reserve two transfer checks per skill for Review. Keep older attempts, backups and unfinished questions readable. The new starter includes the entire bank.

## Phase 4 scope

[Mock rounds](PHASE-4.md) let a student choose a preset or subjects, inspect actual coverage and known repeats, then practise pacing without hints. Confirm submission with outstanding answers visible. Support autosave, flagging, revisiting, an optional hideable total timer, offline recovery, a printable private summary and one untimed practice action. Distinguish unanswered items from observed errors and never predict hiring success.

## Phase 5 scope

[Deeper practice](PHASE-5.md) supplies five public examples and three reserved transfer checks per skill. Let a learner compare unseen counts by subject and skill, understand the goal, practise an unresolved skill, and distinguish new and repeated questions before a mock. Use history to vary rounds. Disclose omitted subjects and short pools. Keep earlier attempts, drafts, saved answers, deadlines and XP intact across offline upgrades.

## Phase 6 scope

[Company paths](COMPANY-PREP.md) let students find a role, compare five or ten years of records, inspect gaps and choose an original rehearsal. Six graded drills offer an optional overall clock and draw from public skills. Ten spoken or practical exercises offer private checklists. Show a relevant next action and explain the limits of each simulation. Keep publisher links optional and online. Recover previously started work offline.

## Phase 7 scope

[Placement foundations](PHASE-7.md) add six skills. Guests can try six questions across three areas, optionally with a nine-minute total deadline. Show actual repeat counts and scoring before the start. Withhold coaching until submission. Report mistakes, skips, timeouts, missing skills and one public next action separately. Make a private, printable revision plan available with or without a diagnostic. Show due dates and use independent Review only for eligible checks.

## Phase 8 scope

[Code lab](PHASE-8.md) helps a guest practise reasoning aloud. Offer five patterns, reversible traces, prediction feedback, boundary and empty examples, and a separate rehearsal with optional five-minute pacing. Give two hints on demand and a reference approach with a printable checklist. A checklist or prediction changes no progress. Link to a graded public exercise or a due independent review. Let the learner inspect the full forecast of three-skill plans.

## Phase 9 scope

[Mixed recognition](PHASE-9.md) presents two original unlabelled situations for each of eight patterns. Give a choice of untimed or 90 seconds per problem, two hints, an explanation of the tempting alternative, private retry and optional graded next practice. Extend the graded bank to 208. Preserve due work and cover 26 skills in nine base days. [Subject study](CURRICULUM.md) supports a single concept, chapter, full subject and company navigation. Seven subjects have four 40-question self-study levels with shared concept content. Show the difference between self-study and graded assessment. Keep targeted notes printable.

## Phase 15 scope

Students can trace a Python 3.14 snippet, diagnose an exception and distinguish a language rule from a CPython assumption. [All 40 topics](PYTHON.md) support four graded levels, seven chapter choices, learning with hints, printable examples and alternate practice. Only fresh independent due work clears a weakness. Keep existing progress and optional subject choices through replacement and recovery.

## Phase 14 scope

A learner can predict whether Java 21 code compiles, trace a result or explain a failure. Use the [four full forms](JAVA.md), seven chapters, 40 topic ladders and targeted learning. Keep error tags specific, separate self-study from XP and prioritize due work. Add Java to offline settings on request and preserve the exact subject subset across upgrades. [Test evidence](PHASE-14.md).

## Phase 13 scope

[Networks](NETWORKS.md) must support a progression from recognising the layer to tracing the timing or state behind a decision. Provide four independent complete sets, 24 chapter forms, 40 topic progressions and three delayed checks per skill. Cover all skills on days 2–18 after prioritising due work today. Let students choose individual offline subjects, check sizes and remove files separately from learning history. Preserve existing subject downloads through interruption, bad data, quota failures and retries. [Evidence](PHASE-13.md).

## Phase 12 scope

[Operating Systems](OS.md) gives students a choice of 40 concept drills, 28 chapter forms and four independent 40-question assessments. Teach how to trace a scheduling decision, resource dependency, memory reference or disk movement. Keep coaching in practice and solutions after submission. Prioritise due checks today and expose every skill in the following 15 days. Preserve the original timed Advanced DBMS draft through a damaged update and retry. [Evidence](PHASE-12.md).

## Phase 11 scope

[DBMS with SQL](DBMS.md) covers 40 concepts across six chapters. Students can practise a single concept, switch levels or take a full assessment. Teach constraints, query results, normal forms, transaction histories and storage trade-offs with explicit assumptions. Use progressive support in learning, then a closed timed or untimed assessment. Preserve original SQL and atomicity exercises. A failed download or interrupted upgrade must preserve the old pack and draft. [Evidence](PHASE-11.md).

## Phase 10 scope

[Object-oriented programming](OOP.md) has 160 original public questions and 21 withheld transfers in seven new adaptive skills. Let students work on a single concept, a chapter or one level across all 40 concepts. Give two hints on request during learning. Keep assessments silent until submission. Pin question revisions, explain the timer and blank policy, and show observed accuracy and a specific next exercise. The existing overriding skill and all other earlier work remain available. [Verification](PHASE-10.md).

Pilot criteria below also include future work. Human editorial sign-off and on-device student testing remain open.

## Pilot acceptance criteria

| Priority | User need | Acceptance check |
| --- | --- | --- |
| P0 | Begin quickly | A guest can select a topic or start a three-prompt session on a phone without signing in. |
| P0 | Recover from a blank | One hint reveals a first step. A correct assisted answer never appears as independent. |
| P0 | Understand mistakes | A wrong choice gets a short explanation and a relevant counterexample. The learner can identify why they struggled. |
| P0 | Practise at an appropriate pace | Offer untimed by default and a configurable paced mode. Expiry keeps work and records the timed outcome separately. |
| P0 | Revisit weak topics | A new problem checks the same skill, with a separate due check after a day. Explain why the question is due. |
| P0 | Retain progress | Reload after a submission without double credit. Export, restore and remove local history. Download a selected pack for offline use. |
| P0 | Prepare in person | Offer a printable sheet, spoken prompt, worked answer and rubric. Self-assessed evidence remains distinct. |
| P1 | Target a round | Configure time, subjects and role. Display employer sources, review date, coverage and unsupported sections. |
| P1 | Revise before an assessment | Select a short session with missed rules and one familiar example. Allow finishing early. |
| P1 | Celebrate recovery | Award delayed independent solves. No lost progress for missing a day. Allow hiding rewards. |

## Content and rollout

Start with twelve skills and 48 reviewed prompts across SQL, DSA, aptitude, OS and networks, OOP and JavaScript. See [the full curriculum](PRODUCT.md) for all subject tracks. Review the prototype with five students, run a 30-student pilot, then prioritise gaps using observed confusion, errors and follow-up results.

The design gallery demonstrates interaction patterns using sample metrics. It does not implement the pilot data model. The original [HTML demo](../prototype/index.html) demonstrates simple review and local XP. Neither qualifies as a production grading system.

## Release boundaries

Use original material, free core practice and mobile-first controls. Avoid leaked questions, live-assessment assistance, opaque readiness grades and unsourced company claims. Do not require paid model calls. Test keyboard navigation, device storage failure, mobile widths and offline resume before the pilot.
