// In the same order as the immutable DBMS concept cards.
export const dbNotes = [
  [
    "Shared stock → one enforced quantity rule",
    "A script can bypass a form. A shared constraint covers imports too.",
  ],
  [
    "Student portal → campus schema → disk pages",
    "Roles can have different views of the same facts. A page address belongs to storage.",
  ],
  [
    "Index added → same query. Tables split → compatibility view.",
    "Ask which interface must stay fixed. Physical independence protects the logical model.",
  ],
  [
    "Employee → Engineer, Manager",
    "Total means everyone has a subtype. Disjoint means nobody has both. Test each condition separately.",
  ],
  [
    "ID → row, so (ID, colour) → row",
    "An extra column preserves uniqueness but may destroy minimality.",
  ],
  [
    "Student ID or university email",
    "If both are mandatory and independently unique, each is a candidate. Minimal means no removable field.",
  ],
  [
    "Room 4 in East and room 4 in West",
    "Use the whole building and room pair. Repeating one component is fine.",
  ],
  [
    "Invoice → Customer",
    "A reference checks existence. Add a non-null requirement if every invoice needs a customer.",
  ],
  [
    "Select passing rows → project names",
    "Selection removes rows. Projection keeps columns. Set projection collapses duplicates, plain SQL can retain them.",
  ],
  [
    "Find x where Student(x) and some Pass names x",
    "One witness proves existence. To prove every requirement is met, look for a missing one.",
  ],
  [
    "New salary column vs raises for employees",
    "DDL defines the field. DML changes rows. Filter rows with WHERE and groups with HAVING.",
  ],
  [
    "Allow payroll reads vs finalize a pay run",
    "GRANT changes privileges. COMMIT ends a transaction. Releasing an inner savepoint can still leave work reversible.",
  ],
  [
    "Two buyers × two matching coupons → four pairs",
    "Check both frequencies before summing. Ordinary equality does not match two nulls.",
  ],
  [
    "All teams, even those without a win",
    "Filter wins in ON to preserve every team. A null-rejecting WHERE test can drop padded rows.",
  ],
  [
    "Staff as worker and Staff as mentor",
    "Aliases let one table play two roles. Without a matching condition every worker pairs with every mentor.",
  ],
  [
    "Each team’s top score → compare to its own maximum",
    "Bind the outer team explicitly. Equality keeps ties. A null in NOT IN can suppress expected rows.",
  ],
  [
    "View of open jobs vs yesterday’s exported list",
    "A regular view reads current visible rows. An exported snapshot needs refreshing.",
  ],
  [
    "PostgreSQL payroll procedure vs scalar rate function",
    "CALL runs the procedure. A function returning a number fits an expression. Check the dialect before assuming transaction control.",
  ],
  [
    "Order inserted → record new ID in history",
    "An automatic trigger still participates in the write transaction. A rollback can undo both.",
  ],
  [
    "Postal code → zone",
    "Two equal codes with different zones refute the rule. A small clean sample cannot prove it.",
  ],
  [
    "One allergy per patient-allergy row",
    "Choose a domain first. A list packed into a single allergy field hides multiple facts.",
  ],
  [
    "(student, course) → grade, course → title",
    "Title depends on only part of the key. Check alternate keys as well as the primary one.",
  ],
  [
    "Staff → office → building",
    "A prime attribute belongs to some candidate key. A non-key determinant with a non-prime dependent needs attention.",
  ],
  [
    "AB → C and C → B on ABC",
    "AB and AC are keys. C alone lacks A. The second rule passes 3NF through prime B and fails BCNF.",
  ],
  [
    "Author ↠ genre and author ↠ language",
    "Split independent lists only when all combinations are valid. Otherwise a join invents pairs.",
  ],
  [
    "Order total stored beside its lines",
    "Budget the repair path. A refund must update the summary or mark it stale.",
  ],
  [
    "Two clerks read the same last seat",
    "Atomic writes can still interact. Check isolation and enforce the seat rule at commit.",
  ],
  [
    "Active → partially committed → committed",
    "Finishing a statement alone does not establish durability. Undo takes failed work to aborted.",
  ],
  [
    "T1 reads P before T2 writes P → 1 to 2",
    "Draw edges only for different transactions on the same item with at least one write. A cycle rules out conflict serializability.",
  ],
  [
    "S with S can coexist. X needs sole access.",
    "Two-phase locking forbids a new acquisition after release begins. Row locks can leave gaps open.",
  ],
  [
    "Reader stamp 7, latest write 12",
    "Basic single-version ordering rejects the old reader. Multiversion systems can follow different rules.",
  ],
  [
    "A waits for B → B waits for A",
    "A long wait alone is insufficient. Look for a loop of incompatible requests and retry aborted work safely.",
  ],
  [
    "Three separators → four child ranges",
    "Count the outside gaps. Splitting a root can increase height while leaves stay level.",
  ],
  [
    "Find the first April key → scan linked leaves",
    "Leaf links help ranges. Scattered records can still cost one heap read each.",
  ],
  [
    "Keys 2 and 12 share bucket 2 modulo 10",
    "Compare full keys on collision. Hash neighbours rarely match sorted neighbours.",
  ],
  [
    "Heap for append, ordered file for ranges",
    "Count whole records per page before dividing. Spare bytes may be unusable.",
  ],
  [
    "Receipt with embedded purchase lines",
    "Keep bounded facts together. An endless activity feed can outgrow a single document.",
  ],
  [
    "session ID → cached profile",
    "GET is direct when the key is known. Expiry limits lifetime but does not guarantee freshness.",
  ],
  [
    "Parquet projects columns. Bigtable orders row keys.",
    "A columnar file helps narrow analytical reads. Wide-column range access depends on key design.",
  ],
  [
    "A → B → C and A → D → C",
    "Two paths can reach one node. For minimum unweighted hops, visit by breadth and track discovered nodes.",
  ],
] as const;
