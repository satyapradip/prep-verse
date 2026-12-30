export const books = {
  OOP: `
#Foundations
Class|A type defining fields and behaviour shared by its instances.|Where would you declare the balance field common to all accounts?
Object|One instance with its own identity and state.|Two accounts have identical balances. What makes each a separate entity?
Method|An operation defined on a type, often acting on the receiver.|Where should the logic for debiting an account live?
Constructor|Initialises a new instance and can enforce valid starting state.|Where can a Java account reject a negative opening balance?
Destructor|In C++, runs at object destruction. Use RAII for deterministic resource release. Java uses explicit cleanup for scarce resources.|Which C++ member can release a file at scope exit?
Identity vs equality|Two references can denote one object. Distinct objects can compare equal by value.|Why can two separate Java strings satisfy equals but fail ==?
Instance field|Each instance owns a separate slot, though slots may reference shared data.|How can two counters advance independently in the same class?
#Encapsulation and abstraction
Encapsulation|Group state with operations that guard its rules.|How can an account prevent spending beyond its limit?
Access modifiers|Java private restricts access, package access stays local, protected adds subclass access under rules and public exposes the API.|How do you hide a Java field from unrelated classes?
Getter|Exposes a value. A defensive copy can prevent mutation through the returned reference.|How could a caller change a private list through a read method?
Setter|Changes a property. Validate before assigning or expose a narrower operation.|Where can a temperature object reject impossible updates?
Abstraction|Expose the required behaviour while hiding implementation choices.|What lets a caller request payment without knowing the network protocol?
Abstract class|A non-instantiable base can share fields and implemented methods while requiring subclass operations.|How can related Java shapes inherit common state and supply their own area calculation?
Interface|A contract that unrelated types can implement. Java permits multiple interfaces and default methods.|How can unrelated classes promise the same export operation?
#Inheritance
Single inheritance|A subclass directly extends one base class.|How would you describe Dog extending Animal with no other base?
Multilevel inheritance|An inheritance chain passes features through intermediate types.|What structure links Vehicle to Car to ElectricCar?
Hierarchical inheritance|Several direct children share one parent.|What structure results when Circle and Square both extend Shape?
Multiple inheritance|One class has several direct bases in languages such as C++. Java permits several interface contracts instead.|How can a C++ class inherit from two direct bases?
Diamond problem|Two paths to a common base may duplicate state. C++ virtual inheritance can share the base subobject.|Why might a grandchild in C++ contain two copies of a grandparent?
super|In Java this selects superclass construction or a superclass implementation.|How can an override reuse the parent implementation in Java?
this|Refers to the current receiver in a Java instance context.|How do you distinguish the field from a parameter with the same name?
#Polymorphism and modifiers
Overloading|Same name, different parameter signatures. Java selects at compile time using declared types.|What allows print(int) and print(String) to coexist?
Overriding|A subclass supplies a compatible replacement for an inherited instance method.|How can a child customise the same operation signature?
Runtime polymorphism|Dynamic dispatch chooses the overridden implementation on the actual receiver.|Why does an Animal reference holding a Dog call Dog.speak?
Static member|A Java class member belongs to the class. Static methods are hidden and resolved by declared type.|How can every instance share one declared counter?
final in Java|A final variable cannot be reassigned after initialisation. A final method cannot be overridden and a final class cannot be extended. A final reference can still point to a mutable list.|Why can a final list still allow additions?
const in C++|A const member function cannot ordinarily change non-mutable fields through its receiver.|How can a C++ read operation be callable on a constant object?
#Relationships and design
Association|A general link between otherwise distinct objects.|How would you model a doctor treating a patient without owning the patient?
Aggregation|A weak whole-part relationship where parts can live independently.|Which relationship suits a team whose players can leave and join another team?
Composition|Strong whole-part ownership. A part belongs to one whole at a time and its lifecycle is tied to that owner.|How would you model order lines that exist only inside an order?
Coupling|Measures dependence between components. Narrow contracts reduce the impact of change.|Why does changing one concrete database class force changes in many callers?
Cohesion|Measures how closely a module’s responsibilities belong together.|What is low when one class handles payroll, email formatting and disk cleanup?
Single responsibility|The S in SOLID. Group behaviour with one reason to change.|Why separate tax policy changes from PDF formatting?
Open–closed|The O in SOLID. Allow extension through stable abstractions.|How could you add a payment provider without editing every checkout branch?
Liskov substitution|The L in SOLID. A subtype must honour the promises of the base type.|Why is a read-only subtype unsafe if the base promises successful writes?
Interface segregation|The I in SOLID. Clients should depend only on operations they need.|Why split a large multifunction printer contract for a print-only device?
Dependency inversion|The D in SOLID. Policy and low-level details depend on abstractions.|Why give a service a storage contract instead of constructing a specific database?
Singleton|Restricts a class to one shared instance in a defined scope. Global state complicates tests.|Which pattern limits an in-process registry to one shared instance?
Factory|Encapsulates construction and returns a product through a common contract.|Where could a file type determine which parser to create?
Observer|Subscribers receive notifications when a publisher changes. Unsubscribe when done.|How can several displays update when one price changes?
`,
  DSA: `
#Basics and maths
Big-O time|Bounds growth with input size. Repeated halving gives logarithmic steps.|How do you compare growth independently of processor speed?
Auxiliary space|Count extra live storage including recursive frames. Exclude input unless asked for total space.|Why can a recursive traversal use memory without allocating an array?
Bit manipulation|AND tests masks, OR sets bits and XOR toggles. For positive n, n AND (n−1) clears the lowest set bit.|How can you remove a single set bit in constant word operations?
Prime numbers|A prime exceeds one and has no factor from 2 through its square root. A sieve marks composite multiples.|Why can trial division stop after the square root?
GCD and LCM|Euclid replaces (a,b) with (b,a mod b) until b is zero. For positive inputs LCM = a / GCD × b.|How can you find the earliest shared repeat of two positive periods?
Modular arithmetic|Reduce after additions and products. Normalise negative remainders when indexing.|How do you wrap a cursor around a fixed ring?
#Linear structures
Arrays|A 1D index gives direct access. Row-major 2D offset is row × columns + column for zero-based coordinates.|How can you flatten a grid into a contiguous buffer?
Strings|A character sequence. Clarify whether positions count bytes, code points or visible symbols.|Why might a visible emoji occupy multiple storage units?
Linked lists|Singly linked nodes point forward, doubly linked nodes also point back and circular lists link the end to the start.|How can you splice a known doubly linked node without shifting a suffix?
Stacks|Push and pop the newest item. LIFO suits nested work.|Which structure restores suspended callers in reverse order?
Simple and circular queues|FIFO serves oldest first. A circular buffer wraps indices to reuse slots.|How can a bounded arrival line reuse space at its front?
Deque|A double-ended queue allows insertion and removal at both ends.|Which container can add urgent jobs at the front and ordinary jobs at the back?
Priority queue|Serves the best key first. A binary heap offers logarithmic insert and removal.|Which abstraction schedules the earliest deadline regardless of arrival?
Monotonic stack|Keep ordered unresolved candidates. Each position is pushed once and popped at most once.|How can one scan find the next taller item for every position?
#Search and sorting
Binary search|On sorted data lower bound finds first ≥ target, upper bound first > target. Their difference counts matches.|How do you find a threshold in logarithmic comparisons?
Merge sort|Split and merge sorted halves in O(n log n). Taking left on ties preserves order.|Which stable comparison sort combines adjacent sorted runs?
Quick sort|Partition around a pivot. Random pivots give expected O(n log n), with quadratic worst case.|Why can repeated extreme pivots hurt performance?
Counting sort|Count keys in a bounded integer range. Time O(n + range).|How can you sort millions of marks ranging only from 0 to 100?
Radix sort|Process digits in passes. Least-significant-first needs stable passes.|Why preserve lower digit order when sorting by the next digit?
#Problem-solving methods
Recursion|Reduce to a smaller instance and stop at a base case.|What lets a function solve a smaller instance of itself?
Backtracking|Choose, explore, undo. Prune partial candidates that cannot work.|How can you enumerate legal arrangements without retaining failed choices?
Two pointers|Move two indices only when a proof eliminates candidates.|How can sorted endpoints rule out many possible partners at once?
Sliding window|Maintain a contiguous range by updating only entering and leaving data.|How can you avoid resumming a fixed-length interval after each move?
Prefix sums|Store the sum before each boundary. Range [l,r) equals P[r] − P[l].|How can static range totals take constant time after one scan?
Greedy algorithms|Commit to a local choice only with a proof such as an exchange argument.|Which approach commits to earliest finish for interval scheduling?
Divide and conquer|Split into smaller independent instances and combine results.|What strategy underlies recursive merging of sorted halves?
#Hashing and trees
HashMap and HashSet|A map stores values by key. A set stores membership. Good hashing gives expected constant lookup.|How do you choose between counting occurrences and checking presence?
Collision resolution|Chaining groups keys in buckets. Open addressing probes other slots. Compare actual keys.|How can two unequal keys share a hash safely?
Binary trees and BST|Binary nodes have at most two children. A search tree orders its subtrees. In-order yields sorted keys.|Which tree property lets comparison discard a whole subtree?
AVL tree|A height-balanced BST uses rotations to keep subtree heights within one at every node.|How can a search tree stay shallow after sorted insertions?
Segment and Fenwick trees|Segment trees combine interval aggregates. A Fenwick tree stores partial sums. Both support logarithmic point updates and range sums.|Which structures handle changing values and repeated range queries?
Heap|A binary heap is complete with each parent ordered against its children. Only the root is guaranteed extreme.|Why can the minimum be read without sorting everything?
Trie|Follow one symbol per edge. Shared prefixes share paths. Mark complete keys explicitly.|How can autocomplete reuse the start of many words?
#Graphs
BFS and DFS|Breadth first uses a queue for unweighted distances. Depth first uses recursion or a stack for deep exploration.|Which traversal order visits every distance-one neighbour before distance two?
Shortest path|Dijkstra handles nonnegative weights. Bellman–Ford permits negative edges and can detect reachable negative cycles.|Why can a negative edge invalidate a settled greedy distance?
Minimum spanning tree|An MST connects all vertices of a connected undirected weighted graph with minimum total edge weight. Prim and Kruskal are common methods.|How would you minimise total cable length to connect every site?
Topological sort and DSU|Topological order respects directed dependencies in a DAG. Disjoint set union merges components and tests connectivity in undirected graphs.|Which operations distinguish dependency scheduling from merging groups?
#Dynamic programming
Memoization and tabulation|Cache repeated subproblems on demand or fill them bottom-up. A 1D or 2D state stores one or two changing coordinates.|How can overlapping recursive states be computed once?
Knapsack|In 0/1 knapsack update capacity downward to avoid reusing the same item. Upward updates can allow repetition.|Why does capacity loop direction change item reuse?
LCS, LIS and graph DP|LCS tracks two prefixes. LIS tracks increasing subsequences. Tree DP combines child results. DAG DP follows dependencies in topological order.|Which state choices suit two strings, one sequence or a dependency graph?
`,
  DBMS: `
#Foundations
File system vs DBMS|Files store bytes. A DBMS adds shared constraints, queries, transactions and recovery.|Why centralise integrity checks across several applications?
Three-schema architecture|External views serve users, the conceptual schema describes logical data and the internal schema describes storage.|Which three levels separate user views from disk layout?
Data independence|Physical changes preserve the logical schema. Logical independence preserves external views through logical changes.|Why can adding an index leave application queries unchanged?
ER and EER diagrams|Entities have attributes and relationships with cardinalities. EER adds specialisation and generalisation.|How would you diagram employees with manager and engineer subtypes?
#Relational model
Superkey|Any attribute set uniquely identifying a row, even with extra columns.|What is a unique identifier that need not be minimal?
Candidate key|A minimal superkey. Dropping any attribute destroys uniqueness.|Which identifiers are eligible for selection as the main key?
Primary key|Chosen candidate key with unique, non-null values. It can span columns.|How is the main identifier of a table declared?
Foreign key|References an eligible unique key. Non-null references must match under the declared constraint.|What prevents an order from naming an absent customer?
Relational algebra|Operators such as selection, projection and join transform relations.|Which formal query approach explicitly combines relational operations?
Relational calculus|Describe required tuples or domain values through logical predicates.|Which relational language describes the required facts declaratively?
#SQL operations
DDL and DML|CREATE and ALTER change definitions. INSERT, UPDATE and DELETE change rows.|Which SQL categories separate schema changes from row edits?
DCL and TCL|GRANT and REVOKE govern access. COMMIT and ROLLBACK decide transaction outcomes.|Which SQL commands control permissions and transaction boundaries?
Inner join|Keep matching combinations from both inputs. Repeated matches multiply rows.|Why might an unmatched customer vanish from an order report?
Outer join|A left join preserves left rows with nulls on missing matches. Right reverses it and full preserves both sides.|How can a report keep customers with no orders?
Self and cross joins|A self join uses aliases for one table in different roles. A cross join emits every pair.|How do manager links differ from generating every size and colour?
Subqueries|A query inside another can test existence or compute a value. Correlation references the outer row.|How can you test whether any related payment exists?
Views|A regular view names a query. A materialised view stores results and needs refresh.|How can you expose only selected columns under a reusable name?
Stored procedures|Named server-side routines execute a sequence of operations when called.|How can clients invoke a shared multi-step database routine?
Triggers|Run automatically in response to declared events such as inserts.|What can write an audit row automatically after each change?
#Database design
Functional dependency|X determines Y if equal X always implies equal Y in legal data.|What rule says one student ID has one birth date?
First normal form|1NF keeps each attribute value atomic for its domain. Avoid repeating column groups.|Why move several phone fields into separate rows?
Second normal form|2NF removes dependencies of non-prime attributes on only part of a candidate key.|Why separate course title from a student-course enrolment?
Third normal form|3NF requires a superkey determinant or a prime dependent attribute for every nontrivial dependency.|Why move department names out of an employee table keyed by employee ID?
BCNF|Every nontrivial functional dependency must have a superkey determinant.|Which normal form removes the prime-attribute exception of 3NF?
Fourth normal form|4NF requires superkey determinants for nontrivial multivalued dependencies.|Why split independent hobbies and languages into separate relations?
Denormalization|Deliberate redundancy can reduce joins at the cost of maintaining consistency.|Why might a reporting table duplicate a computed total?
#Transactions
ACID|Atomicity groups all changes, consistency preserves rules, isolation limits interference and durability retains committed results.|Which guarantees matter when moving funds between accounts?
Transaction states|Active work can partially commit then commit, or fail and roll back to aborted.|Where does a failed transaction end after rollback?
Serializability|A concurrent schedule is equivalent to some serial order. Acyclic precedence means conflict serializability.|What property lets interleaved transactions behave like sequential ones?
Locking|Shared locks allow readers. Exclusive locks exclude conflicting access. Two-phase locking separates acquisition and release.|How can a writer prevent conflicting changes to a row?
Timestamp ordering|Assign transaction timestamps and reject conflicting operations that violate their order.|How can concurrency control impose order without waiting on locks?
Database deadlock|A cycle of transactions waits for held locks. Abort a victim and retry as appropriate.|Why might two transactions each wait for the other’s row?
#Storage and indexes
B-tree|Balanced multiway search keeps leaf depths equal and reduces page reads.|Why use high branching factors for disk indexes?
B+ tree|Internal keys guide searches and linked leaves hold data entries for ordered scans.|Which index layout efficiently continues a sorted range scan?
Hash index|A hash selects a bucket for equality. Neighbouring keys need not share a bucket.|Why might an equality index perform poorly on ranges?
File organisation|Heap files allow unordered insertion. Sorted files favour ordered scans. Hash files group by bucket.|What physical choices trade insertion cost against ordered reads?
Document database|Stores nested records with flexible fields, often JSON-like.|Where can product variants have different nested attributes?
Key-value database|Retrieve a value by a unique lookup key. Secondary searches depend on the engine.|What simple model fits fetching a session by ID?
Columnar and wide-column stores|Columnar layouts group values by column for scans. Wide-column databases organise sparse rows into column families.|Why distinguish analytics storage layout from a column-family data model?
Graph database|Nodes and relationships represent connected data directly.|Which database model naturally follows friends of friends?
`,
  OS: `
#System basics
System call|A controlled request to the kernel for a service such as file access.|How can a user process request privileged I/O?
Kernel types|Monolithic kernels host many services in kernel space. Microkernels move more services into user processes.|Why might driver isolation add communication overhead?
Booting|Firmware starts a loader, which loads the kernel. The kernel prepares hardware and starts user space.|How does control reach the first system process?
#Processes and threads
Process states|New, ready, running, waiting and terminated. Ready waits for CPU, blocked waits for an event.|Which process state describes waiting for disk input?
Process control block|The PCB stores process identity, state, scheduling and saved execution information.|Where can the OS record a suspended process’s context?
Context switching|Save one execution context and restore another. Switching costs time and may disturb caches.|Why can very frequent preemption lower throughput?
Process vs thread|Threads share process resources and address space but keep their own stacks and registers.|Which execution units can share a heap while keeping separate call stacks?
User and kernel threads|A runtime can schedule user threads. The OS schedules kernel threads.|Who manages lightweight execution inside a runtime?
Thread models|Many-to-one multiplexes onto one kernel thread. One-to-one maps directly. Many-to-many uses a pool. One kernel thread cannot run on two cores simultaneously.|Why can a many-to-one runtime struggle to use several cores?
#CPU scheduling
Scheduling metrics|Turnaround is finish minus arrival. Response is first run minus arrival. Waiting counts time ready but unscheduled.|How do you measure the delay before a task first runs?
FCFS scheduling|First come first served runs in arrival order. A long job can delay short ones.|Which CPU policy suffers a convoy behind a long first job?
SJF|Shortest job first chooses the smallest estimated next CPU burst without preempting it.|Which policy favours the briefest ready task when the CPU frees up?
SRTF|Shortest remaining time first can interrupt a running task for a shorter remaining burst.|Which policy may switch immediately when a brief job arrives?
Round robin|Each ready task gets a time quantum then rotates if unfinished.|How can interactive users receive regular turns?
Priority scheduling|Run higher-priority jobs first. Aging can raise waiting jobs to prevent starvation.|Why increase a task’s priority as its waiting time grows?
Multilevel queue|Separate ready queues by class with scheduling within and across queues. Feedback variants allow movement.|How can foreground and batch work use different CPU policies?
#Synchronisation
Race condition|Outcomes depend on operation interleaving. A read-modify-write can lose updates.|Why can two increments produce only one increase?
Critical section|Code touching shared state may require mutual exclusion, progress and bounded waiting.|Which region must protect a shared counter update?
Mutex|Ownership-based lock. The owner releases it after exclusive access.|How can one thread at a time update a shared list?
Semaphore|Wait consumes a permit, blocking if needed. Signal releases a permit.|How can five identical resources support at most five concurrent users?
Producer–consumer|Track empty and filled slots and protect buffer changes. Wait for a slot before locking the buffer.|How can a bounded buffer prevent reading empty slots?
Dining philosophers|Competing neighbours each need two resources. A global acquisition order breaks circular wait.|Why can grabbing one fork each halt a whole table?
#Deadlocks
Necessary conditions|Mutual exclusion, hold and wait, no preemption and circular wait are all necessary for classic resource deadlock.|Which four conditions must coexist for a classic resource deadlock?
Resource allocation graph|Processes request resources and resources point to holders. A cycle proves deadlock for single-instance types.|When does a wait cycle suffice to prove a resource deadlock?
Prevention|Make a necessary condition impossible, for example by ordering all locks.|How can a resource policy rule out circular wait by construction?
Avoidance and Banker’s algorithm|Simulate a grant and require a safe completion sequence using declared maxima. Unsafe need not mean deadlocked.|Why refuse an available allocation based on possible future needs?
Detection and recovery|Look for blocked cycles or unmet requests, then roll back, preempt where possible or terminate a victim.|What can an OS do after a deadlock has already formed?
#Memory
Paging|Fixed-size virtual pages map to physical frames. The last page can waste space internally.|How can a process occupy noncontiguous equal-sized frames?
Segmentation|Variable logical units use base and limit checks and can suffer external fragmentation.|How can code and data have independent variable-length bounds?
Virtual memory|Translate process addresses to physical locations for isolation and flexible placement.|Why can two processes safely use the same virtual address?
Demand paging|Load an absent valid page on access after a page fault.|Why might an untouched page never enter physical memory?
FIFO replacement|Evict the earliest loaded page. More frames can sometimes increase faults.|Which page policy can exhibit Belady’s anomaly?
LRU replacement|Evict the page whose last use is farthest in the past.|Which page policy uses recency rather than arrival?
Optimal replacement|Evict the page needed farthest in the future. It serves as a benchmark.|Why does the theoretical best replacement require future knowledge?
Thrashing|Working sets exceed available frames and page transfers dominate useful work.|Why can reducing active processes improve CPU utilisation?
#Files and storage
Disk FCFS and SSTF|FCFS follows arrival. Shortest seek time first serves the nearest track but can starve distant requests.|Which disk policy risks indefinitely delaying a distant track?
SCAN and C-SCAN|SCAN serves in both directions. Circular SCAN serves in one direction then returns to restart.|How does a circular elevator policy change disk service order?
Contiguous allocation|Store a file in adjacent blocks for direct access. Growth may require relocation.|Which allocation makes sequential reads simple but file growth difficult?
Linked and indexed allocation|Linked blocks point to successors. Indexed allocation stores block addresses separately for faster random access.|How can a fragmented file support direct block lookup?
Directory structures|Flat directories share one namespace. Trees organise paths. Links can create shared or cyclic structures.|How can two folders contain different files with the same name?
`,
  Networks: `
#Foundations
Topologies|Star uses a central connection, bus shares a backbone, ring forms a loop and mesh offers redundant paths.|Which layout concentrates access links at one central device?
LAN, MAN and WAN|Local, metropolitan and wide area networks describe increasing geographic scope.|How would you distinguish a campus network from an intercity network?
OSI model|Physical, data link, network, transport, session, presentation, application, from bottom to top.|Which seven layers separate signalling from application functions?
TCP/IP model|Link, internet, transport and application group the functions of the Internet stack.|Which four-layer model places IP below transport?
Physical layer|Bits travel as signals. Bandwidth concerns capacity and latency concerns delay.|Why can a high-capacity link still have high delay?
#Link layer
Framing|Mark link-layer message boundaries using lengths or delimiters and escaping.|How can a receiver separate consecutive link messages?
CRC|A cyclic redundancy check detects many transmission errors using a polynomial remainder.|Which error check uses a shared polynomial?
Hamming code|Parity positions identify a single erroneous bit for correction in the standard model.|How can redundant check bits locate a single flipped bit?
Stop-and-wait|Send one frame and await acknowledgement before continuing.|Why can a long round trip leave a link idle?
Sliding window protocol|Allow several unacknowledged frames up to a limit to keep data in flight.|How can a sender avoid waiting after every frame?
CSMA/CD and CSMA/CA|Shared half-duplex Ethernet detects collisions. Wi-Fi uses avoidance with sensing and backoff.|Why do wireless stations use collision avoidance?
Switching|A learning Ethernet switch records source MAC addresses and forwards using the destination table.|How does a switch learn which port reaches a device?
ARP|Resolves an IPv4 next-hop address to a local link address on Ethernet.|How can a host discover its gateway’s MAC address?
#Internet layer
IPv4 and IPv6|Addresses use 32 and 128 bits respectively. IPv6 uses neighbour discovery in place of ARP.|Why does a newer IP address format have a much larger address space?
Subnetting and CIDR|A prefix length counts network bits. An IPv4 /26 leaves six bits and 64 addresses before reservations.|How many addresses fit in an IPv4 /26?
NAT|Translate addresses at a boundary. Port translation can share one public address among flows.|How can multiple private hosts share a public IPv4 address?
Distance vector and RIP|Routers exchange distance estimates with neighbours. RIP measures hops and treats 16 as unreachable.|Which routing protocol limits usable paths to 15 hops?
Link state and OSPF|Routers distribute link information and compute shortest paths over a topology map.|Which interior routing approach builds a map before computing paths?
BGP|Autonomous systems exchange reachable prefixes and path attributes. Policy influences route selection.|Why might an interdomain route differ from the shortest path?
ICMP|Reports network errors and diagnostic information. Echo requests and replies support reachability checks.|Which protocol can signal that a destination is unreachable?
#Transport
TCP|An ordered reliable byte stream. Application writes need their own message boundaries.|Why can one read contain bytes from several writes?
UDP|Independent datagrams preserve message boundaries without guaranteed delivery or ordering.|Which transport leaves reliability to the application?
Three-way handshake|TCP normally starts with SYN, SYN-ACK and ACK to synchronise sequence numbers.|How do both TCP peers acknowledge initial sequence state?
Flow control|The receiver advertises a window to limit data beyond its buffer capacity.|What protects a slow receiving application from buffer overload?
Congestion control|A congestion window limits traffic based on network feedback. The receiver window is a separate bound.|What limits sending when the path itself is overloaded?
Slow start and AIMD|Classic TCP starts with rapid growth, then uses additive increase and multiplicative decrease in congestion avoidance.|Why does classic TCP change growth rates after a threshold?
Ports and sockets|Ports identify transport endpoints within a host. A socket is an OS communication endpoint.|How can many client connections share one server port?
#Applications
HTTP and HTTPS|HTTP exchanges requests and responses. HTTPS protects HTTP traffic using TLS.|What changes when web requests use a protected transport?
DNS|A distributed system maps names to records. Caches reuse answers according to TTL.|Why might a changed hostname record take time to appear?
DHCP|Hosts obtain leased configuration such as addresses, gateway and DNS settings.|How can a laptop receive network settings automatically?
FTP|Traditional file transfer uses separate control and data connections.|Which file protocol separates commands from file contents?
SMTP|Mail submission and relay move outgoing messages between mail systems.|Which protocol passes outgoing mail to a relay?
POP3 and IMAP|POP3 retrieves mail. IMAP synchronises mailbox state across clients.|Which mail access model supports synchronised folders?
SSH|An authenticated encrypted channel supports remote login and administration.|What protects an interactive remote shell in transit?
#Security concepts
Firewalls|Filter network traffic using policy rules. Stateful filters can track connection state.|Where can traffic be allowed or denied by connection policy?
SSL and TLS|TLS succeeded SSL. Protected sessions provide confidentiality and integrity and commonly authenticate the server.|Which protocol protects modern HTTPS connections?
Symmetric encryption|Communicating parties use shared secret key material for efficient data protection.|Which encryption family uses shared secret keys?
Asymmetric encryption|A public key can encrypt for the corresponding private key holder. Keep the private key secret.|How can a sender encrypt for a recipient using public information?
VPN|A virtual private network carries selected traffic through a protected tunnel to a gateway or peer.|How can remote users reach an internal network through a tunnel?
Encapsulation|Each layer adds its own control information around the payload for the next layer.|Why does a packet contain headers from several protocols?
`,
  Java: `
#Core Java
JVM, JRE and JDK|The JVM executes bytecode. A runtime includes the JVM and libraries. The JDK adds development tools such as javac.|Which toolkit compiles source and which machine executes bytecode?
Data types|Primitives hold values. Reference variables point to objects or hold null. Local variables need definite assignment before use.|Why can an object variable be null while an int cannot?
Operators|Integer division truncates toward zero. Short-circuit AND and OR can skip the right operand.|Why does 7 / 2 give 3 with int operands?
Control flow|Conditions and switch choose branches. Loops repeat. Break exits and continue skips to the next iteration.|How do you skip the rest of one loop iteration?
String|Immutable text. Use equals for content and == for reference identity.|Why can two equal strings have different references?
StringBuilder and StringBuffer|Both are mutable. Builder suits local edits. Buffer synchronises individual operations.|Which class avoids allocating a fresh immutable result for each append?
#Objects and types
Classes and objects|A class defines state and methods. Each instance has separate instance fields.|Why can two instances of the same type hold different balances?
Interfaces|Contracts may include default and static methods. A class can implement several interfaces.|How can unrelated types offer the same operation?
Abstract classes|A non-instantiable superclass can carry instance state and shared implementations.|When might related classes benefit from a common stateful base?
Packages|Group related types in namespaces. Members without access modifiers normally have package access.|Why might a member be visible only within its package?
Wrapper classes|Integer and similar types represent primitive values as objects in generic collections.|How can a generic collection hold int values?
Autoboxing and unboxing|Java can convert primitives to wrappers and back. Unboxing null throws NullPointerException.|Why can assigning a null Integer to an int fail?
#Exceptions
Checked exceptions|The compiler generally requires handling or declaring checked exceptions such as IOException.|Why does an unhandled file error prevent compilation?
Unchecked exceptions|RuntimeException subclasses and errors do not require a catch or throws declaration.|Why can invalid array access compile and still fail at runtime?
Try, catch and finally|Catch handles matching failures. Finally normally runs on exit, including return. Use try-with-resources for closing.|Where should cleanup run on both success and failure?
Throw and throws|Throw raises one exception object. Throws declares possible exceptions on a method.|How does raising an error differ from declaring it?
Custom exceptions|Extend an appropriate exception type and preserve the cause when wrapping failures.|How can a domain-specific failure carry the original error?
#Collections
ArrayList|Resizable array with constant-time indexing and amortised constant append. Middle inserts shift elements.|Which list suits frequent reads by numeric index?
LinkedList|Doubly linked nodes support efficient end operations but index access requires traversal.|Why can repeated indexed iteration become quadratic?
HashSet and TreeSet|A hash set uses hashing for expected fast membership. A tree set maintains sorted order using comparison.|Which set can iterate unique elements in sorted order?
HashMap|Stores one value per key. Equal keys must share a hash code. Avoid changing fields used in key equality.|Why can a mutable key become hard to retrieve?
TreeMap|Keeps entries in key order and supports range and nearest-key queries.|Which map can find the greatest key below a threshold?
ConcurrentHashMap|Supports concurrent access. Atomic operations such as merge avoid separate read and update races.|How can several threads safely increment a value by key?
Queue|Offer adds, poll removes and peek reads. Empty poll and peek return null. Ordering depends on implementation.|How can you inspect the next item without removing it?
Comparable vs Comparator|Comparable supplies natural order. Comparator supplies an external ordering strategy.|How can the same employees be sorted by name or by salary?
#Concurrency
Thread lifecycle|NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING and TERMINATED are the Java thread states.|What are the six states of a Java thread?
Runnable and Thread|Runnable defines work. Thread.start schedules execution. Calling run directly stays on the caller.|Why does invoking run directly fail to start a new thread?
synchronized|A shared monitor provides mutual exclusion and visibility between releases and later acquisitions.|How can a shared monitor protect a compound update?
volatile|A volatile field has visibility and ordering guarantees. Increment still involves a read and a write.|Why can visible updates still lose increments?
ExecutorService|Submit tasks through an execution policy. Shut down an owned executor when finished.|How can you reuse workers instead of starting one per task?
Explicit locks|Lock implementations may support timed acquisition. Release an acquired lock in finally.|How can a thread limit how long it waits for a lock?
#Modern Java
Lambda expressions|An expression supplies behaviour for a target functional interface. Captured local variables must be effectively final.|Why can a lambda read a local that is never reassigned?
Functional interfaces|One abstract method defines the function contract. Default methods can coexist.|What makes an interface eligible as a lambda target?
Streams API|Intermediate operations such as filter are lazy. A terminal operation drives evaluation. A stream is single-use.|Why might a filter do nothing until collection?
Optional|Represents a present or absent value. orElseGet computes a fallback lazily.|How can a method express a missing result without returning null?
Method references|A compatible existing method can replace a forwarding lambda, for example String::length.|How can a stream reuse a named method directly?
#Memory
Stack vs heap|Each thread has call frames for execution. Objects conceptually occupy a shared heap subject to optimisation.|Why can separate thread frames refer to one object?
Garbage collection|Reachability from roots governs reclamation. Losing one reference may leave others.|When can an unreachable object become eligible for reclamation?
Collection algorithms|Marking finds live objects. Sweeping reclaims space, compaction moves survivors and generational schemes separate ages.|How does a collector reduce fragmentation?
Memory leaks|Unneeded objects can stay reachable through caches or listeners. Bound retention and unregister listeners.|Why can memory use grow despite automatic collection?
`,
  Python: `
#Language basics
Syntax and indentation|Indentation groups statements. A colon starts a suite such as a function body.|Why can changing leading spaces change program behaviour?
Variables and dynamic typing|Names bind to objects. Types belong to objects and a name can be rebound.|Why can the same name refer to an integer and later a list?
Operators|Use == for value equality and is for identity. Floor division rounds toward negative infinity.|Why does −3 // 2 produce −2?
Control flow|For iterates over items. While checks a condition. Loop else runs on completion without break.|How can you detect a search that ended without finding a match?
Functions|A function returns None if no value is returned. Defaults are evaluated when the definition runs.|Why can a mutable default retain values between calls?
Arguments|*args gathers extra positional arguments in a tuple. **kwargs gathers extra named arguments in a dictionary.|How can a wrapper accept varied positional and named inputs?
#Containers
List|Ordered mutable sequence. Appending is amortised constant time. Removing the first element shifts the rest.|Why is a long list inefficient for repeated front removals?
Tuple|Immutable sequence of references. A referenced object may still be mutable.|Why can a list inside a tuple still change?
Set|Unique hashable values with expected fast membership. Iteration has no guaranteed sorted order.|How can you remove duplicate hashable values when order is irrelevant?
Dictionary|Maps hashable keys to values and preserves insertion order. Assigning the same key replaces its value.|Why does updating an existing key leave the length unchanged?
Comprehensions|List comprehensions build lists and dict comprehensions build key-value mappings with optional filters.|How could one expression transform only the even inputs?
#Objects
Classes and __init__|A class creates instances. __init__ initialises an already created instance and should return None.|Where do you initialise fields on a new Python instance?
self|The conventional first parameter of an instance method receives the instance.|How does a bound method access the object on which it was called?
Dunder methods|Special methods implement language protocols. __len__ supports len and __str__ provides readable text.|How can a custom type participate in built-in operations?
Inheritance and MRO|The method resolution order uses C3 linearisation. super continues along that order.|How are competing inherited methods resolved in a diamond?
@classmethod|Receives the class as cls and can build subclass-aware alternative constructors.|How can an inherited parser construct the calling subclass?
@staticmethod|Groups a function with a class without passing an instance or class automatically.|Where can a related utility live if it needs no receiver?
@property|Expose managed access through attribute syntax with an optional setter.|How can a computed attribute keep simple access syntax?
#Iteration and functions
Iterators|iter obtains an iterator. next consumes items until StopIteration.|How does a for loop know a source has ended?
Generators and yield|A generator pauses with local state preserved and produces results lazily.|How can a function stream records without building a full list?
Custom decorators|A callable transforms a function at definition time. functools.wraps preserves metadata on wrappers.|How can you add timing around several functions consistently?
Context managers|A with statement calls entry and exit hooks to manage a resource across normal or exceptional exits.|How can a file close reliably when processing fails?
Lambda|An anonymous function limited to one expression can serve as a short sort key.|How can you supply a one-line ordering function?
Map, filter and reduce|Map transforms, filter selects and functools.reduce folds items into an accumulator.|How do elementwise transformation, selection and accumulation differ?
#Files and errors
Exception handling|Try protects work, except handles matching errors, else follows success and finally performs cleanup.|Where should code run only if the protected block succeeded?
Custom exceptions|Subclass Exception for application-specific failures. Raise from a cause to preserve context.|How can callers distinguish a domain error from unrelated failures?
File I/O|Use text mode with an explicit encoding for characters and binary mode for bytes. Write mode truncates. Append mode keeps existing data.|How do text mode and binary mode differ?
JSON and CSV|JSON supports nested values. CSV represents rows with delimiter and quoting rules. Use the matching standard parser.|Why is splitting on commas unsafe for quoted fields?
#Modules and packages
Modules and packages|A module provides a namespace. Packages organise modules under dotted names.|How can related modules be organised under a common import path?
venv and pip|A virtual environment isolates installed packages. Invoke pip through the intended interpreter.|How can two projects use different versions of the same dependency?
os and sys|os provides operating-system interfaces. sys exposes interpreter information and command-line arguments.|Which modules distinguish environment access from interpreter details?
collections|Counter tallies hashable items. deque supports efficient operations at both ends.|Where are specialised counting and double-ended containers available?
itertools|Build lazy combinations and iterator pipelines. Some operations retain input pools.|How can you iterate over pairs without storing every pair?
datetime|Use timezone-aware values for instants and timedelta for elapsed intervals.|How do you represent elapsed days separately from a calendar date?
#Concurrency and internals
GIL|In a conventional GIL-enabled CPython interpreter only one thread executes Python bytecode at once. Free-threaded builds differ.|Why might CPU-heavy Python threads fail to scale across cores?
Multithreading|Threads share memory and can overlap blocking I/O. Protect compound changes to shared state.|How can several network waits overlap in a shared process?
Multiprocessing|Separate processes can parallelise CPU work but exchange data at a cost.|How can CPU-heavy tasks use several cores with separate interpreters?
asyncio|An event loop switches cooperative tasks at suspension points. Blocking work can stall other tasks.|Why can one blocking call delay unrelated coroutines?
Reference counting|CPython usually tracks references and can reclaim objects when the count reaches zero. Other implementations differ.|Why can deleting one name leave an object alive?
Cyclic garbage collection|A cycle can keep reference counts positive. The cyclic collector can reclaim unreachable tracked cycles.|How can two unreachable objects referencing each other be collected?
`,
} as const;
export type Book = keyof typeof books;
export const subjects = Object.keys(books) as Book[];
export type Card = { group: string; term: string; note: string; cue: string };
export function cards(subject: Book) {
  let group = "";
  const list: Card[] = [];
  for (const line of books[subject].trim().split("\n")) {
    if (line.startsWith("#")) {
      group = line.slice(1);
      continue;
    }
    const [term, note, cue] = line.split("|");
    list.push({ group, term, note, cue });
  }
  return list;
}

// Cards are parsed independently in the picker and the drill. Compare their terms.
export function alternatives(pool: Card[], c: Card, order: number[]) {
  const ordered = order.map((i) => pool[i]);
  const start = ordered.findIndex((x) => x.term === c.term);
  return [...ordered.slice(start + 1), ...ordered.slice(0, start)].sort(
    (x, y) => Number(y.group === c.group) - Number(x.group === c.group),
  );
}
