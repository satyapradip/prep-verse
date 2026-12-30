# DBMS with SQL · Authoring ledger

31 December 2026 IST · [Acceptance evidence](PHASE-11.md) · [Index](../lib/content/dbIndex.ts) · [Student notes](../lib/content/dbNotes.ts) · [Original syllabus map](CURRICULUM.md)

## Scope and status

Four independent editorial forms cover the same 40 concepts. Each row changes the decision, data or reasoning demanded at each level. These are original practice questions. No claim of employer use, examination frequency, measured difficulty or independent educator approval. All 178 revision-1 keys have a worked rationale, two progressive hints, an objective and three specific distractor explanations. [Answer checks](../tests/phase11.test.mts) pin the intended option by answer text independently of letter position. They catch transcription errors. The rationale, references and fixtures support correctness. Expert review and student calibration remain open.

## Public coverage matrix

Each row has four IDs. Append `-b`, `-i`, `-a` or `-p` to the base ID and use revision 1. Each cell gives the learning objective and correct letter in the published order. Each form places ten keys at each of A through D. Chapters use rows 1–4, 5–10, 11–19, 20–26, 27–32 and 33–40 respectively. The self-study card text remains unchanged.

| # | Concept | Base ID | Beginner | Intermediate | Advanced | Pro |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | File system vs DBMS | `models.files` | Locate a shared constraint · B | Choose storage for a workload · B | Trace a lost update · C | Design concurrent admission · D |
| 2 | Three-schema architecture | `models.schemas` | Identify an external schema · A | Assign a storage decision · C | Trace schema mappings · A | Repair a leaky client boundary · A |
| 3 | Data independence | `models.independence` | Recognise physical independence · B | Preserve an old interface · D | Check reconstruction assumptions · C | Plan a compatible migration · D |
| 4 | ER and EER diagrams | `models.er` | Identify a relationship attribute · B | Map mandatory participation · B | Apply EER specialization constraints · A | Identify a weak entity · D |
| 5 | Superkey | `relational.super` | Test uniqueness by containment · D | Count supersets · D | Propagate dependencies · A | Refute a uniqueness claim · C |
| 6 | Candidate key | `relational.candidate` | Apply minimality · A | Enumerate alternate keys · C | Distinguish minimal from shortest · B | Construct a key from local identifiers · A |
| 7 | Primary key | `relational.primary` | Recognise primary constraints · D | Test a composite identifier · B | Trace SQLite row identifiers · D | Separate identity from business rules · D |
| 8 | Foreign key | `relational.foreign` | Detect an orphan · B | Follow cascading deletes · C | Check composite references · B | Enforce tenant isolation · D |
| 9 | Relational algebra | `relational.algebra` | Apply set projection · A | Apply set difference · B | Compute division · D | Diagnose accidental join restrictions · A |
| 10 | Relational calculus | `relational.calculus` | Distinguish query descriptions · A | Translate existential binding · D | Evaluate vacuous truth · B | Bound a negative query · C |
| 11 | DDL and DML | `queries.ddl` | Distinguish structure from data · C | Trace conditional updates · D | Separate row and group filters · A | Diagnose aggregate weighting · B |
| 12 | DCL and TCL | `queries.dcl` | Identify privilege control · A | Trace rollback boundaries · A | Reason about nested savepoints · A | Audit effective access · C |
| 13 | Inner join | `queries.inner` | Match on equality · D | Count duplicate pairs · C | Trace null-safe matching · D | Repair fan-out in totals · D |
| 14 | Outer join | `queries.outer` | Read null extension · C | Place a filter in ON · B | Diagnose a false anti-join · C | Preserve zero activity in totals · C |
| 15 | Self and cross joins | `queries.self` | Count combinations · A | Resolve a self reference · B | Enumerate unordered pairs · D | Debug consecutive event logic · B |
| 16 | Subqueries | `queries.sub` | Read a scalar aggregate · B | Trace correlated existence · B | Predict NOT IN with missing data · A | Keep tied maxima · D |
| 17 | Views | `queries.view` | Identify a virtual table · A | Trace a view after mutation · B | Check a write through a view · C | Avoid double aggregation bias · B |
| 18 | Stored procedures | `queries.procedure` | Invoke a stored routine · B | Select a routine type · A | Locate transaction control · D | Design a retryable routine · A |
| 19 | Triggers | `queries.trigger` | Select an automatic action · D | Count row trigger effects · C | Distinguish assignment from change · D | Check audit durability · B |
| 20 | Functional dependency | `normal.dependency` | Find a dependency violation · D | Apply transitivity · B | Remove a redundant determinant attribute · D | Test a lossless join · B |
| 21 | First normal form | `normal.first` | Recognise repeating values · D | Preserve ordered repetitions · A | Avoid accidental pairing · C | Model optional repeating facts · B |
| 22 | Second normal form | `normal.second` | Identify a partial dependency · D | Remove partial dependence · A | Inspect alternate candidate keys · B | Separate full and transitive dependencies · A |
| 23 | Third normal form | `normal.third` | Recognise an indirect fact · D | Prevent a deletion anomaly · C | Apply the prime attribute exception · C | Preserve constraints locally · C |
| 24 | BCNF | `normal.bcnf` | Recognise a BCNF violation · C | Choose a lossless BCNF split · D | Trace a dependency after splitting · A | Find a hidden projected dependency · D |
| 25 | Fourth normal form | `normal.fourth` | Identify independent multivalued facts · C | Reduce cross-product storage · A | Distinguish BCNF from 4NF · D | Refute independence before splitting · D |
| 26 | Denormalization | `normal.denorm` | Recognise deliberate redundancy · A | Repair an incremental total · A | Estimate a read-write trade-off · D | Manage bounded staleness · A |
| 27 | ACID | `transactions.acid` | Identify durability · B | Recognise a dirty read · A | Compare snapshots · C | Diagnose write skew · C |
| 28 | Transaction states | `transactions.states` | Identify active execution · A | Locate the commit boundary · D | Trace failure recovery · B | Recover durable log records · B |
| 29 | Serializability | `transactions.serial` | Recognise a conflict · C | Infer precedence · D | Detect a conflict cycle · B | Separate view and conflict equivalence · C |
| 30 | Locking | `transactions.locks` | Check shared lock compatibility · B | Apply two-phase locking · D | Trace a strict writer · D | Protect a predicate · B |
| 31 | Timestamp ordering | `transactions.stamp` | Order timestamps · D | Apply the timestamp read rule · B | Check read timestamp on write · A | Apply Thomas’s write rule · A |
| 32 | Database deadlock | `transactions.dead` | Identify circular waiting · D | Locate cycle members · C | Apply wait-die prevention · C | Choose a minimum victim set · A |
| 33 | B-tree | `storage.btree` | Identify height balance · C | Count child pointers · D | Compute a height capacity · B | Estimate split consequences · A |
| 34 | B+ tree | `storage.plus` | Locate data entries · B | Trace a separator equality · A | Count leaf reads · C | Diagnose a non-covering range scan · A |
| 35 | Hash index | `storage.hash` | Choose an access pattern · A | Resolve collisions · A | Estimate unsuccessful lookup · B | Diagnose skew · B |
| 36 | File organisation | `storage.file` | Choose a heap layout · B | Estimate packed storage · C | Trace a sorted file search · A | Compare physical clustering · D |
| 37 | Document database | `storage.document` | Model a bounded aggregate · C | Preserve a historical snapshot · C | Bound nested growth · C | Avoid unbounded embedding · C |
| 38 | Key-value database | `storage.kv` | Use direct key access · C | Model compound identity · C | Track expiration · B | Plan secondary access · C |
| 39 | Columnar and wide-column stores | `storage.column` | Recognise analytical projection · C | Distinguish wide-column modelling · D | Estimate projection savings · A | Reduce sequential write concentration · B |
| 40 | Graph database | `storage.graph` | Represent a relationship property · C | Follow directed edges · A | Distinguish paths and endpoints · B | Bound a cyclic traversal · C |

## Reserved transfer ledger

Prefix each suffix with the skill ID and a dot. These separate checks are excluded from public plans, previews, note links and early retries. Reservation happens at opening. Public source files remain inspectable. Availability through the app depends on the learner’s own first exposure and delayed review state.

| Skill and source | Public | Transfer 1 | Transfer 2 | Transfer 3 |
| --- | ---: | --- | --- | --- |
| [models](../public/dbms/models-v1.txt) | 16 | `merge-r` Select a shared integrity boundary · A | `mapping-r` Separate schema and instance · A | `subtype-r` Interpret partial disjoint specialization · A |
| [relational](../public/dbms/relational-v1.txt) | 24 | `closure-r` Chase a dependency cycle · D | `roster-r` Express an anti-match · B | `union-r` Track set cardinality · D |
| [queries](../public/dbms/queries-v1.txt) | 36 | `empty-r` Check empty aggregates · D | `ties-r` Define deterministic selection · D | `distinct-r` Distinguish value and row counts · B |
| [normal](../public/dbms/normal-v1.txt) | 28 | `augment-r` Apply augmentation · C | `insert-r` Identify an insertion anomaly · A | `keyless-r` Reason without nontrivial dependencies · C |
| [transactions](../public/dbms/transactions-v1.txt) | 24 | `recover-r` Check recoverability · C | `wal-r` Apply write-ahead logging · B | `upgrade-r` Detect lock conversion deadlock · D |
| [storage](../public/dbms/storage-v1.txt) | 32 | `sparse-r` Use a sparse index · B | `cache-r` Estimate expected read cost · B | `prefix-r` Choose a composite range index · D |

## Verification and sources

Reviewed 31 December 2026 IST. Sources inform semantics only. Each 13-field row in the files above records the particular case, correct option, derivation and counterarguments. Keep assumptions local to the question. Use decimal units and exact counts where specified. The weights on timers and the level progression are editorial.

- **Models and relational concepts** use [Database System Concepts, 7th edition, author materials](https://db-book.com/slides-dir/index.html), [introduction](https://db-book.com/slides-dir/PDF-dir/ch1.pdf), [relations](https://db-book.com/slides-dir/PDF-dir/ch2.pdf), [ER](https://db-book.com/slides-dir/PDF-dir/ch6.pdf) and [formal languages](https://db-book.com/slides-dir/PDF-dir/ch27.pdf). Enumerate legal pairs before inferring identity. Algebra uses set semantics. In calculus, fix the outer tuple and seek a witness or a counterexample. SQL has separate multiplicity and null rules. Three-level questions name the boundaries in the prompt.
- **SQL and relational constraints** follow the named engine. SQLite references cover [SELECT](https://www.sqlite.org/lang_select.html), [aggregates](https://www.sqlite.org/lang_aggfunc.html), [expressions](https://www.sqlite.org/lang_expr.html), [foreign keys](https://www.sqlite.org/foreignkeys.html), [rowid allocation](https://www.sqlite.org/autoinc.html), [RETURNING](https://www.sqlite.org/lang_returning.html), [savepoints](https://www.sqlite.org/lang_savepoint.html), [views](https://www.sqlite.org/lang_createview.html), [triggers](https://www.sqlite.org/lang_createtrigger.html) and [serialized writes](https://www.sqlite.org/isolation.html). The [SQLite suite](../tests/sql.test.mts) runs all 30 displayed SQL programs on separate in-memory databases using SQLite 3.51.2. Each fixture states its seed, expected rows or expected failure and postcondition. Array rows preserve repeated column names. Compare multisets with multiplicities unless the query specifies total order. Test zero matching rows separately from one aggregate row with null values.
- **Procedures and privileges** use PostgreSQL [CALL](https://www.postgresql.org/docs/current/sql-call.html), [functions and procedures](https://www.postgresql.org/docs/current/xproc.html), [privileges](https://www.postgresql.org/docs/current/ddl-priv.html) and [GRANT](https://www.postgresql.org/docs/current/sql-grant.html). These are reference-based decisions. No PostgreSQL server was run. An explicit surrounding transaction limits procedure transaction control. An inherited grant can survive direct revocation. The retry design assumes a stable ID and an atomic claim with the debit.
- **Normal forms** follow [relational design](https://db-book.com/slides-dir/PDF-dir/ch7.pdf). Compute closures before checking minimality, consider all candidate keys and test every nontrivial projected rule. For a proposed split, rejoin the projections and check for invented tuples. The key enumerator and explicit counterexamples cover partial dependencies, prime attributes and a hidden transitive dependency. Independent multivalued facts justify a split only when cross-combinations are legal.
- **Transactions** use [transaction histories](https://db-book.com/slides-dir/PDF-dir/ch14.pdf), [concurrency](https://db-book.com/slides-dir/PDF-dir/ch17.pdf), [recovery](https://db-book.com/slides-dir/PDF-dir/ch18.pdf), [PostgreSQL isolation](https://www.postgresql.org/docs/current/transaction-iso.html) and [write-ahead logging](https://www.postgresql.org/docs/current/wal-intro.html). Draw an edge for each earlier conflicting access to the same item by another transaction. A wait graph uses a different edge direction from requester to holder. The write-skew case assumes only concurrent write conflicts are detected. Timestamp and locking cases specify their textbook protocol. History simulations are independent of SQLite.
- **Storage** uses [indexing](https://db-book.com/slides-dir/PDF-dir/ch14.pdf), [PostgreSQL index types](https://www.postgresql.org/docs/current/indexes-types.html), [MongoDB embedding](https://www.mongodb.com/docs/manual/data-modeling/embedding/), [Redis GET](https://redis.io/docs/latest/commands/get/), [Bigtable](https://cloud.google.com/bigtable/docs/overview), [Parquet](https://parquet.apache.org/docs/overview/) and [Neo4j graphs](https://neo4j.com/docs/getting-started/appendix/graphdb-concepts/). Follow the stated page and key layout. Round record capacity down and required pages up. Traverse directed edges by layer, distinguishing paths from endpoints. Workload numbers are exercise inputs.

## Reproduce and correct

Run `node --import ./scripts/validate.mjs --test tests/sql.test.mts tests/phase11.test.mts` on the verified Node version. A fixture caught SQL alias shadowing in the team-max query before publication. The corrected version qualifies both aliases, preserving both ties and the second team. A fresh database also tests fan-out, a missing required value, composite foreign keys and cascade. Never supply a learner string, backup, remote input or dynamic table name to this test harness.

Before a future correction archive this index and files. Give corrected content a new immutable revision and publish a new form version when membership or ordering changes. Retain old scoring, URLs and backup readers. Independently review keys, ambiguity, alternatives, duplicate solution paths and accessibility before any release.
