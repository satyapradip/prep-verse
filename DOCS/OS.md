# Operating Systems · editorial ledger

31 December 2026 IST · [Student entry](http://127.0.0.1:4382/#os) · [Notes](http://127.0.0.1:4382/#os-notes) · [Verification](PHASE-12.md)

**Author copy with answer spoilers.** Each cell names the decision being tested and the correct displayed option. Append `-b`, `-i`, `-a` or `-p` to the stem for the public ID at revision 1. Each form has ten keys in each position. The [published index](../lib/content/osIndex.ts) fixes key positions independently of the text file order. [Key checks](../tests/phase12.test.mts) compare each result with a separately specified answer phrase. Inspect the files below for worked steps, two hints and each distractor's specific error.

## Coverage matrix

| # | Concept | ID stem | Beginner | Intermediate | Advanced | Pro |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | System call | `execution.call` | Identify a kernel service · B | Separate wrappers from entries · B | Trace a privilege transition · C | Handle partial output · B |
| 2 | Kernel types | `execution.kernel` | Classify a kernel design · A | Compare failure boundaries · D | Count service messages · B | Evaluate a performance claim · C |
| 3 | Booting | `execution.boot` | Order conventional boot stages · B | Localize an early failure · C | Trace root filesystem availability · A | Plan a recoverable update · C |
| 4 | Process states | `execution.state` | Distinguish ready from waiting · A | Follow an I/O completion · D | Account for ready intervals · B | Diagnose a missed wakeup · B |
| 5 | Process control block | `execution.pcb` | Identify a process record · D | Resume at the right instruction · B | Budget control records · A | Prevent stale process references · B |
| 6 | Context switching | `execution.switch` | Identify switching work · C | Count handoff overhead · A | Compute useful CPU share · C | Diagnose indirect switching cost · B |
| 7 | Process vs thread | `execution.sharing` | Separate private and shared state · D | Track a shared update · A | Contrast process copies with shared memory · C | Choose an isolation boundary · C |
| 8 | User and kernel threads | `execution.runtime` | Identify a runtime decision · C | Predict blocking in many-to-one · A | Bound useful parallelism · B | Repair a cooperative stall · C |
| 9 | Thread models | `execution.mapping` | Recognise a one-to-one mapping · D | Select a multiplexed model · D | Trace a bound user thread · C | Match scheduling visibility to requirements · D |
| 10 | Scheduling metrics | `scheduling.metrics` | Identify response time · D | Derive waiting time · A | Compare turnaround and response · B | Check utilization accounting · C |
| 11 | FCFS scheduling | `scheduling.fcfs` | Recognise the convoy effect · B | Include idle gaps · D | Resolve an arrival tie · A | Handle a returning task · B |
| 12 | SJF | `scheduling.sjf` | Select a ready burst · D | Compute mean SJF wait · C | Trace estimated bursts · B | Update a burst prediction · D |
| 13 | SRTF | `scheduling.srtf` | Compare remaining work · C | Trace preemptive completion · D | Resolve remaining-time ties · A | Price a preemption · D |
| 14 | Round robin | `scheduling.rr` | Rotate an unfinished task · D | Count dispatch slices · C | Order boundary arrivals · D | Bound first-service delay · D |
| 15 | Priority scheduling | `scheduling.priority` | Interpret numeric priority · A | Apply aging · D | Diagnose priority inversion · B | Propagate inherited priority · A |
| 16 | Multilevel queue | `scheduling.queues` | Recognise fixed multilevel queues · D | Allocate class shares · A | Trace feedback demotion · D | Prevent queue starvation · A |
| 17 | Race condition | `sync.race` | Identify a timing dependency · B | Trace a stale store · B | Enumerate update outcomes · D | Fix check then act · C |
| 18 | Critical section | `sync.critical` | Recognise mutual exclusion · D | Diagnose lack of progress · D | Distinguish bounded waiting · A | Protect a multi-field invariant · C |
| 19 | Mutex | `sync.mutex` | Identify ownership · D | Trace recursive locking · D | Find self-blocking · D | Choose a waiting mechanism · A |
| 20 | Semaphore | `sync.permit` | Interpret a permit count · C | Trace blocked requests · D | Order stages with signals · C | Detect a permit leak in reverse · B |
| 21 | Producer–consumer | `sync.buffer` | Guard an empty queue · B | Account for a reservation · A | Explain a lock-order stall · A | Protect item publication · C |
| 22 | Dining philosophers | `sync.dining` | Find a resource cycle · C | Count simultaneous diners · A | Explain an admission bound · D | Test a fairness repair · D |
| 23 | Necessary conditions | `deadlocks.conditions` | Identify hold and wait · C | Separate CPU and resource preemption · C | Test partial release · A | Evaluate a sharing proposal · A |
| 24 | Resource allocation graph | `deadlocks.graph` | Read an assignment edge · A | Convert to wait edges · B | Reduce a graph with multiple instances · C | Avoid false cycle alarms · B |
| 25 | Prevention | `deadlocks.prevent` | Distinguish prevention from avoidance · A | Check a legal lock sequence · B | Measure a prevention trade-off · D | Handle lock upgrades · A |
| 26 | Avoidance and Banker’s algorithm | `deadlocks.bank` | Compute remaining claim · C | Find a safe sequence · C | Test a tentative grant · C | Compare vector resources · D |
| 27 | Detection and recovery | `deadlocks.detect` | Classify reactive handling · B | Minimize recovery cost · C | Separate requests from maxima · C | Prevent repeated victimization · A |
| 28 | Paging | `memory.paging` | Identify internal fragmentation · A | Split a byte address · C | Translate through a page table · A | Size a flat page table · B |
| 29 | Segmentation | `memory.segments` | Identify a logical region · A | Apply a segment bound · C | Measure external fragmentation · D | Preserve logical addresses on relocation · A |
| 30 | Virtual memory | `memory.virtual` | Explain private address spaces · A | Distinguish a TLB miss · B | Evaluate translation cost · B | Prevent stale translations · C |
| 31 | Demand paging | `memory.demand` | Recognise a demand fault · B | Distinguish protection failure · B | Trace dirty eviction traffic · D | Bound acceptable fault probability · D |
| 32 | FIFO replacement | `memory.fifo` | Identify FIFO’s victim · A | Count cold FIFO faults · C | Track the final FIFO queue · A | Test a frame-count anomaly · A |
| 33 | LRU replacement | `memory.lru` | Select by recency · C | Count LRU hits · B | Use reuse distance · C | Evaluate a cyclic workload · D |
| 34 | Optimal replacement | `memory.optimal` | Choose by future use · B | Order finite next uses · B | Trace minimum faults · D | Interpret benchmark gaps · A |
| 35 | Thrashing | `memory.pressure` | Recognise thrashing · A | Estimate aggregate frame demand · A | Count shared pages once · A | Choose an admission response · A |
| 36 | Disk FCFS and SSTF | `files.seek` | Select a nearest cylinder · B | Track FCFS disk travel · C | Recompute SSTF after service · B | Diagnose a starvation risk · B |
| 37 | SCAN and C-SCAN | `files.scan` | Compare sweep directions · D | Include the SCAN endpoint · B | Charge circular return · B | Audit a policy label · B |
| 38 | Contiguous allocation | `files.contiguous` | Map a contiguous block · B | Check in-place growth · A | Calculate allocation slack · D | Select a growth strategy · D |
| 39 | Linked and indexed allocation | `files.indexed` | Identify linked allocation · C | Compute single-index capacity · D | Compare cold random reads · C | Budget indirect metadata · C |
| 40 | Directory structures | `files.directory` | Resolve duplicate names · C | Normalize a relative path · A | Trace POSIX hard links · B | Bound recursive traversal · D |

## Review ledger

Use the skill prefix followed by a dot and the listed suffix. These 18 questions are reserved for due Review. Only a new independent answer after at least 24 hours can recover the skill. An opened transfer is spent even when abandoned. Exhaustion leaves the review pending. Public alternatives remain available.

| Adaptive skill and source | Public | Transfer 1 | Transfer 2 | Transfer 3 |
| --- | ---: | --- | --- | --- |
| [execution](../public/os/execution-v1.txt) | 36 | `return-r` Distinguish image replacement from creation · B | `event-r` Trace a timer preemption · C | `inherit-r` Trace a shared file position · C |
| [scheduling](../public/os/scheduling-v1.txt) | 28 | `throughput-r` Measure completed work · D | `dispatch-r` Charge initial dispatch latency · D | `deadline-r` Select the earliest deadline · A |
| [sync](../public/os/sync-v1.txt) | 24 | `barrier-r` Trace a barrier · C | `condition-r` Recheck after waking · D | `readers-r` Distinguish reader compatibility · A |
| [deadlocks](../public/os/deadlocks-v1.txt) | 20 | `claim-r` Distinguish unsafe from current deadlock · A | `victims-r` Break disjoint cycles · D | `budget-r` Guarantee progress from a resource count · A |
| [memory](../public/os/memory-v1.txt) | 32 | `boundary-r` Round a process allocation · B | `copy-r` Trace copy on write · B | `local-r` Identify replacement scope · A |
| [files](../public/os/files-v1.txt) | 20 | `batch-r` Count zero-distance requests · B | `payload-r` Account for embedded pointers · C | `symbolic-r` Resolve a dangling link · C |

Chapters follow the [original cards](../lib/content/books.ts). System basics (1–3) and Processes and threads (4–9) share execution evidence because both test how work crosses the kernel boundary and gets scheduled. They remain separately selectable. The other five chapters each map to one new skill. Preserve the independent legacy Deadlock conditions skill and its original questions. Each [note supplement](../lib/content/osNotes.ts) adds an example and a trap to the original definition and recall question.

## Verification by model

These are original practice scenarios. Difficulty describes intended reasoning depth and has no student calibration. Reference material establishes the model. The [calculation suite](../tests/os-traces.test.mts) independently evaluates examples and flags any answer containing digits without a keyed fixture. See also Arpaci-Dusseau and Arpaci-Dusseau, [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) and John Bell's linked UIC course notes. The course models are teaching abstractions. Platform guarantees apply only to the named system.

- **Execution, 1–9 and transfers.** Track the running identity separately from privilege changes, distinguish ready time from event waits and bound parallelism by runnable kernel units and cores. [Structures](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/2_Structures.html), [Processes](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/3_Processes.html), [Threads](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/4_Threads.html). For POSIX use [write](https://man7.org/linux/man-pages/man3/write.3p.html), [read](https://man7.org/linux/man-pages/man3/read.3p.html), [fork](https://man7.org/linux/man-pages/man3/fork.3p.html), [exec](https://man7.org/linux/man-pages/man3/exec.3p.html), [dup](https://man7.org/linux/man-pages/man3/dup.3p.html). For Linux see [early userspace](https://docs.kernel.org/filesystems/ramfs-rootfs-initramfs.html) and [process handles](https://man7.org/linux/man-pages/man2/pidfd_open.2.html).
- **CPU, 10–16 and transfers.** Trace dispatch per tick, including idle time, tie order, quantum expiry and the specified switching overhead. Response starts at first service, turnaround ends at completion and waiting counts only time ready. Check completed jobs per elapsed interval separately. [Scheduling](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/6_CPU_Scheduling.html).
- **Synchronisation, 17–22 and transfers.** Enumerate legal read/write interleavings under the stated atomic-step model. Track available permits, in-flight reservations and ownership. A wakeup requires a new predicate check. [Synchronization](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/5_Synchronization.html) and [pthread_cond_wait](https://man7.org/linux/man-pages/man3/pthread_cond_wait.3p.html).
- **Deadlocks, 23–27 and transfers.** Count instances before inferring deadlock from a cycle. For avoidance, subtract allocation from the stated maximum, try feasible completions and return each finished task's allocation. An unsafe maximum-claim state may still permit immediate progress. [Deadlocks](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/7_Deadlocks.html).
- **Memory, 28–35 and transfers.** Split offset and page number, check the exclusive segment bound, then follow each reference from the stated initial frames. FIFO hits preserve insertion order. LRU hits refresh recency. Compare optimal fault counts against exhaustive victim choices on short strings. [Main memory](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/8_MainMemory.html) and [Virtual memory](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/9_VirtualMemory.html).
- **Files, 36–40 and transfers.** For mechanical disks sum absolute cylinder changes. Include endpoints and circular return when required. For allocation, subtract pointer overhead and round up blocks before computing slack. Resolve names separately from file lifetime. [Storage](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/10_MassStorage.html), [File interface](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/11_FileSystemInterface.html), [Implementation](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/12_FileSystemImplementation.html), [link](https://man7.org/linux/man-pages/man3/link.3p.html), [unlink](https://man7.org/linux/man-pages/man3/unlink.3p.html) and [symbolic links](https://man7.org/linux/man-pages/man7/symlink.7.html).

## Corrections

Run `npm.cmd run check`. For focused verification run `node --import ./scripts/validate.mjs --test tests/phase12.test.mts tests/os-traces.test.mts`. No learner code runs. Record any ambiguity with ID, assumptions and a minimal counterexample. Preserve the issued revision, file and option order for existing drafts and reports. Test a new revision separately. Independent OS educator sign-off and student observation remain open before release.
