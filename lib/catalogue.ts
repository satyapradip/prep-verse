// Original material. Revisions are immutable once released. Checks live in tests/content.test.mts.
export const topics = ["sql", "aptitude", "dsa", "js", "os"] as const;
export type Topic = (typeof topics)[number];
export const skills = {
  sql: {
    id: "sql",
    subject: "SQL",
    name: "Counting after a join",
    rule: "A LEFT JOIN keeps the left row. COUNT(*) counts rows. COUNT(right_id) counts matches when the right ID is a non-null key.",
    say: "Why could counting an optional email column give a different result?",
    answer:
      "A real member can have a missing email. COUNT(email) would skip that member.",
  },
  aptitude: {
    id: "aptitude",
    subject: "Aptitude",
    name: "Successive percentages",
    rule: "Multiply the change factors. A 10% rise multiplies by 1.10 and a 10% drop by 0.90. The product is 0.99.",
    say: "Why don't equal percentage changes cancel?",
    answer: "The second percentage applies to a different base.",
  },
  dsa: {
    id: "dsa",
    subject: "DSA",
    name: "Binary search boundaries",
    rule: "For an inclusive search interval, discard a tested midpoint with mid + 1 or mid − 1 when it cannot be the answer.",
    say: "How would you expose a binary search that can loop forever?",
    answer:
      "Try two elements, target the larger one and trace whether the lower boundary actually changes.",
  },
  js: {
    id: "js",
    subject: "JavaScript",
    name: "Closures",
    rule: "A closure keeps access to a binding. A for loop with let gives each iteration a distinct binding. A var loop shares one.",
    say: "Why can two functions from the same factory keep independent counters?",
    answer:
      "Each call creates its own lexical environment and its own counter binding.",
  },
  os: {
    id: "os",
    subject: "OS",
    name: "Deadlock conditions",
    rule: "A classic resource deadlock needs mutual exclusion, hold and wait, no preemption and circular wait. Preventing one breaks this model.",
    say: "Why does one consistent order for acquiring locks help?",
    answer:
      "Following the same strictly increasing order makes a cycle of lock dependencies impossible.",
  },
} as const satisfies Record<
  Topic,
  {
    id: Topic;
    subject: string;
    name: string;
    rule: string;
    say: string;
    answer: string;
  }
>;
export type Question = {
  id: string;
  topic: Topic;
  revision: number;
  role: "practice" | "followup";
  prompt: string;
  code: string;
  choices: readonly string[];
  key: number;
  hint: string;
  explanation: string;
};
const source = [
  {
    id: "sql.club",
    topic: "sql",
    revision: 1,
    role: "practice",
    prompt:
      "Music Club has no members. What count does this query return for Music Club?",
    code: "SELECT c.id, COUNT(*)\nFROM clubs c LEFT JOIN members m\n  ON m.club_id = c.id\nGROUP BY c.id",
    choices: ["0", "1", "NULL", "No row is returned"],
    key: 1,
    hint: "Sketch the row that survives when the right table has no match.",
    explanation:
      "Music Club survives the join as one row with NULL member fields. COUNT(*) counts that row, so the result is 1.",
  },
  {
    id: "sql.deliveries",
    topic: "sql",
    revision: 1,
    role: "practice",
    prompt:
      "A shop has no deliveries. Which expression reports zero after a LEFT JOIN to deliveries d? Each delivery has a non-null ID.",
    code: "",
    choices: ["COUNT(*)", "COUNT(1)", "COUNT(d.id)", "COUNT(0)"],
    key: 2,
    hint: "Compare a constant with the right-hand key in an unmatched row.",
    explanation:
      "The unmatched row has a NULL delivery ID. COUNT(d.id) skips it, while each of the other expressions counts the row.",
  },
  {
    id: "aptitude.price",
    topic: "aptitude",
    revision: 1,
    role: "practice",
    prompt:
      "A price rises 20% and then falls 20%. How does it compare with the original price?",
    code: "",
    choices: ["Unchanged", "4% higher", "4% lower", "2% lower"],
    key: 2,
    hint: "Begin with ₹100. Calculate the new base before applying the second percentage.",
    explanation:
      "₹100 rises to ₹120. The drop is ₹24, leaving ₹96. That is 4% below the original.",
  },
  {
    id: "aptitude.discount",
    topic: "aptitude",
    revision: 1,
    role: "practice",
    prompt:
      "A store gives a 25% discount. By what percentage must the new price rise to restore the original?",
    code: "",
    choices: ["33⅓%", "25%", "20%", "30%"],
    key: 0,
    hint: "Calculate the amount you must add as a fraction of the discounted price.",
    explanation:
      "The discount takes ₹100 to ₹75. To recover ₹25, the rise must be 25 divided by 75, or one third.",
  },
  {
    id: "dsa.discard",
    topic: "dsa",
    revision: 1,
    role: "practice",
    prompt:
      "Binary search uses inclusive bounds. If a[mid] is below the target in an ascending array, which update safely discards the tested index?",
    code: "",
    choices: ["high = mid", "low = mid", "high = mid − 1", "low = mid + 1"],
    key: 3,
    hint: "Write the candidate indices before and after the update. The interval must shrink.",
    explanation:
      "Everything through mid is too small. Starting at mid + 1 discards those values and guarantees progress.",
  },
  {
    id: "dsa.stall",
    topic: "dsa",
    revision: 1,
    role: "practice",
    prompt:
      "The target is 9. What happens if this loop keeps using low = mid when a[mid] is too small?",
    code: "a = [4, 9], low = 0, high = 1\nmid = floor((low + high) / 2)",
    choices: [
      "It finds 9 next",
      "It repeats the same interval",
      "It skips index 0",
      "It goes out of bounds",
    ],
    key: 1,
    hint: "Compute mid once. Does assigning it to low actually change low?",
    explanation:
      "The midpoint is 0. Assigning low = 0 changes nothing, so the same interval repeats.",
  },
  {
    id: "js.binding",
    topic: "js",
    revision: 1,
    role: "practice",
    prompt: "What does the last line return?",
    code: "let n = 2;\nconst read = () => n;\nn = 7;\nread();",
    choices: ["2", "7", "undefined", "ReferenceError"],
    key: 1,
    hint: "Count the number of bindings captured by the functions. When are their values read?",
    explanation:
      "The function reads the current value of the captured binding when called. That value is 7.",
  },
  {
    id: "js.loop",
    topic: "js",
    revision: 1,
    role: "practice",
    prompt: "What array does the last line produce?",
    code: "const f = [];\nfor (var i = 0; i < 3; i++) {\n  f.push(() => i);\n}\nf.map(fn => fn());",
    choices: ["[0, 1, 2]", "[1, 2, 3]", "[3, 3, 3]", "[0, 0, 0]"],
    key: 2,
    hint: "The loop has finished before any callback is called. Check the scope of var.",
    explanation:
      "All three functions share the same var binding. When they run, the loop has finished and i equals 3.",
  },
  {
    id: "os.order",
    topic: "os",
    revision: 1,
    role: "practice",
    prompt:
      "Every thread must acquire distinct locks in increasing ID order. Which deadlock condition does this prevent?",
    code: "",
    choices: [
      "Mutual exclusion",
      "No preemption",
      "Hold and wait",
      "Circular wait",
    ],
    key: 3,
    hint: "Draw an arrow from each process to the one holding the resource it needs.",
    explanation:
      "Following a cycle would require getting back to a lower ID, which this rule prohibits.",
  },
  {
    id: "os.release",
    topic: "os",
    revision: 1,
    role: "practice",
    prompt:
      "A process must release its current locks before waiting for another. Which condition does this directly remove?",
    code: "",
    choices: [
      "Hold and wait",
      "Mutual exclusion",
      "Bounded waiting",
      "Concurrency",
    ],
    key: 0,
    hint: "Which resources can a blocked process still own?",
    explanation:
      "A waiting process no longer holds a lock while it waits for another resource.",
  },
  {
    id: "sql.attendance",
    topic: "sql",
    revision: 1,
    role: "followup",
    prompt:
      "After this join, room A has two bookings and room B has none. Both bookings have IDs. What pair is returned?",
    code: "SELECT COUNT(*), COUNT(b.id)\nFROM rooms r LEFT JOIN bookings b\n  ON b.room_id = r.id",
    choices: ["(2, 2)", "(3, 3)", "(3, 2)", "(2, 1)"],
    key: 2,
    hint: "Draw two matched rows for A and include the surviving row for B.",
    explanation:
      "There are three rows. The unmatched room has a NULL booking ID, so only two IDs count.",
  },
  {
    id: "sql.repairs",
    topic: "sql",
    revision: 1,
    role: "followup",
    prompt:
      "Each machine must appear with its number of completed repairs, even when zero. Repair IDs are non-null. Where should the status test go?",
    code: "SELECT m.id, COUNT(r.id)\nFROM machines m LEFT JOIN repairs r\n  ON m.id = r.machine_id\nGROUP BY m.id",
    choices: [
      "In WHERE after joining",
      "In ON with the key comparison",
      "In HAVING as COUNT(*) > 0",
      "In ORDER BY",
    ],
    key: 1,
    hint: "Consider a machine with one open repair and no completed repairs.",
    explanation:
      "Add AND r.status = 'done' to ON. Only completed repairs match. A WHERE filter on status removes the unmatched machine instead of reporting zero.",
  },
  {
    id: "aptitude.audience",
    topic: "aptitude",
    revision: 1,
    role: "followup",
    prompt:
      "A club loses 10% of its members, then grows 20% from the smaller base. It now has 216 members. How many did it start with?",
    code: "",
    choices: ["180", "192", "200", "206"],
    key: 2,
    hint: "Express the final size as the starting size times two factors.",
    explanation:
      "The combined multiplier is 0.90 × 1.20 = 1.08. Divide 216 by 1.08 to get 200.",
  },
  {
    id: "aptitude.bandwidth",
    topic: "aptitude",
    revision: 1,
    role: "followup",
    prompt:
      "Server A cuts transfer time by 30%, then cuts the remaining time by 20%. Server B makes one 45% cut from the same starting time. Which finishes sooner?",
    code: "",
    choices: [
      "A, by 5% of the original time",
      "They tie",
      "A, by 1% of the original time",
      "B, by 1% of the original time",
    ],
    key: 3,
    hint: "Compare remaining times on a 100-second job.",
    explanation:
      "A takes 70 × 0.8 = 56 seconds. B takes 55. B saves one more second per 100 seconds of original time.",
  },
  {
    id: "dsa.threshold",
    topic: "dsa",
    revision: 1,
    role: "followup",
    prompt:
      "We want the first index where a sensor reading is at least 10. The search uses [low, high). What should happen after the first comparison?",
    code: "a = [2, 6, 10, 10, 14]\nlow = 0, high = 5\nmid = floor((low + high) / 2)",
    choices: ["low = mid + 1", "high = mid − 1", "high = mid", "low = mid"],
    key: 2,
    hint: "A match may still have an earlier match. Keep the current midpoint as a possible final boundary.",
    explanation:
      "Index 2 qualifies. Set high to 2 and keep searching earlier positions. When low reaches high, index 2 remains a valid result.",
  },
  {
    id: "dsa.cutoff",
    topic: "dsa",
    revision: 1,
    role: "followup",
    prompt:
      "Find the last feasible load using inclusive bounds. If mid works, low becomes mid. Which midpoint guarantees progress even for two adjacent candidates?",
    code: "while low < high:\n  if works(mid): low = mid\n  else: high = mid - 1",
    choices: [
      "floor((low + high) / 2)",
      "ceil((low + high) / 2)",
      "low",
      "floor((low + high − 1) / 2)",
    ],
    key: 1,
    hint: "Try low = 4 and high = 5 when both work.",
    explanation:
      "Rounding up tests 5. Either low reaches 5 or high falls to 4. Rounding down can leave low at 4 forever.",
  },
  {
    id: "js.factory",
    topic: "js",
    revision: 1,
    role: "followup",
    prompt: "What does the final array contain?",
    code: "function make() {\n  let n = 0;\n  return () => ++n;\n}\nconst a = make(), b = make();\n[a(), b(), a()];",
    choices: ["[1, 2, 3]", "[0, 0, 1]", "[1, 1, 1]", "[1, 1, 2]"],
    key: 3,
    hint: "Track one local n per call to make, rather than per call to the returned function.",
    explanation:
      "The two counters have separate bindings. Only a is called twice, so its second result is 2.",
  },
  {
    id: "js.snapshot",
    topic: "js",
    revision: 1,
    role: "followup",
    prompt: "A callback reads two values. Which pair does it return?",
    code: "const box = { n: 3 };\nconst saved = box.n;\nconst read = () => [saved, box.n];\nbox.n += 2;\nread();",
    choices: ["[3, 5]", "[5, 5]", "[3, 3]", "TypeError"],
    key: 0,
    hint: "Identify which expression was evaluated before the mutation.",
    explanation:
      "saved is a number copied earlier. The callback reads the current property of the same box when called.",
  },
  {
    id: "os.printer",
    topic: "os",
    revision: 1,
    role: "followup",
    prompt:
      "A printer manager can interrupt a job, reclaim its printer and later restart the job safely. Which deadlock condition does this ability directly remove for printers?",
    code: "",
    choices: [
      "Circular wait",
      "Mutual exclusion",
      "No preemption",
      "Hold and wait",
    ],
    key: 2,
    hint: "Ask who decides when a resource must be returned.",
    explanation:
      "Reclaiming an assigned resource without waiting for its holder to release it is preemption. A printer can still serve one job at a time.",
  },
  {
    id: "os.cycle",
    topic: "os",
    revision: 1,
    role: "followup",
    prompt:
      "Each lock has one instance. Each worker holds its first lock until it acquires its second. Which blocked request completes a circular wait?",
    code: "P holds A and waits for B\nQ holds B and waits for C\nR holds C",
    choices: [
      "R waits for a free lock D",
      "R waits for A",
      "R releases C and exits",
      "R finishes without another lock",
    ],
    key: 1,
    hint: "Follow the dependency arrows starting with P.",
    explanation:
      "P waits on Q and Q waits on R. If R waits on A held by P, the chain closes and no worker can proceed.",
  },
] as const satisfies readonly Question[];
export type ItemId = (typeof source)[number]["id"];
export const items: readonly (Question & { id: ItemId })[] = source;
export const challengeIds = [
  "sql.club",
  "aptitude.price",
  "dsa.discard",
] as const satisfies readonly ItemId[];
export const editorialStatus = "awaiting independent review";

export function validateContent(bank: readonly Question[]) {
  const ids = new Set<string>(),
    prompts = new Set<string>();
  for (const q of bank) {
    const text = [q.prompt, q.hint, q.explanation, ...q.choices];
    if (
      !topics.includes(q.topic) ||
      !q.id.startsWith(q.topic + ".") ||
      !/^\w+\.[a-z-]+$/.test(q.id) ||
      ids.has(q.id) ||
      !Number.isSafeInteger(q.revision) ||
      q.revision < 1 ||
      !["practice", "followup"].includes(q.role) ||
      typeof q.code !== "string" ||
      text.some((s) => typeof s !== "string" || !s.trim()) ||
      q.choices.length !== 4 ||
      new Set(q.choices.map((s) => s.trim())).size !== 4 ||
      !Number.isInteger(q.key) ||
      !q.choices[q.key] ||
      prompts.has(q.prompt + q.code)
    )
      throw Error("Invalid question " + q.id);
    ids.add(q.id);
    prompts.add(q.prompt + q.code);
  }
  for (const t of topics) {
    if (skills[t].id !== t || Object.values(skills[t]).some((v) => !v.trim()))
      throw Error("Invalid skill " + t);
    for (const role of ["practice", "followup"]) {
      if (bank.filter((q) => q.topic === t && q.role === role).length < 2)
        throw Error("Incomplete " + t + " " + role + " bank");
    }
  }
  for (const id of challengeIds)
    if (!bank.some((q) => q.id === id && q.role === "practice"))
      throw Error("Unsafe challenge");
}
validateContent(items);
const byId = new Map(items.map((item) => [item.id, item]));
export function question(id: ItemId) {
  const found = byId.get(id);
  if (!found) throw Error("Unknown question");
  return found;
}
export const isTopic = (id: unknown): id is Topic =>
  topics.some((t) => t === id);
export const isItem = (id: unknown): id is ItemId =>
  items.some((q) => q.id === id);
