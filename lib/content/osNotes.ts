// In immutable OS card order. Search includes both the example and the trap.
export const osNotes = [
  [
    "Library call → optional kernel entry → return",
    "Several writes can share one flush. A system call can return to the same thread.",
  ],
  [
    "Driver beside kernel vs driver in its own process",
    "A small privileged core can isolate failures. Measure messaging costs before judging speed.",
  ],
  [
    "Firmware → loader → kernel → first user process",
    "A disk driver needed to mount root must be available before that mount. Early RAM files can help.",
  ],
  [
    "Ready waits for CPU. Blocked waits for an event.",
    "A device completion can move a waiter to ready. Dispatch is a separate decision.",
  ],
  [
    "PCB → identity, state, saved context, resource references",
    "A process record is bookkeeping. A multithreaded design also needs per-thread execution state.",
  ],
  [
    "Save P → restore Q → continue Q",
    "A privilege transition alone need not switch tasks. Include direct switch costs and possible cache disruption.",
  ],
  [
    "Same heap, separate call stacks",
    "A shared address space enables cheap communication and exposes shared data to accidental writes.",
  ],
  [
    "User scheduler selects a task. Kernel scheduler selects a carrier.",
    "A blocking call ties up a carrier. Check how many carriers remain available.",
  ],
  [
    "Many-to-one, one-to-one, many-to-many",
    "Parallelism cannot exceed either runnable carriers or available cores, even with thousands of ready tasks.",
  ],
  [
    "Arrival 2, first run 5, finish 11 → response 3, turnaround 9",
    "For waiting, remove both CPU and blocked time from turnaround. Throughput counts completions per time unit.",
  ],
  [
    "FCFS start = later of arrival and previous finish",
    "A long burst can delay many small ones. Insert idle gaps when no job has arrived.",
  ],
  [
    "SJF picks the shortest ready estimate at dispatch",
    "A new short arrival cannot interrupt nonpreemptive SJF. An estimate chooses order, actual duration consumes time.",
  ],
  [
    "SRTF compares remaining CPU bursts on arrival",
    "After running for 6 of 8 ms, a job needs 2 more. Comparing its original 8 can reverse the decision.",
  ],
  [
    "RR with quantum 2 gives a 5 ms burst turns of 2,2,1",
    "Place new arrivals in queue order. At a boundary check whether arrivals or the expired job enter first.",
  ],
  [
    "Aging raises a waiter’s rank. Inheritance boosts a blocking owner.",
    "Check whether larger numbers mean higher priority. A tie may still need a rule.",
  ],
  [
    "Fixed queues keep classes. Feedback can move jobs.",
    "Scheduling within a queue cannot fix starvation caused by strict priority between queues.",
  ],
  [
    "Load → compute → store",
    "Two atomic stores can still lose an update if both calculations read the same old value.",
  ],
  [
    "Protect test and update as one decision",
    "Mutual exclusion prevents overlap. Progress and bounded waiting address who gets in.",
  ],
  [
    "Lock → use → unlock",
    "A mutex has an owner. A blocking wait can save CPU when the current owner cannot run soon.",
  ],
  [
    "Free permits = initial + signals − successful waits",
    "A timeout does not consume a permit. Signalling after a failed acquisition can inflate capacity.",
  ],
  [
    "Producer reserves empty → locks → inserts → unlocks → signals filled",
    "A reserved slot can be neither free nor published. Holding the mutex while waiting for space can stall both sides.",
  ],
  [
    "Each diner needs the two adjacent forks",
    "Breaking a circular wait prevents that deadlock. Fair admission needs a separate argument.",
  ],
  [
    "Exclusive use + hold and wait + no preemption + circular wait",
    "All four are required in the classical model. A scheduler interrupt need not reclaim a device.",
  ],
  [
    "P → R requests. R → P assigns.",
    "For one instance of each type a cycle suffices in the standard model. With more, check other possible releases.",
  ],
  [
    "Nested locks in strictly increasing rank order",
    "A cycle cannot keep increasing. Same-resource upgrades need their own policy.",
  ],
  [
    "Need = maximum − held. Work starts at available.",
    "After a tentative grant, find a task whose entire need fits. Add its holdings back and repeat. Unsafe does not prove a present deadlock.",
  ],
  [
    "Detect using current requests, then choose a victim",
    "An inexpensive rollback can repeatedly hurt one job. Consider restart count as well as lost work.",
  ],
  [
    "Address = page × size + offset",
    "Replace the page number with its frame number. The offset stays fixed. Count a partial last page as a full frame.",
  ],
  [
    "Base 400, length 20 → offsets 0 through 19",
    "Check the limit before adding the base. Nonadjacent holes cannot hold one contiguous segment.",
  ],
  [
    "TLB miss → check page table",
    "A translation can be missing from the TLB while the page is resident. Different address spaces can map one address differently.",
  ],
  [
    "Legal absent page → obtain frame → load → update mapping → retry",
    "A dirty victim can add writeback. A genuine permission error needs different handling.",
  ],
  [
    "FIFO lists residents by load time",
    "Hits keep the order. Count initial fills as faults. More frames can occasionally increase misses.",
  ],
  [
    "LRU evicts the least recently touched resident",
    "A hit refreshes recency. Count distinct intervening pages when predicting reuse.",
  ],
  [
    "Optimal evicts the page with the most distant next use",
    "No further use counts as infinitely far away. This is a benchmark requiring future knowledge.",
  ],
  [
    "Working sets 6 and 7 with 2 shared → 11 frames",
    "Count shared frames once. High paging with low useful work can call for fewer active jobs.",
  ],
  [
    "Head 25 → 10 → 20 costs 15 + 10 cylinders",
    "FCFS follows arrival. SSTF recomputes nearest distance after each seek and can postpone distant work.",
  ],
  [
    "SCAN reverses at the boundary. C-SCAN wraps without serving on return.",
    "LOOK turns at a request. Check whether wrap movement counts and where the scan stops.",
  ],
  [
    "Physical block = extent start + logical index",
    "Check zero-based numbering. Growing a single extent needs adjacent space or relocation.",
  ],
  [
    "Linked blocks reveal the next address. Indexed blocks collect addresses.",
    "For cold reads count metadata too. A pointer inside a data block reduces usable payload.",
  ],
  [
    "Directory + name → file identity",
    "Hard links share a file. Symbolic links store paths that can become dangling. Traverse aliases with a visited set.",
  ],
] as const;
