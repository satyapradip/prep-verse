import { pySkills } from "./pythonIndex.ts";
import { javaSkills } from "./javaIndex.ts";
import { netSkills } from "./netIndex.ts";
import { osSkills } from "./osIndex.ts";
import { dbSkills } from "./dbIndex.ts";
import { oopSkills } from "./oopIndex.ts";
export const subjects = {
  SQL: ["structured query language"],
  Aptitude: ["apti", "quant", "quantitative aptitude", "numerical"],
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
  "mean",
  "work",
  "structure",
  "clarity",
  "ordering",
  "sufficiency",
  "frequency",
  "window",
  "prefix",
  "stack",
  "queue",
  "mono",
  ...oopSkills,
  ...dbSkills,
  ...osSkills,
  ...netSkills,
  ...javaSkills,
  ...pySkills,
] as const;
export type Topic = (typeof topics)[number];
export const skills = {
  syntax: {
    id: "syntax",
    subject: "Python",
    name: "Python names and control flow",
    rule: "Mark where each name is bound. Evaluate right-hand expressions before assigning targets.",
    say: "Why can a read fail even when the module has a value?",
    answer:
      "A later local assignment can make the name local throughout a function.",
  },
  sequences: {
    id: "sequences",
    subject: "Python",
    name: "Python containers",
    rule: "Track order, equality and mutation separately. Ask whether a result is a live view.",
    say: "Why can a dictionary view grow while a saved tuple stays short?",
    answer:
      "The view reads current entries. The tuple captured an earlier traversal.",
  },
  pyobjects: {
    id: "pyobjects",
    subject: "Python",
    name: "Python object protocols",
    rule: "Resolve an attribute along the method resolution order and then check binding.",
    say: "Why can an inherited factory build a child instance?",
    answer: "A class method receives the calling class and can instantiate it.",
  },
  iterables: {
    id: "iterables",
    subject: "Python",
    name: "Python iteration and callables",
    rule: "Mark when work starts, where it pauses and what each consumer takes.",
    say: "Why can a second sum over the same iterator return zero?",
    answer:
      "The first sum consumed every item. The next traversal starts exhausted.",
  },
  pyfiles: {
    id: "pyfiles",
    subject: "Python",
    name: "Python files and exceptions",
    rule: "Separate parsing, success handling and cleanup. Mark file mode and cursor position.",
    say: "Why handle a parse error around only the conversion?",
    answer:
      "A narrow try prevents unrelated errors later in processing from looking like bad input.",
  },
  modules: {
    id: "modules",
    subject: "Python",
    name: "Python modules and tools",
    rule: "Trace the interpreter, namespace and standard library contract before predicting a result.",
    say: "Why invoke pip through a specific interpreter?",
    answer: "That choice identifies which environment receives the operation.",
  },
  pyruntime: {
    id: "pyruntime",
    subject: "Python",
    name: "Python concurrency and memory",
    rule: "Mark shared objects, suspension points and every path that keeps data live.",
    say: "Why can shared state change across an await on a single thread?",
    answer:
      "A suspension gives another task a chance to update it before resumption.",
  },
  jcore: {
    id: "jcore",
    subject: "Java",
    name: "Core Java expressions",
    rule: "Check operand types before evaluating. Assignment converts the result last.",
    say: "Why can a long store the wrong product of two ints?",
    answer:
      "The int product may overflow before widening. Widen one operand first.",
  },
  jtypes: {
    id: "jtypes",
    subject: "Java",
    name: "Java objects and conversions",
    rule: "Resolve names and access first, then check conversions against the target type.",
    say: "Can a null Integer be returned from an int method safely?",
    answer: "No. Returning it requires unboxing and that fails at runtime.",
  },
  failure: {
    id: "failure",
    subject: "Java",
    name: "Java exception paths",
    rule: "Trace the original failure and every exit through cleanup in order.",
    say: "Why inspect suppressed exceptions after automatic close?",
    answer:
      "A body failure can hide additional failures while resources close.",
  },
  containers: {
    id: "containers",
    subject: "Java",
    name: "Java collections and ordering",
    rule: "Choose an ordering and equality policy before choosing a collection.",
    say: "Can two unequal values occupy one tree position?",
    answer:
      "Yes. A comparator returning zero treats them as equivalent in that tree.",
  },
  workers: {
    id: "workers",
    subject: "Java",
    name: "Java threads and locks",
    rule: "Name the shared state, its guard and the operations that must stay together.",
    say: "Why does a visible counter still lose increments?",
    answer:
      "Read, add and write can interleave. Use an atomic update or one shared lock.",
  },
  pipeline: {
    id: "pipeline",
    subject: "Java",
    name: "Java functions and streams",
    rule: "Write the input and output of each stage. Identify when execution begins.",
    say: "Why can an empty Optional skip an expensive mapping?",
    answer: "There is no present element for the mapper to receive.",
  },
  retention: {
    id: "retention",
    subject: "Java",
    name: "JVM memory and retention",
    rule: "Draw paths from live roots. Break the path that outlives its purpose.",
    say: "Why might a closed screen retain a large image?",
    answer:
      "A listener in a long-lived registry can still reference the screen and image.",
  },
  base: {
    id: "base",
    name: "Network models and delay",
    rule: "Draw the path and mark which links can transmit simultaneously.",
    say: "Why can a faster link leave propagation unchanged?",
    answer:
      "Propagation depends on distance and medium. Rate controls serialisation.",
    subject: "Networks",
  },
  links: {
    id: "links",
    name: "Framing and local delivery",
    rule: "Mark boundaries and outstanding frames. A switch learns sources and forwards by destination.",
    say: "Why might a correct frame arrive twice?",
    answer: "Loss of an acknowledgement can trigger retransmission.",
    subject: "Networks",
  },
  routes: {
    id: "routes",
    name: "IP addressing and routing",
    rule: "Separate route selection for one prefix from longest matching prefix forwarding.",
    say: "What makes a default route special?",
    answer:
      "It matches every destination and loses to any longer matching prefix.",
    subject: "Networks",
  },
  transport: {
    id: "transport",
    name: "Transport and windows",
    rule: "Track both directions. ACK the first missing byte and compare receiver credit with the path limit.",
    say: "Why can an ACK stay fixed after receiving data?",
    answer: "A gap blocks cumulative progress despite later bytes arriving.",
    subject: "Networks",
  },
  services: {
    id: "services",
    name: "Application protocols",
    rule: "Follow who initiates each exchange. Distinguish name resolution, connection setup and application time.",
    say: "Why might FTP login work while file transfer stalls?",
    answer: "Control and data use separate connections.",
    subject: "Networks",
  },
  protection: {
    id: "protection",
    name: "Network protection",
    rule: "Draw the protected path and identify who owns each key. Check authorisation separately.",
    say: "Why use HTTPS inside a VPN?",
    answer:
      "The tunnel may end before the application server. HTTPS can protect the remaining route.",
    subject: "Networks",
  },
  execution: {
    id: "execution",
    name: "Kernel, processes and threads",
    rule: "Track who owns the address space, what can run and who chooses the next task. Entering the kernel can keep the same process.",
    say: "Why can five runnable user tasks use only one core in a many-to-one runtime?",
    answer:
      "Only one kernel thread carries them. The runtime can rotate tasks but cannot execute them simultaneously.",
    subject: "OS",
  },
  scheduling: {
    id: "scheduling",
    name: "CPU scheduling",
    rule: "Draw a timeline with arrivals, ready jobs and remaining bursts. Mark first service and completion separately. Include idle gaps and any specified switching cost.",
    say: "How do you resolve a tie at a quantum boundary?",
    answer:
      "Apply the stated queue rule before dispatch. Show both possibilities if the rule is unspecified and changes the answer.",
    subject: "OS",
  },
  sync: {
    id: "sync",
    name: "Process synchronisation",
    rule: "Write the invariant first. Guard the complete operation. A mutex controls access, a semaphore accounts for permits and a condition wait needs a predicate loop.",
    say: "Why reserve a free buffer slot before taking the buffer mutex?",
    answer:
      "A full buffer requires a consumer to acquire that mutex to make space.",
    subject: "OS",
  },
  deadlocks: {
    id: "deadlocks",
    name: "Resource allocation and safety",
    rule: "For detection, use outstanding requests. For Banker’s test, compare remaining maximum claims with available units component by component. On completion return the original holdings.",
    say: "Why can an unsafe state still make progress?",
    answer:
      "A maximum is an upper bound. A task may finish without asking for its full claim.",
    subject: "OS",
  },
  memory: {
    id: "memory",
    name: "Virtual memory and replacement",
    rule: "Split page number and offset before translation. Mark hits and faults. FIFO updates arrival order on loads, LRU updates recency on every access, and optimal examines future uses.",
    say: "Can a TLB miss happen without a page fault?",
    answer:
      "Yes. A page-table entry can already map a resident page even when the cached translation is absent.",
    subject: "OS",
  },
  files: {
    id: "files",
    name: "Disk scheduling and files",
    rule: "Add absolute head movements in service order. Check disk endpoints and wrap charges. A file name, its metadata and its allocated blocks are separate facts.",
    say: "How can a directory entry survive but fail to reach a file?",
    answer:
      "A symbolic link can still contain a pathname whose target has been removed.",
    subject: "OS",
  },
  models: {
    id: "models",
    name: "Data modelling",
    subject: "DBMS",
    rule: "Start with the facts and their cardinalities. Keep user views separate from logical definitions and physical layout.",
    say: "Where does a score specific to one student and exam belong?",
    answer:
      "On the association between the two. Neither endpoint alone selects the score.",
  },
  relational: {
    id: "relational",
    name: "Keys and relational reasoning",
    subject: "DBMS",
    rule: "Chase dependencies until the closure stops growing. A candidate key determines everything and loses that power on any deletion.",
    say: "Why can a superkey have redundant fields?",
    answer:
      "Additional attributes preserve uniqueness. Only a minimal superkey qualifies as a candidate.",
  },
  queries: {
    id: "queries",
    name: "SQL operations",
    subject: "DBMS",
    rule: "Build matched pairs first, then apply WHERE, grouping and HAVING. Track nulls separately from zero and duplicates separately from distinct values.",
    say: "What is the danger of a filter on a nullable side of a left join?",
    answer:
      "A null-rejecting WHERE test removes padded rows. Restrict matches in ON when the left side must survive.",
  },
  normal: {
    id: "normal",
    name: "Normal forms",
    subject: "DBMS",
    rule: "Write the candidate keys before testing dependencies. Check proper subsets for 2NF, non-key determinants for 3NF and BCNF, and independent repeating sets for 4NF.",
    say: "What is a lossless decomposition?",
    answer:
      "Joining the projections reconstructs exactly the original tuples for every legal instance.",
  },
  transactions: {
    id: "transactions",
    name: "Concurrency and recovery",
    subject: "DBMS",
    rule: "For serializability draw earlier-to-later conflict edges. For deadlock draw waiter-to-holder edges. The two graphs answer different questions.",
    say: "Why must recovery information be logged before flushing a changed page?",
    answer:
      "A crash can leave that page on disk. The durable log must already explain how to recover it.",
  },
  storage: {
    id: "storage",
    name: "Indexes and data stores",
    subject: "DBMS",
    rule: "Choose an access path from the query. Ordered keys support ranges, hashing targets equality, and the cost of fetching base rows still matters.",
    say: "Why do linked leaves help a range query?",
    answer:
      "Descend once to the lower bound and follow leaves in order until the upper bound.",
  },
  objects: {
    id: "objects",
    name: "Objects and lifetime",
    subject: "OOP",
    rule: "Count objects separately from the references pointing to them. In C++, unwind completed local objects in reverse construction order.",
    say: "When two names refer to a box, what does replacing one name change?",
    answer:
      "Only that binding changes. The other name still points to the old box.",
  },
  boundary: {
    id: "boundary",
    name: "Encapsulation and abstraction",
    subject: "OOP",
    rule: "Encapsulation guards state. Abstraction lets clients rely on a small contract. Avoid leaking writable internals through inputs or results.",
    say: "Can a private list still be changed by a caller?",
    answer: "Yes, if the caller has a reference to that same mutable list.",
  },
  hierarchy: {
    id: "hierarchy",
    name: "Inheritance paths",
    subject: "OOP",
    rule: "Draw each path to a base. Distinguish inherited behaviour from construction and ask whether shared ancestors contribute distinct state.",
    say: "What does a virtual base change in a C++ diamond?",
    answer:
      "Branches using the same virtual base share its subobject, initialized by the most-derived constructor.",
  },
  binding: {
    id: "binding",
    name: "Dispatch and modifiers",
    subject: "OOP",
    rule: "First determine the visible signature. Then resolve virtual overrides on the actual receiver. Binding a reference and mutating a target are different operations.",
    say: "Does Java final freeze an object through a reference?",
    answer:
      "It prevents rebinding, but methods on a mutable object can still change its contents.",
  },
  relations: {
    id: "relations",
    name: "Relationships and cohesion",
    subject: "OOP",
    rule: "Check which parts can outlive the whole. Cohesion concerns one unit’s purpose. Coupling concerns dependencies between units.",
    say: "When does a reference imply ownership?",
    answer:
      "A reference alone says nothing about lifetime. Check the domain contract for exclusive responsibility.",
  },
  solid: {
    id: "solid",
    name: "SOLID principles",
    subject: "OOP",
    rule: "Group reasons to change. Extend stable boundaries. Preserve client promises. Narrow interfaces and let policy depend on abstractions.",
    say: "How can a subtype break a valid client?",
    answer:
      "It may reject previously valid inputs or stop providing a promised result or side effect.",
  },
  patterns: {
    id: "patterns",
    name: "Object design patterns",
    subject: "OOP",
    rule: "A factory encapsulates creation. Singleton limits instance count in a scope. Observer connects a publisher to changing subscribers.",
    say: "Can a factory return different objects on each call?",
    answer:
      "Yes. Construction policy and instance limits are separate decisions.",
  },
  stack: {
    id: "stack",
    subject: "DSA",
    name: "Stacks",
    rule: "Last in, first out. Push adds a top. Peek reads it and pop removes it. Check for an empty stack before either operation.",
    say: "Why does a stack model nested calls?",
    answer:
      "Only the most recent unfinished call can return next. Its frame holds the state needed to resume its caller.",
  },
  queue: {
    id: "queue",
    subject: "DSA",
    name: "Queues",
    rule: "First in, first out. Append at the back and serve the front. In a circular buffer wrap indices modulo capacity and keep a size to distinguish full from empty.",
    say: "Why mark a BFS vertex when enqueuing it?",
    answer:
      "The first discovery already gives a minimum hop count in an unweighted graph. Marking then prevents duplicate entries.",
  },
  mono: {
    id: "mono",
    subject: "DSA",
    name: "Monotonic stacks",
    rule: "For next strictly greater, scan left to right with unresolved indices in non-increasing value order. Pop smaller tops and record the current index. Equal values stay.",
    say: "Why is a loop that can pop many entries still linear overall?",
    answer:
      "Each position enters once and can leave at most once. Total pushes and pops are at most twice the input length.",
  },
  frequency: {
    id: "frequency",
    subject: "DSA",
    name: "Frequency maps",
    rule: "Store one count per value. Before processing index i, the counts describe exactly the first i values. Delete zero counts when using map size for distinct values.",
    say: "Why check for a complement before inserting the current value?",
    answer:
      "Only earlier positions may pair with the current one. Inserting first could pair an element with itself.",
  },
  window: {
    id: "window",
    subject: "DSA",
    name: "Sliding windows",
    rule: "For a fixed width, subtract the outgoing element and add the incoming one. Initialise the best sum from a real window, even if it is negative.",
    say: "Why can a variable window fail for a target sum with negative inputs?",
    answer:
      "Adding an element can lower the sum. Discarding a start because the current total is too large may lose a later solution.",
  },
  prefix: {
    id: "prefix",
    subject: "DSA",
    name: "Prefix sums",
    rule: "Start P[0] at zero. P[i] totals the first i values. For a half-open range [l, r), subtract P[l] from P[r]. For an inclusive right endpoint use P[r + 1].",
    say: "Why store one more prefix than there are values?",
    answer:
      "There is one boundary before the first value and one after each value. The zero prefix lets a range start at index zero without special handling.",
  },
  mean: {
    id: "mean",
    subject: "Aptitude",
    name: "Averages",
    rule: "Mean × count gives the total. Combine group totals before dividing by the full count. For average speed divide total distance by total time.",
    say: "When can you simply average two group means?",
    answer:
      "It works for equal group sizes or equal means. Otherwise weight each mean by its group size.",
  },
  work: {
    id: "work",
    subject: "Aptitude",
    name: "Time and work",
    rule: "For one job in t hours the rate is 1/t per hour. Add independent rates and subtract losses. Recalculate when the team changes.",
    say: "Two workers need 3 and 6 hours alone. How long together?",
    answer:
      "Their rates add to 1/3 + 1/6 = 1/2 job per hour. One job takes two hours.",
  },
  structure: {
    id: "structure",
    subject: "Verbal",
    name: "Passage structure",
    rule: "Find the main claim, then label each sentence by its job. Follow references back to the idea they name and check whether connectors introduce contrast, support or consequence.",
    say: "How can an example help you order a paragraph?",
    answer:
      "Identify the idea it illustrates. A sentence starting with ‘For instance’ usually follows that idea.",
  },
  clarity: {
    id: "clarity",
    subject: "Verbal",
    name: "Sentence clarity",
    rule: "Name the actor, match the verb to the subject and keep modifiers close to what they limit. Check that the revision keeps every condition and deadline.",
    say: "How do you fix a pronoun with two possible referents?",
    answer:
      "Replace it with the intended name, then check that the action still belongs to that person.",
  },
  ordering: {
    id: "ordering",
    subject: "Reasoning",
    name: "Ordering constraints",
    rule: "Mark fixed slots, join immediate neighbours into ordered blocks and test each remaining position. Before permits a gap. Immediately before does not.",
    say: "What would prove an order is impossible?",
    answer:
      "A strict cycle forces an item to precede itself. Exhausting all possible placements without a valid one also proves impossibility.",
  },
  sufficiency: {
    id: "sufficiency",
    subject: "Reasoning",
    name: "Data sufficiency",
    rule: "Test each statement alone before combining them. Two valid examples with different answers prove insufficiency. For a yes-or-no question, a guaranteed no is enough.",
    say: "Does a unique ratio require knowing both quantities?",
    answer: "No. If a = 3b and b is positive, a divided by b is always 3.",
  },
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
  syntax: "Trace scope, branching and call arguments.",
  sequences: "Choose a container and trace updates and comprehensions.",
  pyobjects: "Explain construction, inheritance and managed attributes.",
  iterables: "Trace lazy pipelines, decorators and context cleanup.",
  pyfiles: "Diagnose exceptions and safe format conversions.",
  modules: "Select environments, imports and library operations.",
  pyruntime: "Reason about scheduling, isolation and object lifetime.",
  jcore: "Trace JVM execution, operators, control flow and text edits.",
  jtypes: "Resolve class contracts, package visibility and boxing.",
  failure: "Separate compile-time obligations from runtime failures.",
  containers: "Predict operations, generic bounds, removal and order.",
  workers: "Distinguish visibility, progress and atomicity.",
  pipeline: "Resolve functional targets and trace lazy transformations.",
  retention: "Trace frames, reachability and collection algorithms.",
  base: "Match each service to a layer and compute end-to-end delay.",
  links: "Trace a frame from sender to next hop.",
  routes: "Select a matching prefix and justify the next hop.",
  transport: "Track sequence numbers and available send credit.",
  services: "Choose a protocol and trace each message exchange.",
  protection: "Identify the endpoint, trust boundary and remaining exposure.",
  execution: "Trace control from boot to a thread switch.",
  scheduling: "Predict CPU service, delays and fairness.",
  sync: "Find unsafe interleavings and enforce ordering.",
  deadlocks: "Check safety, identify deadlocked tasks and choose recovery.",
  memory: "Trace addresses, page faults and working sets.",
  files: "Calculate seek travel and explain file placement.",
  models: "Choose a consistent model and preserve its contracts.",
  relational: "Test identifiers, references and set expressions.",
  queries: "Trace rows through joins, grouping and database routines.",
  normal:
    "Decompose relations without losing facts or introducing spurious tuples.",
  transactions: "Trace ACID guarantees, isolation, ordering and recovery.",
  storage: "Estimate page costs and select a model for the workload.",
  objects: "Track construction, identity, state and cleanup.",
  boundary: "Protect invariants and expose a minimal contract.",
  hierarchy: "Trace base construction and member lookup.",
  binding: "Resolve calls, receivers and mutation limits.",
  relations: "Distinguish links, ownership and change impact.",
  solid: "Test a design against a client’s contract.",
  patterns: "Select creation, sharing and notification mechanisms.",
  frequency: "Count occurrences without reusing a position.",
  window: "Update a contiguous range without recomputing it.",
  prefix: "Translate query endpoints into cumulative totals.",
  stack: "Restore the most recent unfinished state.",
  queue: "Track arrivals and removals in order.",
  mono: "Keep unresolved indices and handle equality correctly.",
  mean: "Recover totals and choose the right denominator.",
  work: "Combine work rates across stages.",
  structure: "Connect a sentence to its role in the argument.",
  clarity: "Remove ambiguity without changing meaning.",
  ordering: "Find an arrangement that respects every rule.",
  sufficiency: "Decide which facts force a unique answer.",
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
  syntax:
    "syntax indentation variables dynamic typing operators functions args kwargs defaults control flow",
  sequences:
    "list tuple set dict dictionary slicing unpacking comprehensions hash",
  pyobjects:
    "oop classes self init dunder magic mro inheritance classmethod staticmethod property descriptors",
  iterables:
    "iteration iterators generator yield functions decorators context manager with lambda map filter reduce",
  pyfiles:
    "file io open errors exception handling try except finally custom json csv encoding",
  modules: "modules packages venv pip os sys collections itertools datetime",
  pyruntime:
    "threads GIL multithreading multiprocessing asyncio memory management reference counting garbage collector cycles",
  jcore:
    "jre jdk javac jvm types operators loops switch strings stringbuilder stringbuffer",
  jtypes:
    "oop record classes interfaces abstract packages module autoboxing unboxing wrapper generics",
  failure:
    "checked unchecked custom exceptions try catch finally throw throws resources",
  containers:
    "generics arraylist linkedlist treeset hashset map hashmap treemap concurrenthashmap queue comparable comparator",
  workers:
    "concurrency multithreading synchronized volatile locks thread runnable executorservice futures",
  pipeline:
    "lambda modern functional interfaces optional streams method references",
  retention: "stack heap memory leaks garbage collection gc retained objects",
  base: "topology mesh osi tcp/ip lan man wan layers bandwidth delay",
  links:
    "framing crc hamming stop sliding window mac arp csma cd ca ethernet switch",
  routes: "ipv4 ipv6 subnet cidr nat rip ospf bgp icmp routing",
  transport: "tcp udp handshake flow congestion slow start aimd port socket",
  services: "http https dns dhcp ftp smtp pop imap ssh",
  protection:
    "security firewall ssl tls symmetric asymmetric encryption vpn encapsulation",
  execution:
    "system call booting monolithic microkernel process states pcb context switching user kernel threads multithreading models",
  scheduling:
    "metrics fcfs sjf srtf round robin rr priority multilevel queue aging turnaround waiting response",
  sync: "synchronization concurrency race critical section mutex semaphore producer consumer dining philosophers",
  deadlocks:
    "deadlock conditions graph prevention avoidance banker detection recovery",
  memory:
    "paging segmentation virtual memory demand fifo lru optimal thrashing fragmentation tlb",
  files:
    "storage seek fcfs sstf scan c-scan contiguous linked indexed allocation directory structures",
  models:
    "file system schema architecture independence er eer diagrams weak entity",
  relational: "superkey candidate primary foreign algebra calculus constraints",
  queries:
    "sql ddl dml dcl tcl inner outer self cross join subquery trigger procedure view null aggregate group by",
  normal:
    "database design normalization normalisation functional dependency 1nf 2nf 3nf bcnf 4nf denormalization",
  transactions:
    "acid isolation locking timestamp ordering serializability deadlock wal transactions states",
  storage:
    "b-tree b+ tree hash index file organisation document key value columnar wide column graph nosql",
  objects: "class object constructor destructor identity method instance field",
  boundary:
    "access modifiers abstract interface getter setter encapsulation abstraction",
  hierarchy:
    "single multilevel hierarchical multiple diamond inheritance super this",
  binding: "overloading overriding polymorphism runtime static final const",
  relations: "association aggregation composition coupling cohesion",
  solid:
    "single responsibility open closed liskov substitution interface segregation dependency inversion solid",
  patterns: "singleton factory observer design pattern",
  frequency: "hashmap hash map dictionary histogram counts multiset",
  window: "sliding window rolling sum contiguous fixed width subarray",
  prefix: "prefix sum cumulative range queries running total",
  stack: "lifo push pop nesting brackets undo postfix",
  queue: "fifo enqueue dequeue circular buffer breadth first bfs",
  mono: "nearest next greater element stock span histogram monotonic stack",
  mean: "average arithmetic mean weighted speed",
  work: "time work efficiency rates pipes tanks",
  structure: "paragraph sequencing para jumbles connectors",
  clarity: "grammar sentence correction agreement modifiers",
  ordering: "order ranking seating arrangements puzzles",
  sufficiency: "data sufficiency ds statements",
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
