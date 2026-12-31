import {
  concepts,
  pyConcepts,
  pyItems,
  javaConcepts,
  javaItems,
  netConcepts,
  netItems,
  osConcepts,
  osItems,
  dbConcepts,
  dbItems,
  levels,
  codes,
  oopItems,
} from "./subjectBank.ts";
import type { Setup } from "./mock.ts";
import type { ItemId } from "./catalogue.ts";

// These categories classify the tested decision, never the learner’s intent.
const mistakes = [
  "Choosing the model",
  "Object identity",
  "Method effects",
  "Construction order",
  "Resource lifetime",
  "Equality contract",
  "State ownership",
  "Invariant protection",
  "Visibility",
  "Defensive copying",
  "State updates",
  "Contract design",
  "Base behaviour",
  "Interface contract",
  "Class hierarchy",
  "Class hierarchy",
  "Class hierarchy",
  "Class hierarchy",
  "Shared base state",
  "Parent calls",
  "Receiver selection",
  "Signature selection",
  "Override rules",
  "Dispatch",
  "Class-wide state",
  "Mutation limits",
  "Mutation limits",
  "Relationship direction",
  "Ownership and lifetime",
  "Ownership and lifetime",
  "Dependency boundaries",
  "Responsibility boundaries",
  "Responsibility boundaries",
  "Extension points",
  "Substitution",
  "Client capabilities",
  "Dependency direction",
  "Instance scope",
  "Creation policy",
  "Event delivery",
];
export function formAnalysis(
  rows: ReadonlyArray<{
    q: { id: ItemId };
    slot: { choice: number | null };
    outcome: string;
  }>,
) {
  const concepts = new Map<number, { right: number; total: number }>();
  const errors = new Map<string, number>();
  for (const { q, slot, outcome } of rows) {
    const i = conceptFor(q.id);
    if (i === undefined) throw Error("Unknown form concept");
    const entry = concepts.get(i) ?? { right: 0, total: 0 };
    if (slot.choice !== null) entry.total++;
    if (outcome === "Correct") entry.right++;
    if (outcome === "Incorrect") {
      const tag = registry[subjectFor(q.id)!].mistakes[i];
      errors.set(tag, (errors.get(tag) ?? 0) + 1);
    }
    concepts.set(i, entry);
  }
  return { concepts, errors: [...errors].sort((a, b) => b[1] - a[1]) };
}
export const chapters = [
  "Foundations",
  "Encapsulation and abstraction",
  "Inheritance",
  "Polymorphism and modifiers",
  "Relationships and design",
];
const dbMistakes = [
  "Integrity rules",
  "Schema layers",
  "Compatibility",
  "ER constraints",
  "Key closure",
  "Key minimality",
  "Identity",
  "Referential integrity",
  "Set operations",
  "Quantifiers",
  "Aggregate scope",
  "Transaction and access boundaries",
  "Match multiplicity",
  "Null extension",
  "Pair enumeration",
  "Subquery scope",
  "View semantics",
  "Routine contract",
  "Trigger effects",
  "Dependency closure",
  "Atomic fields",
  "Partial dependency",
  "Transitive dependency",
  "Determinant test",
  "Independent sets",
  "Redundancy costs",
  "Isolation and durability",
  "Recovery states",
  "Precedence graph",
  "Lock compatibility",
  "Timestamp check",
  "Wait graph",
  "Tree capacity",
  "Leaf navigation",
  "Hash distribution",
  "Page layout",
  "Document boundaries",
  "Key access",
  "Column layout",
  "Graph traversal",
];
const registry = {
  Python: {
    chapters: [
      "Language basics",
      "Containers",
      "Objects",
      "Iteration and functions",
      "Files and errors",
      "Modules and packages",
      "Concurrency and internals",
    ],
    boundaries: [6, 11, 18, 24, 28, 34, 40],
    concepts: pyConcepts,
    bank: pyItems,
    mistakes: [
      "Block structure",
      "Name binding",
      "Operator semantics",
      "Control flow",
      "Function evaluation",
      "Argument binding",
      "List operations",
      "Tuple structure",
      "Set membership",
      "Mapping semantics",
      "Comprehension scope",
      "Object construction",
      "Bound methods",
      "Special methods",
      "Method resolution",
      "Class binding",
      "Static methods",
      "Managed attributes",
      "Iterator state",
      "Suspension and return",
      "Decorator order",
      "Context lifetime",
      "Lambda scope",
      "Pipeline evaluation",
      "Handler reachability",
      "Exception chaining",
      "File modes",
      "Data formats",
      "Import resolution",
      "Interpreter selection",
      "Platform interface",
      "Specialised containers",
      "Iterator composition",
      "Time arithmetic",
      "Interpreter guarantees",
      "Thread coordination",
      "Process isolation",
      "Task scheduling",
      "Reference lifetime",
      "Reachability",
    ],
  },
  Java: {
    chapters: [
      "Core Java",
      "Objects and types",
      "Exceptions",
      "Collections",
      "Concurrency",
      "Modern Java",
      "Memory",
    ],
    boundaries: [6, 12, 17, 25, 31, 36, 40],
    concepts: javaConcepts,
    bank: javaItems,
    mistakes: [
      "Runtime and build",
      "Value types",
      "Expression order",
      "Control flow",
      "String semantics",
      "Text mutation",
      "Instance state",
      "Interface contract",
      "Abstract method",
      "Package access",
      "Wrapper values",
      "Boxing conversion",
      "Checked obligation",
      "Runtime failure",
      "Cleanup order",
      "Failure propagation",
      "Exception design",
      "List indexing",
      "Node traversal",
      "Set equivalence",
      "Map update",
      "Key ranges",
      "Atomic map operation",
      "Queue semantics",
      "Comparator order",
      "Thread states",
      "Task execution",
      "Monitor ownership",
      "Publication order",
      "Executor lifecycle",
      "Lock ownership",
      "Lambda target",
      "Function contract",
      "Stream stages",
      "Absence handling",
      "Receiver binding",
      "Frame lifetime",
      "Root paths",
      "Collector model",
      "Unwanted retention",
    ],
  },
  Networks: {
    chapters: [
      "Foundations",
      "Link layer",
      "Internet layer",
      "Transport",
      "Applications",
      "Security concepts",
    ],
    boundaries: [5, 13, 20, 27, 34, 40],
    concepts: netConcepts,
    bank: netItems,
    mistakes: [
      "Topology",
      "Geographic scope",
      "OSI responsibilities",
      "Internet layers",
      "Delay accounting",
      "Frame boundaries",
      "Polynomial division",
      "Parity positions",
      "ACK timing",
      "Window slots",
      "Medium access",
      "Learning bridge",
      "Next-hop address",
      "IP version",
      "Prefix boundary",
      "Address mapping",
      "Distance updates",
      "Path cost",
      "Route policy",
      "Control messages",
      "Sequence space",
      "Datagram size",
      "Handshake state",
      "Receive credit",
      "Path limits",
      "Window growth",
      "Endpoint tuple",
      "Web semantics",
      "Name resolution",
      "Lease state",
      "Data channel",
      "Envelope routing",
      "Mailbox state",
      "Host identity",
      "Filter policy",
      "TLS endpoint",
      "Shared secrets",
      "Key roles",
      "Tunnel coverage",
      "Wrapper order",
    ],
  },
  OOP: {
    mistakes,
    chapters,
    boundaries: [7, 14, 21, 27, 40],
    concepts,
    bank: oopItems,
  },
  OS: {
    chapters: [
      "System basics",
      "Processes and threads",
      "CPU scheduling",
      "Synchronisation",
      "Deadlocks",
      "Memory",
      "Files and storage",
    ],
    boundaries: [3, 9, 16, 22, 27, 35, 40],
    concepts: osConcepts,
    bank: osItems,
    mistakes: [
      "Kernel entry",
      "Service boundaries",
      "Boot sequence",
      "State transitions",
      "Saved state",
      "Dispatch cost",
      "Address space",
      "Runtime scheduling",
      "Thread mapping",
      "Time accounting",
      "Arrival order",
      "Burst estimates",
      "Preemption",
      "Ready queue order",
      "Priority rules",
      "Queue policy",
      "Interleaving",
      "Critical section",
      "Lock ownership",
      "Permit balance",
      "Buffer ordering",
      "Resource sharing",
      "Necessary conditions",
      "Resource graph",
      "Prevention",
      "Safe sequence",
      "Victim selection",
      "Page mapping",
      "Segment bounds",
      "Translation",
      "Fault handling",
      "Load order",
      "Recency",
      "Future use",
      "Working set",
      "Seek distance",
      "Sweep direction",
      "Extent layout",
      "Block pointers",
      "Path resolution",
    ],
  },
  DBMS: {
    mistakes: dbMistakes,
    chapters: [
      "Foundations",
      "Relational model",
      "SQL operations",
      "Database design",
      "Transactions",
      "Storage and indexes",
    ],
    boundaries: [4, 10, 19, 26, 32, 40],
    concepts: dbConcepts,
    bank: dbItems,
  },
};
export type GradedBook = keyof typeof registry;
const forms = new Map<
  string,
  { book: GradedBook; name: string; items: typeof oopItems }
>();
const conceptById = new Map<ItemId, number>();
const subjects = new Map<ItemId, GradedBook>();
export const subjectFor = (id: ItemId) => subjects.get(id);
export const formId = (
  level: number,
  group: string,
  book: GradedBook = "OOP",
) =>
  book.toLowerCase() +
  "-v1-" +
  codes[level] +
  "-" +
  (group ? registry[book].chapters.indexOf(group) + 1 : "all");
export const drillId = (i: number, book: GradedBook = "OOP") =>
  book.toLowerCase() + "-v1-topic-" + registry[book].concepts[i].slug;
for (const book of Object.keys(registry) as GradedBook[]) {
  const { chapters, boundaries, concepts, bank } = registry[book];
  const full = bank.filter((q) => q.role === "practice");
  for (const [i, q] of full.entries()) {
    conceptById.set(q.id, i % concepts.length);
    subjects.set(q.id, book);
  }
  for (const [l, level] of levels.entries()) {
    const items = full.filter((q) => q.difficulty === level);
    forms.set(formId(l, "", book), { book, name: level, items });
    for (const [i, group] of chapters.entries()) {
      forms.set(formId(l, group, book), {
        book,
        name: level + " · " + group,
        items: items.slice(boundaries[i - 1] ?? 0, boundaries[i]),
      });
    }
  }
  for (const [i, c] of concepts.entries()) {
    const items = levels.map((_, l) => full[concepts.length * l + i]);
    forms.set(drillId(i, book), { book, name: "Topic · " + c.slug, items });
  }
}
export function form(id: unknown) {
  return typeof id === "string" ? forms.get(id) : undefined;
}
export function formSetup(id: string, timed: boolean): Setup {
  const f = form(id);
  if (!f) throw Error("Invalid subject form");
  return {
    preset: "custom",
    form: id,
    subjects: [f.book],
    count: f.items.length,
    minutes: timed ? Math.ceil(f.items.length * 1.5) : 0,
  };
}
export const conceptFor = (id: ItemId) => conceptById.get(id);
export function nextOnConcept(id: ItemId, seen: ItemId[]) {
  const index = conceptFor(id);
  if (index === undefined) return;
  const pool = forms.get(drillId(index, subjectFor(id)))!.items;
  return (
    pool.find((q) => !seen.includes(q.id)) ??
    pool
      .filter((q) => q.id !== id)
      .sort((a, b) => seen.indexOf(a.id) - seen.indexOf(b.id))[0]
  );
}
