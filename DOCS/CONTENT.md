# Authoring a Prepverse skill

[Current library](PHASE-15.md) · [Subject sets](CURRICULUM.md) · [Validation](../lib/catalogue.ts) · [Tests](../tests/phase3.test.mts)

## Add a skill

1. Pick a stable, short ID in [skills](../lib/content/skills.ts). Keep subject labels, search aliases and keywords separate from identity. Include a concise learning goal, one printable rule, a question to answer aloud and an answer that states the reasoning. Add the ID to every [base plan](../lib/practice.ts). Check the rolling coverage test and full forecast.
2. Write at least eight original items using [item](../lib/content/author.ts) in [systems](../lib/content/systems.ts), [languages](../lib/content/languages.ts) or [reasoning](../lib/content/reasoning.ts). Include new modules in the catalogue. Use a unique lowercase slug, a first-step hint, a worked answer and optional code as plain text. Supply exactly four choice and rationale pairs. Mark only the correct rationale null. Give each other choice a distinct explanation of the misconception.
3. Use at least five public practice contexts and three reserved follow-ups. Change the reasoning context for transfer. Avoid cosmetic substitutions that give away the method. Never expose a reserved question through search, a guide, an early warm-up or a challenge. A static bundle can be inspected. These boundaries apply to the learner interface.
4. Add author-owned fixtures or reproducible reasoning checks. Test the wrong options, mobile rendering and keyboard flow. Run `npm.cmd run check` and the [browser checks](PHASE-9.md). Review any digest change against the actual additions. A new baseline must retain regression coverage for the older revision.
5. Keep independent editorial approval pending until someone checks ambiguity, assumptions, correctness, fairness and originality. Record who reviewed which revision, when and what changed with their consent. A passing test does not confer approval.

## Mock eligibility

Only public examples (at least five per skill) may enter the [mock engine](../lib/mock.ts). Every active item keeps its role across revisions. The public pool contains 1,090 items. Generic mocks remain capped at 24. Published subject forms may contain 40. A single-skill subject has only five eligible prompts. Show repeats and reduce the requested length when necessary. Review new content against the existing pool before increasing the cap.

## Preserve history

Keep [the original questions](../lib/content/legacy.ts), the [legacy feedback](../lib/content/feedback.ts) and [v1 mappings](../lib/storage.ts) readable. Append a revision to the catalogue in increasing order for wording changes. Keep ID, skill and role stable. Open sets display and grade their exact revision. Imported attempts preserve their original result. For example, os.order revision 2 states the unique lock ordering explicitly. The key is unchanged. If a grading defect appears, pause use of the item until a correction and migration policy is tested. Never silently rescore old results or recycle a retired ID.

## Phase 15 verification ledger

[Python coverage](PYTHON.md) links the 40 public progressions and 21 transfers to official sources. Check the [author fixtures](../tests/python_cases.py) and [exact answer strings](../tests/phase15.test.mts) separately from the [position index](../lib/content/pythonIndex.ts). The catalogue totals 1,285 graded questions, 1,090 public and 195 reserved across 65 skills with 3,855 individual wrong-choice explanations.

## Phase 14 verification ledger

[Java references and keys](JAVA.md) cover [seven files](../public/java) and the [answer rotation](../lib/content/javaIndex.ts). The Phase 14 bank contained 1,104 graded prompts, 930 public and 174 reserved across 58 skills with 3,312 wrong-choice explanations. [Verification](PHASE-14.md) includes compilation and deterministic counterexamples. Keep independent review open.

## Phase 13 verification ledger

See [Networks decisions and references](NETWORKS.md), the [six immutable files](../public/networks), [index](../lib/content/netIndex.ts), [answer tests](../tests/phase13.test.mts) and [numerical checks](../tests/networks.test.mts). The 923 active items include 770 public and 153 reserved across 51 skills. Each of the 2,769 incorrect choices has specific feedback. The earlier TCP byte streams pool stays separate. Educator approval remains pending.

## Phase 12 verification ledger

The [OS matrix and transfer ledger](OS.md) maps all 178 authored items to decisions and displayed keys. Six [immutable files](../public/os) add 160 public questions and 18 reserved checks. Keep [index ordering](../lib/content/osIndex.ts), [key assertions](../tests/phase12.test.mts) and [calculation fixtures](../tests/os-traces.test.mts) distinct. Phase 12 totals were 745 active, 610 public and 135 reserved with 2,235 wrong-choice explanations across 45 skills. Keep the original Deadlock conditions IDs. No independent sign-off.

## Phase 11 verification ledger

[DBMS matrix and source checks](DBMS.md) list all four objectives per concept and the separate transfer ledger. The [six files](../public/dbms) use the same format below. [Immutable index](../lib/content/dbIndex.ts) and [published keys](../tests/phase11.test.mts) are checked separately. At Phase 11 the bank had 567 active questions, 450 public and 117 reserved across 39 skills with 1,701 distractor explanations. Keep atomicity and SQL identities intact. Run the [SQL fixtures](../tests/sql.test.mts) in addition to the form and backup checks. Treat each dialect separately. No independent sign-off.

## Phase 10 verification ledger

See [the complete matrix, source notes and transfer list](OOP.md). The Phase 10 catalogue contained 389 active prompts with 1,167 distractor explanations across 33 skills. Preserve the 208 previous prompts including legacy roles and revisions. The existing overriding group stays distinct. No human sign-off yet.

New subjects can follow [the shared indexed loader](../lib/subjectBank.ts). Each LF-terminated UTF-8 row in [the versioned files](../public/oop) has 13 pipe-delimited fields in this order.

1. Slug, objective, prompt with optional tilde followed by code. Use a literal backslash-n for a code line break.
2. First hint, second hint, correct choice, worked reasoning.
3. Three wrong choice and misconception pairs.

Keep fields nonempty and at most 640 characters. Keep each file under 64,000 bytes. Never include delimiter characters inside prose. List exact IDs and SHA-256 hashes in [the index](../lib/content/oopIndex.ts). Preserve concept order, answer positions and reserve order. A future correction needs a new file and revision with historical lookup. [Validation](../scripts/validate.mjs) fails the production build on inconsistent text. Technical answer checks and language traces live in [the Phase 10 suite](../tests/phase10.test.mts).

## Phase 9 verification ledger

[New linear structures](../lib/content/linear.ts) add 24 original revision 1 prompts. [Independent calculations](../tests/phase9.test.mts) check each correct choice, the first 184 items and the earlier ten company recipes. Phase 9 totals were 208 graded items, 130 public, 78 reserved, 624 distractor explanations and 26 skills across 12 subjects. Independent approval remains pending.

| Skill | Public suffixes | Reserved suffixes | Reproduce the answer |
| --- | --- | --- | --- |
| stack | undo, postfix, brackets, limit, calls | order, minimum, path | Replay text edits, operand order, bracket mismatch, rejected push and active call frames. Enumerate all push/pop interleavings, compare surviving minima and normalise an absolute path. |
| queue | desk, ring, breadth, cycle, deque | transfer, overflow, distance | Check arrival order, wrapped writes, graph layers, round completions and both ends. Count transfer batches, simulate overflow and compare path lengths. |
| mono | first, wait, pops, span, pending | bars, circle, budget | Scan directly for larger values, distances, removed indices and spans. Enumerate valid widths, wrap a search and derive removals from final size. |

[Mixed situations](../lib/recognition.ts) provide two scenarios per pattern with three paired decisions. Keep the competing method invalid under the stated requirements. The [new interviews](../lib/rehearsal.ts) independently yield sun sky, B then A then C, and distances [3,2,1,0,0]. Subject cards use their own [curriculum contract](CURRICULUM.md). Never add them to the graded count.

## Phase 8 verification ledger

[Original DSA questions](../lib/content/patterns.ts) use revision 1. [Key fixtures](../tests/phase8.test.mts) check every new correct choice. The [Phase 7 digest](../tests/phase7.test.mts) is retained for the first 160. The Phase 8 totals were 184 items, 115 public, 69 delayed, 552 distractor explanations, 23 goals and 23 notes with recall. All items await independent editorial review.

| Skill | Public suffixes | Reserved suffixes | Reproducible checks |
| --- | --- | --- | --- |
| frequency | repeat, stock, pairs, remove, unique | delete, mirror, merge | Count arrivals up to each index, deficits by letter, index pairs, positive counts and singleton positions. Subtract the largest count, retain one odd centre and enumerate equal cross-team tickets. |
| window | shift, loss, starts, noise, signed | quota, distinct, repair | Enumerate contiguous slices. Compare sums, valid widths and zero counts. Simulate the failing signed scan. Minimise qualifying length, count distinct triples and reconstruct the changed total. |
| prefix | boundary, query, recover, edit, balance | threshold, split, wrap | Rebuild prefix tables, sum original slices, compare edited totals and count zero-sum slices. Scan for the first qualifying day, enumerate internal cuts and follow circular indices. |

The [trace examples](../lib/traces.ts) and [oral tasks](../lib/rehearsal.ts) are original teaching material outside the question bank. For the five rehearsal references, verify the first 1 at index 2, the optimal parcel 4 + 7, three pairs of 8s and one of 2s, the earliest width-three minimum at index 1, and inclusive totals 3 and 10. No voice evaluation. Keep examples, checklists and pre-submission hints independent of the delayed questions.

## Phase 7 verification ledger

[Technical checks](../tests/phase7.test.mts) cover 48 original revision 1 keys, with five public and three reserved per row. Join the skill ID and suffix with a dot. [The earlier digest](../tests/phase6.test.mts) protects all 112 previous active items. The Phase 7 bank had 160 active prompts, 100 public, 60 reserved, 480 distractor explanations, 20 goals and 20 printable notes with spoken recall. Independent editorial review remains pending.

| Skill | Public suffixes | Reserved suffixes | Check |
| --- | --- | --- | --- |
| [mean](../lib/content/numerical.ts) | merge, correction, return, depart, window | target, overlap, ratio | Rebuild group totals, replace 71 with 17, divide distance by time, subtract the remaining sum and update the rolling total. Verify 87 completes 456 marks, 24 is the overlap and 2 to 3 gives the weighted mean 69. |
| work | team, join, drain, crew, split | alternate, solo, upgrade | Use a common workload, change rates at each boundary and subtract losses. Split pay by units completed. Simulate alternating days, subtract scanner rates and verify the 15% second stage. |
| [structure](../lib/content/verbal.ts) | bridge, sequence, example, insert, focus | conclusion, parallel, concession | Contrast the fleet with staffing, introduce the delay before referring to it, identify an illustration, place trial duration after the trial and exclude history from instructions. Address untested terrain, compare teams and recognise an acknowledged drawback. |
| clarity | owner, modifier, parallel, deadline, agreement | limit, brevity, condition | Identify Asha, attach the opening action to the analyst, keep gerunds parallel, include the deadline and match singular list. Restrict the approver, keep fog and duration and preserve necessary consent. Verbal fixtures check keyed text. Independent language review remains essential. |
| [ordering](../lib/content/deduction.ts) | line, rank, gap, cycle, adjacent | window, circle, count | Enumerate orders. Filter by blocks, rank, spacing, dependency, adjacency, slot occupancy and opposite seats. Confirm the impossible window and exactly three orders with A before B. |
| sufficiency | sum, parity, sign, rectangle, ratio | distance, middle, remainder | Compare answer sets under each statement and both. Use finite witnesses for ambiguity and the written algebra or inequalities for general sufficiency. A definite negative answer counts. |

Keep diagnostic selection public. The report lists untested skills without showing held-back content. The two new company drills use existing graded items. Their times and combinations are editorial choices.

## Phase 6 verification ledger

[Placement items](../lib/content/placement.ts) add 16 original questions at revision 1. Each row lists five public suffixes followed by three delayed checks. The 112 Phase 6 questions have three distractor explanations each. Independent editorial review is pending. [Tests](../tests/phase6.test.mts) pin the expanded catalogue. [Historical digest](../tests/phase5.test.mts) covers the exact original 96.

| Skill | Public | Reserved | How to check |
| --- | --- | --- | --- |
| reading | survey, exception, delay, contrast, scope | forecast, comparison, policy | Compare 12/20 with 12/80. Check the Friday exception without assuming weekends. Identify reduced traffic as a confounder. Contrast speed with postponement. At least six open leaves at most four shut. Preserve forecast and upper bound. Track the same intake in both quantities. Separate promised travel from conditional lodging. |
| logic | badge, review, shift, order, audit | backup, mentor, keys | Enumerate consistent truth assignments and test task permutations. Check converse, chained implication, exclusive alternatives, precedence, counterexamples, disjunction, an existential witness and a two-key condition. |

The [ten original rehearsals](../lib/companies.ts) are ungraded. Check the ₹120 base and 20% reduction, lower bound index 1, sample share 75%, possible issuance delay, three buses for five people, conditional claim update, half-open range count 3, honest behavioural evidence, two distinct accounts and visible refresh state. Checklists offer possible approaches without universal answer keys. See [publisher evidence](COMPANY-PREP.md) separately.

## Phase 5 verification ledger

[Checks](../tests/phase5.test.mts) cover all 48 additions at revision 1. Combine the skill ID with each suffix using a dot. The first three are public and the fourth is reserved. At Phase 5 the bank had 96 active questions and 288 distractor explanations. Independent editorial approval is pending on all items.

| Skill | Suffixes in authoring order | Reproducible check or reasoning |
| --- | --- | --- |
| [sql](../lib/content/dataCases.ts) | tags, optional, empty, names | SQLite with duplicate join rows, null titles, unmatched IDs and customers with identical names. Count distinct IDs for fanout. |
| atomicity | boundary, zero, external, release | Run SQLite commit, missed credit and outer rollback fixtures. A zero-row update need not fail. A database rollback cannot retract sent email. |
| os | shared, chain, trylock, instances | Trace exclusive ownership, an acyclic wait, retry without progress and release of an additional instance. |
| tcp | delimiter, unicode, partial, header | Split CRLF across reads, count UTF-8 bytes, retry the unsent suffix and preserve an incomplete next header. |
| [js](../lib/content/runtimeCases.ts) | shadow, siblings, parameters, iteration | Execute fixed closures with lexical capture, shared mutation, argument binding and loop-scoped variables. |
| mutable | repeat, slice, tuple, lookup | Compare aliasing and copies, mutable tuple members and dictionary value replacement. TypeScript model plus a separate native Python check of four examples. |
| override | visibility, static, covariant, finality | Check access widening, static selection by declared type, Integer as a subtype of Number and overload versus override. |
| strings | case, builder, literal, set | Trace case rules, builder identity, literal receiver on null input and set membership by value. |
| [aptitude](../lib/content/logicCases.ts) | tax, area, threshold, retention | Recalculate tax on discounted subtotal, area factors, first threshold crossing and total departures. |
| ratios | scale, inverse, join, combine | Convert units, conserve worker-hours, solve for new membership and add actual amounts before simplifying. |
| dsa | upper, absent, empty, capacity | Compare with linear bounds, zero reads for an empty interval and exhaustive feasible capacities. |
| pointers | merge, compact, palindrome, count | Check sorted output, distinct prefix, symmetric mismatches and pair enumeration. |

## Earlier verification ledger

Each row covers two public prompts and two delayed checks. Independent review is pending for every row. The [earlier fixtures](../tests/content.test.mts) and [new checks](../tests/phase3.test.mts) use synthetic inputs.

| Stable IDs | Subject and skill | How to check |
| --- | --- | --- |
| sql, aptitude, dsa, js, os | SQL join counts, successive percentages, binary search, closures and deadlock | Reproduce the [first five](PHASE-1.md). Verify that increasing unique lock IDs cannot form a strict ordering cycle. |
| atomicity | DBMS transactions | SQLite rollback leaves neither booking row. Roll back to a savepoint and inspect both balances. Both halves of a transfer or a durable outbox entry belong in the same transaction. |
| pointers | DSA two pointers | Enumerate distinct pairs and areas. Bound all pairs with the left end by the largest possible partner. Compare absolute values at sorted endpoints for squares. |
| ratios | Aptitude ratios | Divide by total parts for a fund or by the difference in parts for a gap. Hold one mixture component fixed. Scale two ratios to a shared middle quantity. |
| tcp | Networks byte streams | Split and combine byte sequences, consume only complete length-prefixed frames, retain the suffix and detect premature EOF. |
| override | OOP overriding | Match the signature first. The runtime receiver selects Cat.sound and the B implementation inside the template. An explicit super call selects the base value 4 before adding 3. |
| strings | Java string equality | Separate object identity from character equality. Compare nullable values with Objects.equals. Trimming returns a new value in the example. The original string stays unchanged. Interning returns the canonical reference without rebinding the original. |
| mutable | Python mutability | Trace shared references, local rebinding, shared nested objects after a shallow copy and the default list across calls. The automated reference model is in TypeScript. |

Java checks assert reasoning keys without compiling Java. Python checks model the examples. No student code runs in the app or in these tests.
