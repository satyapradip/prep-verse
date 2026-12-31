// Aligned with the immutable Java card order in books.ts.
export const javaNotes = [
  [
    "Compile with javac --release 21 Main.java and launch with java Main. The JVM loads, links and initializes classes.",
    "A runtime image can omit development tools. JRE describes the runtime role here.",
  ],
  [
    "int[] a = new int[1] starts with a[0] equal to 0. String[] slots start as null.",
    "An uninitialized local is different from a defaulted field.",
  ],
  [
    "9 / 2 gives 4. With 9 / 2.0 the result is 4.5.",
    "Casting the final quotient to double cannot recover the missing fraction.",
  ],
  [
    "for (int i=0; i<3; i++) visits 0, 1 and 2.",
    "A colon case can fall through. Arrow rules finish their own branch.",
  ],
  [
    '"rain".substring(1,3) gives "ai". String indices count UTF-16 units.',
    "An exclusive end index can equal length. charAt(length) fails.",
  ],
  [
    'new StringBuilder("cat").reverse().toString() yields "tac".',
    "Sharing a StringBuffer can still require locking around a sequence of calls.",
  ],
  [
    "With Box b = a, both names select the same Box. new Box() creates another one.",
    "An instance field belongs to one object. A static field belongs to its class.",
  ],
  [
    "interface Bell { void ring(); } lets unrelated types share one operation.",
    "Implement ring as public. Static interface utilities belong to the interface.",
  ],
  [
    "abstract class Shape { abstract double area(); } leaves the formula to children.",
    "A constructor can initialize inherited state even when the base itself is abstract.",
  ],
  [
    "package shop; groups related types. import java.util.List; shortens one name.",
    "An import changes spelling. It cannot grant access across modules.",
  ],
  [
    'Integer.valueOf("7") gives an object. Integer.parseInt("7") gives a primitive.',
    "Wrapper equality can depend on wrapper type as well as numeric value.",
  ],
  [
    "List<Integer> xs = List.of(6) boxes 6. int n = xs.get(0) unboxes it.",
    "Generic types use reference arguments. List<int> is illegal.",
  ],
  [
    "Thread.sleep(10) requires a plan for InterruptedException.",
    "Catching interruption and silently continuing can lose a cancellation request.",
  ],
  [
    'Integer.parseInt("six") throws NumberFormatException at runtime.',
    "Unchecked describes the compiler obligation. Validate input anyway.",
  ],
  [
    "try (var r = Files.newBufferedReader(path)) { return r.readLine(); } closes r on exit.",
    "A return in finally can hide an earlier failure.",
  ],
  [
    "throw new IOException() signals failure now. throws IOException warns the caller.",
    "Declaring a failure never schedules it to happen.",
  ],
  [
    "class BadRow extends Exception { BadRow(Throwable t){ super(t); } } keeps the cause.",
    "Choose checked or unchecked based on the caller contract.",
  ],
  [
    "new ArrayList<>(50) reserves capacity but starts with size zero.",
    "Call add before set on a new slot. Capacity is different from size.",
  ],
  [
    "A LinkedList can use addLast(job) and removeFirst() for FIFO work.",
    "Repeated get(i) may traverse many links. Iterate instead.",
  ],
  [
    "HashSet uses equality and hashing. TreeSet uses ordering and can provide first().",
    "A comparison of zero collapses entries even when equals differs.",
  ],
  [
    'counts.getOrDefault("red", 0) supplies a value for an absent key.',
    "A present null mapping can still produce null.",
  ],
  [
    "With keys 3 and 7, floorKey(5) returns 3 and ceilingKey(5) returns 7.",
    "lowerKey excludes exact matches while floorKey includes them.",
  ],
  [
    'counts.merge("ok", 1, Integer::sum) makes one atomic count update in ConcurrentHashMap.',
    "Thread-safe calls do not turn a sequence of calls into a transaction.",
  ],
  [
    'In ArrayDeque, offer("A") followed by peek() leaves A available for poll().',
    "PriorityQueue chooses by priority. Its iterator can use a different order.",
  ],
  [
    "Comparator.comparingInt(String::length).thenComparing(String::compareTo) breaks length ties by content.",
    "Returning a subtraction as a comparison can overflow.",
  ],
  [
    "new Thread(task) begins in NEW. After task completion the state is TERMINATED.",
    "RUNNABLE includes ready threads. A state snapshot can change immediately.",
  ],
  [
    "Runnable job = () -> log(); supplies work. new Thread(job).start() schedules it.",
    "Direct run on an ordinary platform Thread uses the caller. Direct run on a virtual Thread does nothing.",
  ],
  [
    "synchronized (guard) { balance += amount; } protects cooperating callers.",
    "Different monitors cannot protect one shared invariant together.",
  ],
  [
    "Write the payload before setting a volatile ready flag. Read the flag before consuming the payload.",
    "A visible read and a visible write still leave a gap in count++.",
  ],
  [
    "try (var pool = Executors.newFixedThreadPool(2)) { pool.submit(job); } closes the owned pool in Java 21.",
    "Waiting for child tasks queued to the same saturated pool can stall everyone.",
  ],
  [
    "if (lock.tryLock()) { try { edit(); } finally { lock.unlock(); } }",
    "Release only after success. Every reentrant acquisition needs a matching release.",
  ],
  [
    "IntUnaryOperator twice = n -> 2*n; gives 8 for twice.applyAsInt(4).",
    "A captured local binding must stay stable. Its referenced object may change.",
  ],
  [
    "Predicate<String> blank = String::isBlank; asks a yes or no question.",
    "Consumer accepts a value with no result. Supplier produces one with no input.",
  ],
  [
    "List.of(1,3).stream().map(x -> x+1).toList() produces [2, 4].",
    "Use a new stream for another terminal operation. Avoid relying on side effects in intermediate stages.",
  ],
  [
    'Optional.ofNullable(name).orElse("Guest") handles a missing name.',
    "orElse builds its argument eagerly. Use orElseGet for costly fallback work.",
  ],
  [
    "Function<String,String> clean = String::strip; uses its input as receiver.",
    "A bound reference such as prefix::concat evaluates prefix when created.",
  ],
  [
    "Two invocations have two frames. Both may hold references to the same array.",
    "A local reference and its heap referent have different lifetimes.",
  ],
  [
    "Draw root → list → photo. Removing the list entry breaks that path.",
    "Another strong path can keep the photo alive. A GC request promises no deadline.",
  ],
  [
    "Mark from roots, sweep dead space, compact survivors. Generational collectors focus effort by object age.",
    "Collectors vary. Compaction is not required after every collection.",
  ],
  [
    "A static cache retaining every uploaded image can grow for the entire process lifetime.",
    "Track retained bytes and remove stale entries. A larger heap can delay the symptom.",
  ],
] as const;
