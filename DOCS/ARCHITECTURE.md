# Engineering blueprint

[Plan](README.md) · [Learning design](PRODUCT.md) · [Launch](LAUNCH.md)

## Build a static site with a local practice app

**Current implementation.** The [stack decision](STACK.md) powers a unified guest workspace at `/`. The comparison gallery lives at `/designs/` and retains five static concept routes. The offline starter runs locally. Accounts and production hosting remain planned work.

### Phase 15 Python integration

The [Python index](../lib/content/pythonIndex.ts) appends seven hashed chapter descriptors after Java. Each ID maps to an immutable revision and local answer position. Topic ladders, chapter forms and full forms reuse those descriptors. The shared loader fetches and verifies only required text before opening a question. Reports can retry missing text without rescoring. App startup includes examples, notes and the index. No Python runtime ships.

[Cache validation](../lib/offline.ts) admits catalogue 15 for a new download. Installed catalogues 13 and 14 require their original four and five subjects in order. Active selections can be a subset. Keep the existing staged write, compressed and decoded integrity checks, guarded pointer replacement, removal guards and retry. [Upgrade evidence](PHASE-15.md) covers two retained downloads. The profile format remains unchanged.

### Phase 14 Java integration

[Java metadata](../lib/content/javaIndex.ts) appends seven skills after the existing 51. Ordered definitions in [forms](../lib/forms.ts) refer to the same 40 cards. Fixed assessments use a stable Java form ID and revision. All previous subject assets and definitions remain unchanged. No profile schema changes. Learning mode loads one chapter on demand, and a whole form needs seven. The planner computes 1 + ceil(58 / 3) days and shows the last two slots of the forecast as the beginning of the next rotation.

[Manifest validation](../lib/offline.ts) accepts a new shell only for catalogue 14 with five exact ordered subject descriptors. An installed 13 uses its original four descriptors, including on repair. A valid prior pointer restores only previously selected downloads. Index repair after unreadable metadata can fetch all five. Locks and the single publication write described below apply to Java as well. Stale settings cannot delete a replacement cache. Before publish, a failed transfer leaves the earlier pointer live. After adoption preserve all revisions in any corrective build. A pre-Java binary cannot safely interpret newer progress. Keep the matching profile export before rollback. [Evidence](PHASE-14.md).

### Phase 13 subject downloads

The [Networks index](../lib/content/netIndex.ts) adds six immutable skills. [Forms](../lib/forms.ts) binds these to six chapter boundaries and 40 original concepts. The 51-skill planner reserves today for due work and shows 17 future days in groups of three skills.

[Build](../scripts/pack.mjs) emits one starter.json. Its top-level file and byte limits apply to the app shell. Each entry in subjects declares the book, version, size and exact ordered binary files. Derive each version from its file list. The shell includes previously bundled core questions, notes, synchronous scoring descriptors, guide, challenge and offline navigation. Online study loads relevant text by skill. For offline study, select a starter and any combination of OOP, DBMS, OS and Networks.

[Installation](../lib/offline.ts) validates shape, same-origin paths, sizes, unique membership, digests and [static dependencies](../lib/dependencies.ts). The shell references must exactly match the staged pages, scripts, styles and fonts. Every opaque gzip asset is checked before and after bounded decompression against the app-pinned raw digest. Serve binary files without extra content decoding. HTTPS and the application origin are the trust boundary. Integrity checks detect damaged or incompatible files. They provide no independent publisher signature.

Web Locks serialise cache changes. Under the lock, reread the pointer and reject stale subject versions. Stage under fresh cache names. Commit shell and active subject pointers together with one Cache Storage write. On failure discard staging. After success reclaim unreferenced versions. The next installation also reclaims abandoned stages. Existing catalogue 10–12 installations select their previously bundled subjects on update. An unreadable pointer requires explicit repair and may download all four subjects. A valid pointer with damaged files can be repaired by updating the starter.

[Database writes](../lib/database.ts) take a shared guard when Web Locks are available. Removal obtains the exclusive guard and checks the latest persisted draft. The download lock stays separate so a long transfer cannot hold up timer submission. BroadcastChannel refreshes open settings where supported. No profile or backup migration. Offline data may be evicted by the browser. Text that is already open in memory can remain visible after removing its download until reload. [Measurements](PHASE-13.md).

### Indexed subjects through Phase 12

[OS index](../lib/content/osIndex.ts), [DBMS index](../lib/content/dbIndex.ts) and [OOP index](../lib/content/oopIndex.ts) supply separate skill IDs, concept order, transfer order, key rotations and pinned raw digests. The [shared catalogue loader](../lib/subjectBank.ts) creates scoreable descriptors without opening text. [Forms](../lib/forms.ts) maps each public ID to its book and concept. DBMS adds four whole, 24 chapter and 40 topic forms. A book-specific lookup drives feedback and follow-up even when a custom mock mixes subjects. Keep the earlier OOP namespace and order. The [assessment selector](../components/SubjectPractice.tsx) is shared. OS adds four whole, 28 chapter and 40 topic definitions. Map chapter labels independently from adaptive skills. The first two chapters share one file. The planner reserves today for eligible reviews and computes the remaining days as the ceiling of skill count divided by three. Page forward in seven-day blocks through the partial last page.

[Pack builder](../scripts/pack.mjs) compares the raw and compressed alternatives. Versioned binary files contain gzip data as opaque bytes. Serve them as ordinary static binary assets without declaring their internal gzip as HTTP content encoding. Online graded sessions request the relevant text files only. The optional version 12 starter includes all three assessed subjects. An additional separate pack was unnecessary. Enable downloads on secure browsers with native gzip streams, cache storage, service workers and Web Locks.

[Installation](../lib/offline.ts) verifies the manifest, each stored size and SHA-256, then the bounded decompressed output and application-pinned raw SHA-256 before switching caches. The 64,000-byte ceiling applies to both representations per skill. The loader reads only the committed pack and verifies contents again before publishing any text. A failed local read can recover from a verified same-origin text file. Draft resume, new practice and solution retry preserve state on failure. Block pack removal with an open session, draft or stale profile. There is no change to the state or backup formats. [Tests and operating limits](PHASE-12.md).

### Phase 10 OOP assessments

[Seven indexed skill files](../lib/content/oopIndex.ts) add 181 questions. [Catalogue](../lib/catalogue.ts) maintains a latest-ID map and a revision map. The new descriptors carry roles, stable keys and difficulty. [Text loading](../lib/subjectBank.ts) groups the requested IDs by skill, deduplicates concurrent loads, verifies bytes against embedded SHA-256 and validates required fields, sizes, alternatives and complete ID coverage. It publishes a skill atomically to a memory map. Only display code needs the bodies. The build and test bootstrap loads every file for full validation. Treat the order of concepts, reserve IDs and option positions as part of the published version. Preserve old descriptors when introducing new revisions.

[Form definitions](../lib/forms.ts) index four subject forms, twenty chapter forms and forty cross-level concept forms. Only valid definitions can exceed the general mock limit. Require a matching duration, ordered revision list, custom preset and no employer recipe. The explicit form identifier lives on profile v4 mocks. A focused single-item session follows the practice contract. An optional second hint requires a saved first hint. Sessions with neither new field remain readable. Attempts still use state v2 and backup format 1.

[The shared hook](../components/useStudy.ts) prepares required files before opening a timed activity or taking over a draft. It rechecks the transaction token and resolves the plan against committed state. The clock begins in the transaction. A delayed start cannot replace a newer profile. The same immutable index grades a previously pinned deadline even if an explanation file is unavailable. A report retry reloads only content. A missing revision or invalid form fails closed. The old release may reject new IDs. Use a compatible forward fix for recovery.

The Phase 10 starter included all seven files under the existing byte and file limits. For an older controlling worker, the loader can read the active cache through its committed pointer. Check the exact URL and pinned digest, then verify the body. A failed stage never receives that pointer. Only same-origin requests are allowed. Student data remains in IndexedDB. [Cold restarts and timing probes](PHASE-10.md) cover both generations. The Phase 10 planner rotated three slots over 33 skills, covering all of them in the eleven base days after today’s due checks.

### Phase 9 recognition and subject study

[Recognition](../components/Recognition.tsx) is a transient mode inside Code lab. A per-entry shuffle visits all 16 scenarios. Each problem independently shuffles correct positions, uses a wall and monotonic countdown and rechecks expiry on interaction. Revealing, finishing or expiring shows decision feedback and a counterexample. Only an explicit next graded action enters the profile transaction. The recognition component excludes the pattern picker and prior suggestions until reveal. Content in a static bundle remains inspectable.

[Subjects](../components/Subjects.tsx) parses one selected series of 40 [concepts](../lib/content/books.ts). Alternatives omit the current term by value and favour the same chapter. The current set, review list and answers exist only in React state. A selected subject and chapter pass between Notes and Practice in this workspace. Graded sessions keep their earlier limits. No expansion to the mock or backup formats. Keep future graded IDs separate from note labels. See [the curriculum contract](CURRICULUM.md).

Three slots per day advance over 26 topics. Nine uninterrupted base days cover all topics for every starting position on every track. Days 2–10 of each forecast are unaffected by today's due priority. Profile v4 and JSON format 1 remain unchanged. Offline readers accept older catalogue versions, while new installations require catalogue 9. [Upgrade verification](PHASE-9.md).

### Phase 8 Code lab

[Trace generation](../lib/traces.ts) is a pure transformation of authored integer arrays into bounded frames. It checks length up to eight, integer values from −99 to 99, supported patterns and sorted order where required. Every frame records the prior state, active indices, prediction options and the reason for the update. The renderer exposes the current frame and feedback from the preceding move. The display stores snapshots for backward movement. Complexity labels describe the underlying algorithms, excluding trace construction.

[Code lab](../components/CodeLab.tsx) keeps predictions, time and [interview](../lib/rehearsal.ts) checklist in component state only. Navigation or reload discards them. The five-minute timer checks elapsed wall and monotonic time, retaining the lowest remaining duration and rechecking visibility changes. Expiry opens the reference. It never submits an attempt. Public practice and due checks delegate to the existing transaction paths. No learner text, executable code, voice, dependency or separate database.

The base plan has 23 unique skills per track, ordered circularly with a three-position daily advance. Any eight consecutive unmodified days cover all 23. Today may substitute due topics. Days 2–9 always cover the base in a given forecast. Week switching changes the offset by seven. Existing local-day anchoring to the oldest retained attempt is unchanged, so history eviction, target changes or restore can change the forecast.

Offline catalogue 8 reads earlier pack manifests for recovery and requires 8 on new downloads. The schema stays at profile v4 with backup format 1. See [costs and recovery](PHASE-8.md).

### Phase 7 diagnostic and revision plan

[Selection](../lib/coverage.ts) builds the public skill index at module load. [Practice](../lib/practice.ts) independently indexes reserves. A focused selection scans its own pool. [Diagnostic mocks](../lib/mock.ts) draw two public questions per area in numerical, verbal and reasoning order. Select distinct skills within an area before repeating a skill. Within that constraint prefer unseen examples and less recently visited skills. A repeat may be needed when only one skill still has unseen items. The preview discloses it. The existing transactional profile comparison protects the preview at start.

Use the diagnostic preset, no company recipe, six pinned slots and either no deadline or nine minutes total. Validate order, distinct skills, role, time and exposure on read. Reuse all existing grading, reporting and takeover rules. [Area analysis](../lib/diagnostic.ts) derives unanswered, incorrect, timed out and unsampled categories from pinned rows. The next action prioritises incorrect responses, then unanswered topics, then a skill beyond the sample. Use local history to choose within a group.

Revision is a read-only view of pending work, latest diagnostic gaps and the daily plan. One row per skill. Due independent checks come first. Public actions remain untimed. The plan updates on navigation and the workspace clock tick. The grade transaction checks real eligibility when the activity starts. No stored plan, separate score system or changes to the JSON format. Catalogue 7 accepts older installed manifests for recovery. New downloads require catalogue 7.

The bank is still bundled. Profile history is bounded at 500 attempts. At larger scale partition the content by skill, retain a small global index and pin required revisions for installed offline packs. Recheck the 200,000-character state bound, DOM row counts, filters and starter size before scaling. The Phase 7 rotation fit seven days. Phase 8 extends the forecast. Recompute the coverage bound when adding skills.

### Phase 6 company guides

[Editorial paths](../lib/companies.ts) reference [stable recipes](../lib/recipes.ts). Keep evidence and exercise content outside the grading module. Per-path owner checks enforce HTTPS hosts, no credentials or query, valid date and year bounds, distinct sources, known evidence kinds and documented use for any past paper. Null years stay outside dated rows. Build verification imports and tests the data. These structural checks cannot verify the truth of publisher claims.

The directory indexes text once and uses a Map for path lookup. Search is local, bounded to 80 input characters and linear in indexed text. Display 12 matches at a time. Render only the chosen guide, exercise view or 5–10 year window. The current bundle holds all five paths. For hundreds, retain a compact search index and introduce separately downloadable, versioned packs by measured need. Pin all installed content needed for draft recovery before switching the cache pointer. Retain issued recipe definitions in compatible readers.

Company drills use the existing optional timer and grading transaction. The additional recipe field pins the selected path and enforces the expected topic order, size and duration when reading a v4 mock. For each specified skill take one unseen-first public item. A familiar skill cannot disappear from the round. Track repeat counts and preview actual unseen totals. The recommendation uses only topics in that path. Self-checks live solely in React component state. Pack catalogue 6 recognises all previous manifests and requires version 6 on new downloads.

### Phase 5 coverage and recovery

[Coverage](../lib/coverage.ts) filters the public catalogue. Seen IDs retain set semantics. Opening moves an ID to the end of the ordered set, providing recency without a new field. Earlier profiles retain their existing order. Exact past revisits cannot be reconstructed. For each slot prefer unseen, then balance subject use, rotate by last exposure and break ties by configured order. Within the subject balance skills, avoid the most recent graded batch and prefer less recently used skills and IDs. Remove each selection from the remaining candidates. Bound work to 24 scans of at most 100 current candidates. The fixed shared challenge remains stable.

[Recommendations](../lib/discovery.ts) work inside the current search. Prefer a skill with unseen examples. Within that group prioritise unresolved misses, then assisted or late correct answers, older pending work, more unseen options and lower recency. Mock results target the skill with most mistakes. Blanks do not count as errors. Public success cannot resolve a pending check.

[Offline](../lib/offline.ts) recognises installed manifests with absent catalogue or versions 3, 4 or 5. New downloads require catalogue 5. The paused mock can open pack management. Restore stays disabled during the draft. Keep database schema 1, profiles v3/v4, state v2 and backup format 1. See [upgrade and rollback](PHASE-5.md).

### Phase 4 mock state and scoring

[The engine](../lib/mock.ts) selects public IDs using unseen-first subject rotation. It spreads a subject’s examples across skills. Preview and start use the same ordering. The write transaction compares the profile token before constructing the final plan. Pin all IDs, revisions and repeat flags at start, expose only visited slots during the assessment and expose every solution on submission. Bound the plan at 24. Draft fields include choice, explicit skip, flag, visit, current index, start, optional deadline, last event time and resumption.

[Profile storage](../lib/database.ts) keeps database schema 1. Read existing v3 snapshots with no mock. Start a mock by atomically writing profile v4 with the same state v2 and a mock record. Older readers reject that format, protecting it from accidental writes. A draft cannot coexist with a normal session or undo snapshot. A submitted report can coexist with a later practice session. Restore clears the report after warning, and reset clears it with the profile. Backup format 1 carries graded attempts and seen IDs without answers, drafts or reports.

[The hook](../components/useStudy.ts) checks an absolute deadline on wake, at intervals and when writing a draft. Time at the transaction boundary decides eligibility. The first expiry or submission commits grading, review updates, exposure and the submitted marker together. Attempt IDs derive from the round UUID and slot index. A repeated finalisation cannot append another attempt. Conflicting tabs refresh. Submission uses the deadline timestamp if expired, even when reopened much later. Answers saved before expiry receive normal public grading with no per-question deadline. Unanswered slots never call grade. Review retains the independent delayed requirement. See [behaviour and rollback](PHASE-4.md).

At Phase 4, offline catalogue 4 preserved the prior digest and cache pointer protocol. Readers detect older manifests lacking the catalogue field or carrying 3. At that milestone updates required catalogue 4. Download before disconnecting. The shared starter includes the mock interface without any learner records.

### Phase 3 catalogue and delivery

[Authoring](CONTENT.md) separates stable IDs from display names. The [catalogue](../lib/catalogue.ts) indexes current items by ID and history by ID and revision. An open set renders and grades the pinned revision. Attempts reference it. Exposure and XP remain keyed by ID. The first 20 prompts remain addressable at revision 1. At Phase 3 there were 48 current records and one superseded wording. A new subject never becomes a valid v1 variant by accident.

[Discovery](../lib/discovery.ts) indexes public skill metadata locally. The last-minute selection uses pending attempts and the existing public practice path. Each target rotates three skills per local day. Today's due checks can override the base rotation.

The source is grouped by curriculum area. One static delivery includes all 12 skills. Pack catalogue 3 uses the previous pointer protocol. An earlier manifest lacking a catalogue number identifies the five-skill edition. Show an update online. Enforce 1,300,000 bytes and 40 files. See [upgrade evidence and recovery](PHASE-3.md). Keep database schema 1, profile v3 and backup format 1.

### Phase 2 continuity

**Single guest profile.** [Native IndexedDB](../lib/database.ts) stores one bounded JSON snapshot at database `prepverse-study`, schema 1, store `profiles`, key `guest`. Profile version 3 wraps version 2 study state, a random write token, one session and at most one pre-restore snapshot. The database version, profile format, state format and file format evolve independently. A new profile reads the v2 localStorage source first and uses v1 only if v2 is absent. Validate and read back the new snapshot inside one readwrite transaction. No legacy writes occur. Confirmed reset commits a new empty profile and token before removing the two migration keys. Report any failed legacy cleanup. Do not reset unreadable or newer records automatically.

**Concurrency.** [The study hook](../components/useStudy.ts) displays committed state. Every change compares the token and writes a new one in the same transaction. BroadcastChannel announces invalidation without carrying history. Suspended tabs recheck on mutation. A stale tab must refresh. Resume takes ownership by rotating the token. A conflicting write is rejected even without BroadcastChannel. There is one shared active set per browser profile and origin. Separate devices have separate databases.

**Checkpoints.** [Session logic](../lib/session.ts) pins the ordered IDs and revisions, question index, current opening and selected answer, hint, first result IDs, last action time and absolute deadline. The profile consumes only the current question's exposure. Advancing reserves the next item. Submission updates the queue and checkpoint atomically. The first graded answer stays locked until advancing. Reload offers resume or discard. Resume later leaves the deadline running. A backwards device clock relative to the last committed step blocks continuation until corrected. Large forward jumps behave like elapsed time. An incompatible set can be discarded while preserving valid study state.

**Backup.** [File format 1](../lib/backup.ts) accepts a maximum 500 KiB of JSON, with a stricter 200,000-character bound on the embedded state. It includes submitted history, target, seen IDs and pending reviews. It excludes active drafts, rollback copies, tokens and cached assets. Files are plaintext and unauthenticated. Validate all record references, versions, fields, keys and bounds before the preview. Merge identical attempt IDs once. Reject conflicting IDs and incompatible fresh attempts. Apply the backup target, retain the latest 500 by timestamp, keep unresolved reviews and union seen IDs. Undo restores the previous state with the combined seen set. Starting a set, changing target, another restore or reset expires that undo point. A local backup is a personal study record, never trusted evidence for hiring.

**Offline starter.** [The build script](../scripts/pack.mjs) emits `starter.json` with paths, lengths and hashes and copies [the worker](../scripts/worker.js) only into `out/`. [The downloader](../lib/offline.ts) uses an origin lock. Fetch only allowlisted same-origin assets without credentials, redirects or private query strings. Verify sizes and SHA-256 digests before and after caching. Activate by writing a single pointer in `prepverse-index` to a complete `prepverse-pack-*` cache. A failed download leaves the previous pointer. Clean up old staging caches after success or removal. The worker uses network-first HTML for three exact paths and cached immutable assets. It does not store personal records. Pack integrity checks detect incomplete or mismatched files. Trust in the publisher still depends on the origin.

See [verification and rollback](PHASE-2.md). The Phase 1 storage description below records the earlier migration source.

### Implemented in Phase 1

The original catalogue contained 20 revision-1 items. The browser receives the answers in the static bundle. Freshness measures exposure through the app in the current profile. A determined reader can inspect the bank.

[Round](../components/Round.tsx) opens only the displayed question. [Practice](../lib/practice.ts) tracks correct, helped and late separately. A deadline is exclusive. Untimed rounds have no deadline. Each non-independent submission replaces that skill's pending attempt. The earliest eligible unseen check takes priority on Today. A fresh check must open at least 86,400,000 ms after the triggering submission, match its pending ID and be answered correctly without help or expiry on first submission. An abandoned check remains seen. Regular, early and fixed challenge rounds use public items. Repeats cannot clear a pending review. XP sums the best retained result per item, with 10 for independent, 5 for assisted or late correct and 0 for a miss.

[Storage](../lib/storage.ts) reads `prepverse.study.v2` first. Each validated snapshot contains the target, up to 500 newest-first attempts, unique seen item IDs and one unresolved attempt per skill outside the window. For an absent v2, map the ten v1 topic/variant pairs explicitly and replay the earlier clearance rule. Validate, persist and read back v2. Keep `prepverse.study.v1` unchanged until confirmed reset. Never silently downgrade a malformed or unsupported record. Reset removes both study keys only. Historical v1 exposures without submissions cannot be reconstructed. A migration cannot infer activity older than v1's retained window.

The [hook](../components/useStudy.ts) checks the last saved bytes before writing. Unexpected changes, rejected writes or decode errors show a temporary-session warning. When a fresh exposure cannot be saved, show a public practice item instead. The comparison and write are separate operations. Concurrent changes still need a transactional store. Reload retains committed attempts but loses the open round. Elapsed time trusts the device clock.

The challenge and guide use [one release policy](../lib/publicPages.ts). With explicit production settings, approved pages alone receive canonical links, indexing and [sitemap entries](../app/sitemap.xml/route.ts). Private results live in memory. [Share text](../lib/share.ts) uses the origin and fixed path, plus an optional aggregate sentence. See [Phase 1 evidence](PHASE-1.md) for release tests. No external services, analytics or server writes are needed.

### Target architecture for later releases

Use **Next.js App Router with static export, React and strict TypeScript**. Pre-render the topic pages, notes and examples. Keep interactive practice behind a client component boundary. Use server components for static guide markup. Keep content and scheduling independent of the UI. Implement one deployable site, one repository, no always-on server. Native browser storage is enough for the first pilot. A static export remains portable.

~~~mermaid
flowchart TD
    A[Reviewed Markdown and JSON in Git] --> B[Validate references and test solutions]
    B --> C[Next.js static export]
    C --> D[Amplify Basic CDN]
    D --> E[Public guides, challenges and printable sheets]
    D --> F[Versioned packs and practice app]
    F --> G[Service worker and Cache Storage]
    G --> H[React practice session]
    H <--> I[TypeScript grading and scheduling]
    I <--> J[IndexedDB attempts and reviews]
    J <--> K[Local backup file]
    H -. later .-> L[Isolated browser runner]
    J -. optional sync later .-> M[Amplify Auth, Data API and PostgreSQL]
~~~

| Code boundary | Responsibility | Decision |
| --- | --- | --- |
| content/ | Skill graph, packs, notes, rights, fixtures | Markdown for explanations, versioned JSON for graded data. Validate with Zod at build. |
| app/ | Public pages and sitemaps | One canonical page per useful concept. Reuse the same examples in practice. |
| components/ | Session UI, mock navigation and accessibility | React reducer with explicit states. Native form controls and CSS tokens. |
| lib/engine/ | Select, grade, schedule, explain | Pure TypeScript. Inject clock and seeded randomness. Run unit tests with Vitest. |
| lib/database.ts | Guest profile, checkpoints, migrations, export | Native IndexedDB. One atomic transaction per submission. |
| lib/offline/ | Service worker and pack manifests | Keep app shell small. Download subjects only on request. |
| lib/runner/ | Later SQL and code adapters | Load on demand, outside the trusted page. Always offer a trace alternative. |

For the design file only, use plain HTML, CSS and JavaScript with localStorage. Do not migrate demo scores into the production pilot.

## Contracts

Use stable opaque IDs. Keep content revisions immutable. One primary skill per scored prompt prevents a single error from penalising an entire subject. Secondary tags are for search. A skill may have prerequisites, but those links never silently award mastery.

| Entity | Required information |
| --- | --- |
| Skill | id, subject, title, aliases, prerequisite IDs, note ID, revision |
| Item | id, revision, skill ID, family ID, variant role, format, difficulty, prompt, answer key or rubric, distractor reasons, cues, explanation, expected seconds, source and reviewer status |
| Pack | id, revision, locale, byte size, content hashes, item IDs, required runner, compatible schema |
| Round | role, company label, region, cohort, sections, weights, clocks, rules, source per claim, checked date, coverage |
| Session | id, local profile ID, goal, planned item revisions, mode, accommodations, start and deadline, current step, status |
| Attempt | unique event ID, session and item revision, primary skill, family, first result, assistance before submission, timer result, elapsed active time, selected cause, confidence, grade source, date, clock settings |
| Review | profile and skill, next due date, interval step, supported and independent counts, last scheduled variant, reason |
| Note or bookmark | local profile, skill ID, text, updated date, deletion marker for sync |

Keep code drafts and free text local. Store only the result data needed for recommendations. Use the attempt log to rebuild review state after a scoring fix. Mark withdrawn keys as excluded and inform affected students. Never change history in place without keeping the corrected revision.

### One item, abridged

~~~json
{
  "id": "sql.club-count.1",
  "revision": 1,
  "skillId": "sql.count-matches",
  "familyId": "club-members",
  "role": "diagnostic",
  "format": "choice",
  "level": 1,
  "prompt": "Music has no members. After clubs LEFT JOIN members, grouped by club, what is COUNT(*) for Music?",
  "choices": [
    {"id": "a", "text": "0", "reason": "counted_matches_instead_of_rows"},
    {"id": "b", "text": "1"},
    {"id": "c", "text": "NULL", "reason": "confused_empty_key_with_count"}
  ],
  "correctId": "b",
  "cues": ["Write the unmatched club row before counting."],
  "explanation": "The unmatched club still produces one row. COUNT(m.id) counts matches if m.id is a non-null member key.",
  "expectedSeconds": 60,
  "source": "original",
  "status": "draft"
}
~~~

Only approved items enter published packs. Validate uniqueness, skill graph cycles, missing keys, answer references, ambiguity, dialect and runtime versions. Run SQL on both sample and counterexample data. Run coding reference solutions against normal, boundary and adversarial inputs. Check every wrong answer has an explanation. Have another reviewer try the item blind. Provide a correction link and visible changelog.

## Session and adaptive rules, version 1

**State transitions** · Prepare → active → submitted → feedback → next → summary. In a mock, defer all feedback until the section closes. Persist selection and start time on entry, then first outcome and next review together with a unique submission ID. On resume reconstruct the deadline from timestamps. A clock anomaly flags an interrupted result. Do not rely on background timer ticks.

### Keep three views of performance

1. **Knowledge.** In the last eight eligible first attempts per skill, count independent correct answers divided by eligible attempts. Use graded, unassisted first tries on distinct items. Include an independently submitted wrong answer even if help was taken afterward. Track skips, timeouts without answers and supported attempts separately. Display raw counts. With fewer than three eligible attempts show “Collecting examples”.
2. **Pace.** Display on-time completion and median time for correct, unaided attempts by format, difficulty and clock setting. Suggest a pace drill only after at least two timed misses and two comparable untimed successes. One timeout warrants a retry. Do not claim a cause.
3. **Explanation.** Track checklists from self or peer separately. Ask the student to name the approach, defend a trade-off and test an edge case. Self-grades cannot promote an automatically assessed skill.

### Decide what comes next

- **New learner** — use three varied low-stakes probes from the selected target. Let the student start a specific topic instead.
- **After a miss, skip, timeout or hint** — offer a short cue or prerequisite, an optional different example after one unrelated item, then a fresh check the next day. Preserve the first outcome. Same-session repeats cannot promote the interval.
- **After a clean solve** — schedule a check in one day. For consecutive successful due checks on separate days, use 3, 7, 14 and 30 days, then maintain monthly. A miss returns to the one-day step. Use calendar dates in the chosen study timezone. Do not advance twice on one day.
- **Evidence of recovery** — a previously missed skill has a correct, unassisted first submission on a new family at least 24 hours later. Count that skill once per measurement window. Mark “Retained” only after a second independent delayed success on another family. If variants are exhausted, explicitly label repeats and request more content.
- **Session mix** — for five slots, reserve two for due checks, two for current gaps and one for discovery. With shorter sessions take a due item first, then a gap, then discovery. Exclude blocked prerequisites, seen variants when fresh ones exist, and reserved evaluation items. A manual topic filter takes priority. Fill empty slots from other eligible groups. Never fabricate a result for an untested skill.

Within a group use a transparent ordering. For each skill let W be independent wrongs, N eligible attempts, H assisted attempts without an independent submission, and T unanswered timeouts or skips, over the same recent eight events. Count each event in exactly one category. All weights below are pilot defaults.

~~~text
need      = (1 + W + 0.5 * H + 0.5 * T) / (2 + N + H + T)
overdue   = clamp(daysLate / 7, 0, 1)
relevance = selected round weight / maximum selected weight, else 0
priority  = 0.50 * need + 0.30 * overdue + 0.20 * relevance
~~~

For two wrong answers in three independent attempts, one assisted attempt, seven days overdue and full relevance, priority is 0.792 rounded. For three clean attempts due today at full relevance it is 0.30. Unknown skills go to discovery. Break ties by least recently practised then stable ID. Show “Two misses in three tries · due a week ago” instead of a mysterious numeric rank. Expose the reason and let students override it.

## Offline and privacy

- Precache a small versioned shell and fallback page. Cache immutable hashed packs only when selected. Verify bytes, schema and hash before switching the active manifest. Keep the last good version through interrupted downloads. Never change a session's answer key mid-round.
- Save answers locally even when online. Distinguish “saved here”, “temporary session” and “synced”. Offer JSON export, validated dry-run import, merge by event ID, delete-all and a printable summary. Private browsing, eviction or clearing site data can erase local progress. Explain this before the first long mock. See [web.dev offline storage](https://web.dev/learn/pwa/offline-data/).
- Offline mode needs a completed download. Show which packs and runners are ready, space used and an offline check. Offer a print layout with separate questions, workings and answer key. Do not cache authenticated responses in the public service worker.
- Start with no trackers or remote analytics. With consent, a pilot participant can export an aggregate report without name, answers, code, voice or pasted job text. Do not collect sensitive hiring documents. Avoid persistent sessions on shared computers.
- If students repeatedly request multi-device sync, add a separate opt-in Amplify backend with auth, PostgreSQL and Data API. Derive owner from verified identity. Enforce row-level policies for every operation, test two users and anonymous access, and keep privileged credentials off clients. Sync only immutable events, bookmarks and settings in batches. Track sync cursors and deletion markers. Let the user preview a guest merge. Exclude personal notes by default. Support account export and deletion, including offline resync safeguards. Keep the local path alive on outages. [AWS backend guide](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-backend.html)

## Coding and AI decisions

**Pilot** · Ask for the approach, output prediction, bug fix or a written implementation with a solution rubric. Give sample tests and an expected complexity. Label self-checks honestly. Do not claim a full online judge.

**First execution milestone** · Start with SQLite compiled to WebAssembly and small disposable datasets, then a JavaScript interpreter such as QuickJS compiled to WebAssembly. Consider Python only after measuring download size and memory. Use trace exercises for C and Java until there is a suitable runtime. Mark SQL dialect explicitly. Compare result multisets including duplicate rows and NULLs unless order was requested. Reset fixtures for every run. Use additional inputs to catch hard-coding.

**Boundary** · Use a dedicated credential-free runner origin and a restricted sandboxed frame around a disposable worker. Pass only test data through a validated message channel. No arbitrary host bindings, app credentials, network imports or real databases. Use restrictive CSP, interpreter memory and instruction limits, a parent watchdog and bounded output. Terminate and discard after each run. Test with slow code, oversized output and denied network access. A worker alone does not isolate untrusted code. See [MDN sandbox restrictions](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe) and [worker capabilities](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers). Browser test data can be inspected. Use for practice only. Defer competitive judging and server-side execution.

**AI policy** · Use authored misconception feedback, local search, deterministic scoring and rubric comparisons from day one. Later, try a small opt-in local model on capable devices for rephrasing an explanation. Feed it only approved snippets and the student's selected question. Require a link to the exact note, abstain when evidence is missing and offer the static explanation immediately. Test with a blind set of correct, misleading and unanswerable prompts before rollout. No model decides correctness, company history or readiness. A paid API, if ever approved, needs a server-side secret, strict quotas, spend shutoff and a data policy. It is outside the free plan.

## AWS Amplify Gen 3 · proposed $0 launch

As checked 29 December 2026, [Amplify Basic pricing](https://aws.amazon.com/amplify/pricing/) and [allowance enforcement](https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html) describe a $0 monthly plan. Confirm **Basic** on the new service. Account lifecycle is a separate question. A standard [AWS Free account plan](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html) can close when credits run out or after six months. Check which arrangement applies and calendar any expiry. Never assume promotional credits ensure ongoing availability.

| Monthly constraint | Proposed budget and response |
| --- | --- |
| 1 million CDN requests and 100 GB transfer | On Basic, exceeding either stops delivery until reset or upgrade. Count crawlers and asset requests. Use hashed cacheable files, small packs, no autoplay video and no eager runtimes. |
| 5 vCPU-hours and 400 GB-hours hosting compute including builds | Use static output, batch content updates, limit preview builds. Exhaustion can block builds and pause server compute. Keep a tested local export. |
| Optional 100 BCU-hours per backend and 1 GiB branch storage ceiling | Provision no backend at first. If added later, monitor usage and storage separately. Inactive free backends can pause after seven days and need manual resume. |
| Other services | Use the included amplify.app address. Avoid paid DNS, S3 buckets, Bedrock, add-on rules and excess log usage. Separate AWS services may bill independently. |

**Capacity estimate** · At 12 CDN requests and 0.75 MB transferred per session, the theoretical cap is the smaller of 1,000,000 / 12 and 100,000 / 0.75, about 83,333 sessions per month. Reserve 30% for crawlers, previews, variance and overhead, leaving about **58,000 sessions**, not unique people. A 5 MB average reduces that budget to 14,000. These are illustrative targets. Measure real traffic and all apps sharing the account. At 50% review forecasts, at 70% pause heavy downloads and promotion, at 85% switch to the smallest cached practice path and warn about availability. Previously saved packs remain the fallback.

### Release runbook for the future app

1. Lock dependencies and run clean install, typecheck, content validation, unit tests, production static build and browser smoke checks. Expect output in `out/`. Keep generated data separate from drafts.
2. Follow the [Gen 3 deploy guide](https://docs.aws.amazon.com/amplify/latest/userguide/getting-started.html) and [static framework notes](https://docs.aws.amazon.com/amplify/latest/userguide/frameworks.html). Use a static deployment, no backend block and no SSR adapter. Review generated `amplify.jsonc` before deployment. Use one preview and one production environment. Avoid automatic previews on every edit.
3. Keep the preview out of the search index. Test direct links, 404 status, canonical URLs, cache headers, offline restart, update while answering, browser back and a real low-end phone. Ensure no draft answers or user files enter published assets. Released practice keys are intentionally client-visible.
4. Promote a reviewed build, verify production and sitemap, and record the artifact revision. Monitor the Amplify usage page and AWS billing. Keep the previous build for rollback and test backwards-compatible local storage migrations. Never silently switch to a paid plan.

**Release tests** · A second click cannot double-score. A hint before a correct answer gives no independent win. A timeout followed by success preserves both results. A fresh day across timezones cannot double-promote. An invalid import leaves history intact. A storage error offers export. An empty bank shows the gap. A stale pack can finish an old session. A mock never reveals solutions early. Keyboard-only use, zoom, reduced motion and offline reload must pass.
