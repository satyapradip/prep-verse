import type { Pattern } from "./traces.ts";

// Keep the learning prompt separate from all catalogue questions.
export type Scenario = {
  id: Pattern;
  prompt: string;
  clue: string;
  distractor: string;
  method: string;
  other: string;
  reason: string;
  trap: string;
  example: string;
};
function scenario(
  id: Pattern,
  prompt: string,
  clue: string,
  distractor: string,
  method: string,
  other: string,
  reason: string,
  trap: string,
  example: string,
): Scenario {
  return { id, prompt, clue, distractor, method, other, reason, trap, example };
}
export const scenarios = [
  scenario(
    "dsa",
    "A simulator fails at every load from some threshold onward. Find the first failing integer load from 1 to 1024 in at most 11 probes. Return 1025 if none fails.",
    "Failures form a suffix",
    "The load labels are integers",
    "Halve the candidate interval",
    "Test every tenth load",
    "The result rules out one side",
    "A failure identifies the exact threshold",
    "At load 512 a failure leaves 1–512 possible. Halve again. Testing 10,20,… cannot distinguish thresholds 13 and 14.",
  ),
  scenario(
    "queue",
    "A printer accepts new jobs at any time. Serve the earliest waiting job in constant time without moving the others.",
    "Arrival order decides service",
    "Job sizes vary",
    "Append at one end and serve the other",
    "Serve the most recent arrival",
    "Old jobs must keep their place",
    "Short new jobs always go first",
    "Admit A then B. A must leave before B. Removing from the arrival end would print B first. Use front and back links.",
  ),
  scenario(
    "prefix",
    "An immutable ledger gets a million arbitrary date-range total queries. Spend linear setup time for constant work per query.",
    "Repeated queries on fixed data",
    "Queries must arrive in order",
    "Store totals at each day boundary",
    "Keep only the overall total",
    "Subtracting boundaries cancels earlier days",
    "The grand total determines every subtotal",
    "For [3,7,1], boundaries are [0,3,10,11]. The last two total 11 − 3 = 8. [4,6,1] has the same total but gives 7.",
  ),
  scenario(
    "mono",
    "For every tower, find the first strictly taller tower to its right in linear time. Heights need not be sorted.",
    "One arrival may resolve many earlier positions",
    "Only the tallest tower matters",
    "Retain decreasing or tied unresolved heights",
    "Store only the largest height to the right",
    "A smaller pending top gets its first taller witness",
    "The farthest taller tower always wins",
    "In [4,6,9], 6 resolves 4 immediately. A suffix maximum would report 9. Pop smaller heights before adding each new index.",
  ),
  scenario(
    "frequency",
    "Two unordered shipments should contain the same product IDs with the same quantities. Compare in expected linear time with arbitrary IDs.",
    "Repeated IDs affect equality",
    "Shipment order must match",
    "Increment counts then subtract the second list",
    "Compare sets of IDs",
    "Zero balances establish equal quantities",
    "Equal lengths guarantee equal quantities",
    "[A,A,B] and [A,B,B] have the same set. Subtraction leaves A at +1 and B at −1, exposing the mismatch.",
  ),
  scenario(
    "pointers",
    "In a sorted array of signed integers, count pairs of distinct positions whose sum is below a limit. Use linear time and constant extra space.",
    "A valid largest partner makes every smaller partner valid",
    "All values must be positive",
    "Sweep opposite ends and count blocks",
    "Count only neighbouring pairs",
    "One comparison can settle a whole row of pairs",
    "Only immediate neighbours can qualify",
    "In [1,2,3,8] below 6, drop 8 first. Then 1 pairs with both 2 and 3. Neighbours miss (1,3). Finally count (2,3) to get three pairs.",
  ),
  scenario(
    "stack",
    "Emulate single-threaded nested calls. On each return restore the suspended caller in constant time.",
    "Calls finish inside out",
    "Calls have distinct names",
    "Save and remove at the newest end",
    "Resume the oldest suspended caller",
    "The latest unfinished caller resumes first",
    "One saved address handles arbitrary depth",
    "A calls B and B calls C. C returns to B before A. Restoring A first would skip B’s remaining instructions.",
  ),
  scenario(
    "window",
    "A sensor provides an endless stream. After each full group of 60 readings output the mean of the latest 60. Spend constant work per arrival.",
    "Fixed width with one departure per arrival",
    "Only the very first group matters",
    "Keep the outgoing readings and a rolling sum",
    "Keep a lifetime mean",
    "Replace the departing contribution",
    "Once included, a value never leaves",
    "With width two on [2,4,8], the second total is 6 − 2 + 8 = 12. The correct mean is 6. The lifetime mean is 14/3.",
  ),
  scenario(
    "dsa",
    "A sorted log contains duplicate timestamps. Return the number of entries at or before time t in logarithmic time with random access.",
    "All qualifying indices form a prefix",
    "Timestamps are unique",
    "Locate the first timestamp greater than t by halving",
    "Return one plus any matching index",
    "The first excluded index equals the count",
    "Any equal entry ends the prefix",
    "At t = 3 in [1,3,3,6], a match at index 1 gives only 2. Move right on equality to find boundary 3.",
  ),
  scenario(
    "frequency",
    "A stream contains arbitrary user IDs. Report how many have appeared exactly once after each arrival. Aim for expected constant work per event.",
    "The second appearance changes eligibility",
    "Only adjacent repeats matter",
    "Count each ID and update a singleton total",
    "Compare only with the previous arrival",
    "Only transitions from zero or one change the total",
    "A third occurrence restores eligibility",
    "A,B,A gives singleton totals 1,2,1. Adjacent comparisons miss the returning A. A third A would still leave one singleton.",
  ),
  scenario(
    "window",
    "Find the longest contiguous stretch of positive expenses within a budget in linear time.",
    "Positive amounts make excess persist on extension",
    "All expenses are equal",
    "Advance the end and shrink from the start when over budget",
    "Sort expenses before choosing",
    "A discarded start cannot become affordable later",
    "Reordering preserves contiguity",
    "For [2,8,2] and budget 4, sorting invents a pair of twos. Shrinking past 8 preserves the true best length of one.",
  ),
  scenario(
    "stack",
    "Read an expression left to right. For every closing bracket check the matching opener, supporting mixed bracket types.",
    "Types must match in nested order",
    "Only the final number of symbols matters",
    "Keep unmatched openers and inspect the latest",
    "Count opens and closes by type",
    "Crossed pairs can have equal counts",
    "Equal counts prove correct nesting",
    "In ([)] counts balance. The third symbol expects ( while [ is newest. Reject there.",
  ),
  scenario(
    "prefix",
    "A string of A and B labels is fixed. Answer in constant time whether an arbitrary substring contains equal counts after linear preprocessing.",
    "Equal counts correspond to zero net change",
    "Only the full string matters",
    "Store cumulative balance at each boundary",
    "Store just the final balance",
    "A zero range difference means equal endpoint balances",
    "The endpoints must both be zero",
    "AAB gives balances [0,1,2,1]. The last AB has equal boundaries of 1. The first AA does not. One final total cannot distinguish them.",
  ),
  scenario(
    "queue",
    "Explore an unweighted maze from one entrance. Visit each reachable cell once in order of minimum step count.",
    "Each move costs one step",
    "Every corridor is straight",
    "Serve discovered cells in arrival order",
    "Follow the newest discovery first",
    "All cells in a layer precede deeper ones",
    "A deeper route is always a shortcut",
    "If S discovers A then B and B leads to C, pulling newest can visit C before A. Mark at discovery and process A and B before depth two.",
  ),
  scenario(
    "mono",
    "For each transaction locate the nearest earlier strictly cheaper price in linear total time.",
    "A newer cheaper price makes older dearer candidates obsolete",
    "Only the global minimum matters",
    "Discard tops at least as expensive before reading the surviving top",
    "Remember only the lowest price so far",
    "A later no-dearer candidate dominates the earlier one",
    "Equal prices are strictly cheaper",
    "In [2,5,5,7], the last 7 needs the second 5. A running minimum gives 2. Remove the older equal 5 on arrival to preserve strictness.",
  ),
  scenario(
    "pointers",
    "Compare a string with its reverse, ignoring spaces, in linear time and constant extra space. Letters are case-sensitive.",
    "Matching characters face each other across the ends",
    "Letter counts alone decide the result",
    "Walk inward skipping spaces on either side",
    "Check only character count parity",
    "A mismatched mirrored pair refutes symmetry",
    "A possible rearrangement proves present symmetry",
    "aabb has even counts but outer a and b disagree. Walk inward and reject that mismatch. In a b a the two outer letters match.",
  ),
];
export const prompts = [
  "Which fact drives the decision?",
  "Which of these methods fits?",
  "Why does it work?",
];
export function choices(s: Scenario) {
  return [
    [s.clue, s.distractor],
    [s.method, s.other],
    [s.reason, s.trap],
  ];
}
export function shuffled(size: number) {
  const order = Array.from({ length: size }, (_, i) => i);
  for (let i = size - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
