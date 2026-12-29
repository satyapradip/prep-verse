export const subjects = {
  SQL: ["structured query language"],
  Aptitude: ["apti", "quant", "quantitative aptitude"],
  DSA: ["data structures", "algorithms"],
  JavaScript: ["js", "ecmascript"],
  OS: ["operating systems"],
  DBMS: ["databases", "database management systems"],
  Networks: ["cn", "computer networks", "networking"],
  OOP: ["oops", "object oriented programming"],
  Java: ["jvm"],
  Verbal: ["english", "comprehension"],
  Reasoning: ["logical reasoning", "deduction"],
  Python: ["py"],
} as const;
export type Subject = keyof typeof subjects;
export const topics = [
  "sql",
  "aptitude",
  "dsa",
  "js",
  "os",
  "atomicity",
  "pointers",
  "ratios",
  "tcp",
  "override",
  "strings",
  "mutable",
  "reading",
  "logic",
] as const;
export type Topic = (typeof topics)[number];
export const skills = {
  reading: {
    id: "reading",
    subject: "Verbal",
    name: "Evidence in a passage",
    rule: "Check who, when and how many. A plausible explanation needs evidence before it can be stated as a fact.",
    say: "Why can a survey of volunteers misrepresent a class?",
    answer: "People who chose to reply may differ from those who did not.",
  },
  logic: {
    id: "logic",
    subject: "Reasoning",
    name: "Conditional reasoning",
    rule: "If A requires B, the absence of B rules out A. Seeing B alone cannot establish A.",
    say: "If every export is logged, does every log prove an export?",
    answer: "No. A login could also produce a log entry.",
  },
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

  atomicity: {
    id: "atomicity",
    subject: "DBMS",
    name: "Transaction atomicity",
    rule: "Atomicity gives a transaction one outcome. Commit keeps all changes. A full rollback undoes all its uncommitted changes. External services need their own failure handling.",
    say: "Can rolling back a booking transaction recall an email already sent?",
    answer:
      "No. The database can undo a booking row. An email lives outside the transaction, so send it only after commit or use an outbox.",
  },
  pointers: {
    id: "pointers",
    subject: "DSA",
    name: "Two pointers",
    rule: "For a sorted pair sum, move the left index right if the sum is too small. Move the right index left if it is too large. Stop before reusing one index.",
    say: "Why does sorted order matter when dropping the smallest number?",
    answer:
      "If even its largest partner gives too small a sum, every smaller partner will fail too. In an unsorted list the last value may not be the largest.",
  },
  ratios: {
    id: "ratios",
    subject: "Aptitude",
    name: "Ratios and proportions",
    rule: "Use a common unit for all parts. Divide a total by the sum of parts, or a difference by the gap in parts. Recompute after a change.",
    say: "A team splits 60 points in the ratio 2 to 3. How do you check the result?",
    answer:
      "Five parts make 60, so each is 12. The shares 24 and 36 sum to 60 and reduce to 2 to 3.",
  },
  tcp: {
    id: "tcp",
    subject: "Networks",
    name: "TCP byte streams",
    rule: "TCP delivers ordered bytes. A read can return part of a message or span several writes. Use lengths or delimiters to find boundaries and keep incomplete data.",
    say: "What should a receiver do after reading half a length-prefixed message?",
    answer:
      "Keep those bytes, read until the declared length is available, then process one message. If the stream ends early, report an incomplete frame.",
  },
  override: {
    id: "override",
    subject: "OOP",
    name: "Method overriding",
    rule: "For virtual instance calls, the runtime object selects the override of the selected signature. Overloads use different parameter lists. Static methods follow separate rules.",
    say: "In Java, what happens when a base reference points to a subclass that overrides draw()?",
    answer:
      "A normal draw() call dispatches to the subclass. If it inherits draw() unchanged, the nearest inherited implementation runs.",
  },
  strings: {
    id: "strings",
    subject: "Java",
    name: "String equality",
    rule: "For Java strings, == tests identity. String.equals tests case-sensitive content. Objects.equals handles null safely. A String stays unchanged when a method returns a new value.",
    say: "Why might a test with two identical Java string literals hide an equality bug?",
    answer:
      "Equal literals share an interned instance. A new String with the same characters can have a different identity, so compare content with equals.",
  },
  mutable: {
    id: "mutable",
    subject: "Python",
    name: "Mutable objects and aliases",
    rule: "Assignment binds another name to an object. Mutating a shared list affects all aliases. Reassigning a name does not change the original. A shallow copy still shares nested objects.",
    say: "If two names refer to one list, how can a function change what its caller sees?",
    answer:
      "Calling append changes the shared list. Assigning a new list to the parameter only rebinds the local name.",
  },
} as const satisfies {
  [K in Topic]: {
    id: K;
    subject: Subject;
    name: string;
    rule: string;
    say: string;
    answer: string;
  };
};
export const goals: Record<Topic, string> = {
  reading: "Separate a supported claim from an assumption.",
  logic: "Test a conclusion against the stated rules.",
  sql: "Count real matches without losing empty groups.",
  aptitude: "Track the changing base across percentage steps.",
  dsa: "Keep valid candidates as the search interval shrinks.",
  js: "Trace which bindings a callback keeps.",
  os: "Distinguish a blocked chain from a deadlock.",
  atomicity: "Predict which changes survive a rollback.",
  pointers: "Justify each move before discarding a candidate.",
  ratios: "Convert proportional parts to actual quantities.",
  tcp: "Recover message boundaries across stream reads.",
  override: "Resolve calls using signatures and runtime types.",
  strings: "Choose a safe content comparison in Java.",
  mutable: "Trace shared objects through mutations and copies.",
};
export const keywords: Record<Topic, string> = {
  reading: "passage comprehension inference verbal",
  logic: "if then deduction conditional logic",
  sql: "count left join null aggregate",
  aptitude: "percent discounts",
  dsa: "low high mid binary search",
  js: "closure let var loop scope",
  os: "locks concurrency circular wait",
  atomicity: "acid commit rollback savepoint",
  pointers: "pair sum sorted array two pointer",
  ratios: "mixture parts ratio proportion",
  tcp: "transport sockets framing packets stream",
  override: "polymorphism dynamic dispatch inheritance overload",
  strings: "equals identity interning comparison",
  mutable: "list alias copy mutability default arguments",
};
