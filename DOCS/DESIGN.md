# Combined design for Prep-verse

## Python 3.14

Place the version and CPython assumptions near the [scope choices](Python-sets-phone.png). Preserve whitespace in [code](Python-intersection.png) and keep [keyboard navigation](Python-exam-phone.png) available during timed work. Keep both [hints](Python-hints.png) in learning mode. Show explanations and the [next step](Python-report.png) after submission. Use the same sage action and print only the [filtered notes](Python-note.png).

**Selected by the user** · Combine all five concepts according to the task. The student starts at Today. A persistent navigation area becomes a labelled grid on smaller screens. During a set, keep the prompt, timer, hint, exit and answer controls visible without the rest of the dashboard. Use shared DM Sans typography and sage-green primary actions. Limit stronger colour changes to the work area.

[Current desktop](Workspace-1360.png) · [Current phone](Workspace-390.png) · [Visibility and acceptance](ACCEPTANCE.md)

[Java practice](Java-sets.png) states the language version and snippet assumptions above the shared subject tabs. Preserve the sage action, [visible selection and focus](Java-exam-phone.png), [printable example](Java-note.png) and [specific feedback](Java-solution.png). [Offline settings](Java-packs-phone.png) show five independently managed books. [The current planner](Java-planner.png) ends on day 21.

Use [Networks practice](Networks-sets.png) and [notes](Networks-note.png) as examples of the shared assessment flow. [Offline settings](Networks-packs-phone.png) show named subject actions, exact byte counts, version, coverage and text status. Keep the starter control separate from per-subject removal. Announce failure next to the action. [Planner](Networks-planner.png) in Phase 13 ended at day 18.

Keep [OS selection](OS-sets-phone.png) accessible at phone widths. Use text labels for scope and mode. Show coaching only in [learning](OS-hints.png) and the [submitted report](OS-report.png). Keep the [question map](OS-exam-phone.png) reachable. The [final planner page](OS-planner.png) contains two days. Keep the back action available and avoid empty date placeholders.

In [Practice](Library.png), put the recommendation and its reason near the filters. Pair a plain-language goal with public availability and unseen counts. When a pool runs out, offer [familiar practice or another subject](Coverage-exhausted.png). The [mock preview](Mock-repeat.png) keeps repeat and shortfall notices visible, with detailed skill goals in a disclosure. Keep keyboard focus visible when clearing filters and avoid using colour alone to communicate coverage.

| Concept | Live surface | Purpose |
| --- | --- | --- |
| Orbit | Today, Practice and Review | See actual activity, begin a daily set and find follow-ups. |
| Console | Code lab and code questions | Read snippets in a dark split layout. Stack on phones. |
| Grove | Recall and Notes | Speak an answer before revealing the explanation. Print a revision sheet. |
| Sprint Club | Sprints and shared XP | Try a short challenge. Credit the best result per example. |
| Agenda | Planner | Choose a target and day. Due reviews take priority in today's set. |

## Assessed subject

[DBMS selection](DBMS-sets.png) uses the same graded controls on [phones](DBMS-sets-phone.png). Keep table data and the dialect beside the [SQL example](DBMS-sql.png). Present SQL as text. Separate the graded objective from the [solution](DBMS-solution.png) until submission. Error labels describe the tested decision. A [direct note link](DBMS-note.png) starts public practice.

[OOP on desktop](OOP-sets.png) and [phone](OOP-sets-phone.png) opens with the graded option selected. Make the self-study alternative explicit. Group topic, chapter, timer, unseen counts and scoring before the primary action. Keep Learn with hints separate. In [the exam](OOP-exam-phone.png) keep focus on the current prompt and use labelled answer controls and a numbered map. Avoid answer cues, explanations and topic hints until submission. [Feedback](OOP-solution.png) distinguishes the selected distractor from the worked answer. Keep [topic notes](OOP-note.png) printable and link to public practice.

## Subject practice, notes and recognition

Keep the [topic library](Library.png), [subject sets](Study-subjects.png) and company entry together under Practice. Levels explain the task and show the actual count for the selected chapter. Term buttons open a four-part drill. [Subject notes](Study-notes.png) filter within the chosen chapter and hide controls in print. Preserve Quick revision and the original graded recommendation.

Code lab opens with a mixed entry above eight pattern selectors. In [mixed mode](Study-decision-phone.png) show one problem and one decision at a time. Hide prior pattern cues. Move focus to the new decision heading. After [reveal](Study-solution.png), compare the reasoning and allow tracing or practice. The dark indexed array display remains available in [trace mode](Study-mono.png).

## Code lab

[Pattern buttons](Lab-trace.png) keep the path visible. Use the shared primary token for forward movement. The dark array panel pairs an underline and highlight with a textual index and state. The adjacent card asks for a prediction before revealing a change. Back and reset allow a second explanation. [On phones](Lab-phone.png) stack the prediction after the array. Keep the older timed code set available below.

The [rehearsal](Lab-rehearsal.png) uses native controls, no moving decoration and a timer without per-second announcements. Focus the new stage heading. Keep hints and the reference separate. [Print](Lab-print.png) includes the problem, example, complexity and self-ratings. Omit navigation and unrelated progress. The [second planner week](Lab-week.png) uses the existing seven date buttons.

## Challenge and discovery

Sprints links to a [one-screen invitation](Challenge.png) with [stacked mobile controls](Challenge-phone.png). The invitation uses the existing mascot, sage-green actions and an untimed default. The question view reuses the workspace interaction. The [result](Challenge-result.png) pairs three labelled symbols with a count, one practice action and an unchecked score option. [Review](Challenge-review.png) shows the reason and earliest retry.

Notes links to the [SQL guide](SQL-guide.png). Use Grove typography, small annotated tables and a separate revision note. [Phone layout](SQL-phone.png) stacks the tables. The example stays readable without JavaScript. Print removes controls.

## Continuity and palette direction

The [saved set](Resume-set.png) appears above the normal starting action. Show the question number, deadline, hint status and takeover consequence. Keep saved progress, the [offline starter](Offline-ready.png) and [backup preview](Restore-phone.png) in one keyboard-accessible device dialog away from the timed exercise. Explain every destructive choice in text.

Compare [before](Before-sage.png) and [after](Workspace-1360.png), plus the [old](Before-challenge.png) and [new](Challenge.png) invitations. The student surfaces share `--primary` in [workspace.css](../app/workspace.css). White type on evergreen #174734 through sage #39664d has contrast of 10.57, 8.36 and 6.60 to one at the start, midpoint and end. Hover darkens the action. Disabled actions have muted backgrounds. Outlines, pressed states, labels and icons carry meaning alongside colour. Destructive actions retain separate styling.

The [library](Library.png) has a labelled search box, subject filter and visible count. Clearing filters restores keyboard focus. Keep [feedback](Feedback-phone.png) beside the submitted answer and other choices in an expandable section. The [dark code panel](Code-sage.png) preserves local typography. See [student styles](../app/student.css) for wrapping, focus and print behaviour.

## Placement diagnostic and revision

The [Sprints entry](Diagnostic-entry.png) groups two skills per area, labels repeats and keeps the optional total timer close to Start diagnostic. The per-question sprint control sits beside its own activity. The grid stacks on [mobile](Diagnostic-phone.png). Use words and counts alongside colour on the [report](Diagnostic-report.png). Keep missing coverage separate from mistakes.

The [revision plan](Diagnostic-revision.png) is available from Planner, Sprints and the report. Each row describes why it appears and when the next independent attempt is due. Due rows withhold the recall cue. The [print stylesheet](Diagnostic-print.png) omits controls and navigation and keeps each step together. Printed results are private.

## Companies

The ninth rail entry opens [a searchable directory](Company-hub.png). Smaller screens use three rows of three labelled destinations. [Mobile filters](Company-filter-phone.png) keep an explicit clear action. The [path header](Company-tcs.png) separates sourced facts from the original exercises below it. Use Mocks for scored drills, Rehearse for [ungraded checklists](Company-rehearse-phone.png), and History for the [dated source ledger](Company-history.png). Keep text labels alongside icons and set keyboard focus on the new heading.

## Mock assessment

[Setup](Mock-builder.png) places the live preview alongside the subject controls. On [phones](Mock-custom-phone.png) it follows the settings. Keep the per-question practice timer outside this surface. [The exam](Mock-exam.png) uses a plain header, quiet hideable clock, native radio choices, an amber flag and a numbered map. On [phones](Mock-exam-phone.png) the map follows the question. Selection uses the same neutral treatment for every option. Display missed answers and worked explanations only in [the submitted report](Mock-report.png). Use the shared sage action token and keep animations out of timed work. Print the summary and skill evidence without solutions.

## Archived design studies

[Desktop comparison](Desktop.png) · [Phone comparison](Phone.png) · [Run the interactive gallery](STACK.md) · [Requirements](PRD.md)

The original studies at `/designs/` remain available for comparison. Their dates, metrics and XP are examples, isolated from workspace progress.

| Concept | Try this | Strength | Trade-off | Screens |
| --- | --- | --- | --- | --- |
| A · Orbit | Start practice, then open a weak topic. | Clear next step with visible progress and weekly habits. | More information before the first question. | [Desktop](../public/previews/orbit.webp) · [Phone](../public/previews/orbit-phone.webp) |
| B · Console | Switch SQL to JavaScript, trace the code and check your answer. | Keeps code and response together on a laptop. | On a phone they stack vertically. | [Desktop](../public/previews/console.webp) · [Phone](../public/previews/console-phone.webp) |
| C · Grove | Say the answer aloud, reveal the explanation and move to another card. | Quiet recall with an explicit first step and space to think. | No planning or analytics on the card. | [Desktop](../public/previews/grove.webp) · [Phone](../public/previews/grove-phone.webp) |
| D · Sprint Club | Pick one short challenge and use a hint. | Strong illustration and simple choices suit short breaks. | The reward-heavy presentation may distract in a mock. | [Desktop](../public/previews/sprint.webp) · [Phone](../public/previews/sprint-phone.webp) |
| E · Agenda | Change company and day, then start a session. | Makes a deadline and the day's sessions easy to see. | Students without a date need a more open starting point. | [Desktop](../public/previews/agenda.webp) · [Phone](../public/previews/agenda-phone.webp) |

Test whether a new student can start, recover from a blank and find the next review without prompting. Check both a short phone session and a keyboard-only code exercise.

## Reference log

- [Pinterest learning dashboards](https://www.pinterest.com/search/pins/?q=learning%20dashboard%20ui) showed illustrated study summaries, side navigation and grouped activity panels. The sign-in prompt limited inspection to the visible thumbnails.
- [E-Learning Student Dashboard by Rahat Kabir for Nuvelabs](https://dribbble.com/shots/27281051-E-Learning-Student-Dashboard) informed the separation of activity history from the next task.
- [Learning Streak Tracker by Code And Chill on 21st.dev](https://21st.dev/@codeandchill/components/ardeo-streak) informed Orbit’s weekly bar chart with one highlighted day.
- [Flashcard Deck by terra vidhal on 21st.dev](https://21st.dev/@infiniterraetincelle/components/flashcard-deck) informed Grove’s single recall prompt, position indicator and navigation.
- [Progress Tracker by flohoeller on 21st.dev](https://21st.dev/@flohoeller/components/progress-tracker) informed the short, ordered tasks in Orbit and Agenda.
- [React Bits Count Up](https://www.reactbits.dev/text-animations/count-up) animates the sample totals. The source and dependency are documented in [Stack](STACK.md).

The 21st.dev CLI reported no initialised Taste and required login for search. Public previews supplied the references. No account was connected and nothing was published. The canvas, illustrations, layouts and copy are local. The final choice is open.

## Design check

The offline 21st.dev check found 123 informational colour suggestions for the independent palettes and SVGs, one uppercase styling suggestion in [styles.css](../app/styles.css) at line 111 and a Motion warning for the React Bits import in [CountUp.tsx](../components/CountUp.tsx) at line 3. The gallery intentionally keeps five palettes for review. Consolidate the chosen palette into shared tokens and weigh the runtime cost of Motion before production. No automated fixes were applied.

Browser checks covered the core question flow, notes, reveal, day and company changes, and narrow widths. Review the real device experience before treating a concept as production-ready.
