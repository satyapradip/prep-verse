import type { Pattern } from "./traces.ts";

type Interview = {
  title: string;
  prompt: string;
  hints: [string, string];
  solution: string;
  example: string;
  limits: string;
  cost: string;
};
export const interviews: Record<Pattern, Interview> = {
  stack: {
    title: "Restore a draft",
    prompt:
      "A word processor appends words or undoes the last surviving append. Ignore extra undo operations. Trace UNDO, sun, sea, UNDO, sky. Return the remaining words in order.",
    hints: [
      "Which surviving edit is undone first?",
      "Keep the newest word at the top. Test for emptiness first.",
    ],
    solution:
      "Confirm that undo never undoes an undo. Push each word and pop one on a valid undo. The stack from bottom to top is exactly the current document.",
    example:
      "Ignore the first undo. Keep sun and sea, pop sea and append sky. Return sun sky.",
    limits: "No edits give an empty document. Consecutive undos stop at empty.",
    cost: "O(n) word operations and O(n) storage for n constant-size edits.",
  },
  queue: {
    title: "Rotate the support desk",
    prompt:
      "A, B and C need 2, 1 and 2 service turns. Serve the front once and rejoin unfinished callers at the back. Give the completion order.",
    hints: [
      "Track remaining turns with each name.",
      "Append only if work remains after the turn.",
    ],
    solution:
      "Confirm all callers arrive together in the given order with positive needs. Remove the oldest waiting caller. Decrement once. Record the name at zero or append the updated pair.",
    example:
      "A waits again. B finishes. C waits again. A finishes then C. Return B, A, C.",
    limits:
      "An empty line produces no names. One caller keeps returning until done.",
    cost: "O(total turns) time with a deque and O(callers) space.",
  },
  mono: {
    title: "Find the next discount",
    prompt:
      "For each price find the distance to the first strictly lower price to its right. Use 0 if none. Try [8, 8, 9, 6, 7].",
    hints: [
      "Which earlier prices can the current one resolve?",
      "Keep unresolved indices with non-decreasing prices. Pop strictly higher prices.",
    ],
    solution:
      "Confirm equal prices do not qualify. Set all distances to zero. While the top price exceeds the arrival, pop its index and store the index difference. Push the new index. A popped position had no earlier qualifying discount.",
    example:
      "Both 8s wait. At index 3, the 6 resolves indices 2, 1 and 0. Return [3, 2, 1, 0, 0].",
    limits: "Empty gives []. A constant series gives only zeros.",
    cost: "Each index enters once and leaves at most once. O(n) time and O(n) space.",
  },
  dsa: {
    title: "Find the first open seat",
    prompt:
      "A row is sorted by availability, with occupied seats (0) before open seats (1). Return the first open index or the row length. Try [0, 0, 1, 1, 1].",
    hints: [
      "What do you know about seats after an open seat?",
      "Keep a half-open interval. If mid is open, let high become mid.",
    ],
    solution:
      "Confirm zero-based indexing and sorted input. Start low at 0 and high at n. A 0 rules out everything through mid. A 1 rules out later candidates but may itself be the first. Stop when the bounds meet.",
    example:
      "[0,5) → mid 2 is open → [0,2) → mid 1 is occupied → [2,2). Return 2.",
    limits:
      "An empty row returns 0. An occupied row returns n. An all-open row returns 0.",
    cost: "Halving costs O(log n) time. An iterative search uses O(1) extra space.",
  },
  pointers: {
    title: "Pack the heaviest parcel",
    prompt:
      "Sorted positive weights are [1, 3, 4, 7, 9]. Choose two distinct positions with the largest combined weight at most 11. Return the weight or no pair.",
    hints: [
      "Compare the lightest remaining item with the heaviest.",
      "On a fit, save the best sum before advancing left.",
    ],
    solution:
      "Confirm sorted input and that equal weights at different positions are allowed. If the ends exceed the cap, no partner works with the right end. Otherwise this is the best remaining partner for the left end. Record the sum and advance left.",
    example:
      "1 + 9 fits at 10. Drop 9 after 3 + 9 exceeds 11. Then 3 + 7 gives 10 and 4 + 7 reaches 11.",
    limits:
      "A singleton has no pair. Two fives fit. Two sevens exceed the cap.",
    cost: "Each pointer moves at most n times. O(n) time and O(1) extra space.",
  },
  frequency: {
    title: "Find matching requests",
    prompt:
      "A stream contains request IDs [8, 2, 8, 8, 2]. Return the number of pairs of positions i < j carrying the same ID.",
    hints: [
      "How many new pairs end at the third 8?",
      "Add the old count to the answer before incrementing it.",
    ],
    solution:
      "Confirm that a position may occur in several pairs. Maintain counts for the processed prefix. Every earlier equal ID forms exactly one new pair with the arrival. Count each pair at its later index.",
    example: "The increments are 0, 0, 1, 2 and 1. Return 4.",
    limits:
      "Empty or all distinct gives zero. With n identical requests, use a type that holds n(n−1)/2.",
    cost: "Expected O(n) time with hashing and O(d) space for d distinct IDs.",
  },
  window: {
    title: "Pick the quietest shift",
    prompt:
      "Given hourly calls [4, 2, 1, 3, 2, 1], return the earliest zero-based start of a minimum-total run of three consecutive hours. Return no shift if too short.",
    hints: [
      "Compare totals instead of computing averages.",
      "Replace the oldest reading on each shift. Update the winner only on a strict decrease.",
    ],
    solution:
      "Confirm the width and tie rule. Sum the first three entries and save start 0. Each move removes the value three positions behind the arrival. Compare each complete sum to the best.",
    example:
      "Totals 7, 6, 6 and 6 give start 1. The later ties do not replace it.",
    limits:
      "Two hours cannot fill a shift. Three hours give start 0. All equal values keep the first valid start.",
    cost: "Each shift takes constant work. O(n) time and O(1) extra space for an indexed array.",
  },
  prefix: {
    title: "Audit daily balances",
    prompt:
      "Daily changes are [5, −3, 8, −2, 4]. Answer many inclusive zero-based range totals with no edits. Try [1, 3] and [0, 2].",
    hints: [
      "What does a total at a day boundary include?",
      "Store a zero before day 0. Stop one boundary after the last requested day.",
    ],
    solution:
      "Confirm valid inclusive endpoints and immutable data. Build P[i + 1] = P[i] + change[i]. Subtract P[left] from P[right + 1] so all earlier changes cancel.",
    example: "P = [0, 5, 2, 10, 8, 12]. Return 8 − 5 = 3 and 10 − 0 = 10.",
    limits:
      "A single day gives its own change. Reject reversed or out-of-range dates. An empty array has no valid inclusive query.",
    cost: "O(n) preprocessing and space, then O(1) per query. Total O(n + q) for q queries.",
  },
};

export const rubric = [
  "I clarified the inputs, output and constraints.",
  "I chose an approach and explained why each update is safe.",
  "I traced the example and stated the result.",
  "I tested a boundary case and predicted its result.",
  "I justified the time and extra space costs.",
];
export const duration = 5 * 60 * 1000;
// Cap by elapsed monotonic time so rolling the wall clock back cannot add time.
export function secondsLeft(
  start: { wall: number; mono: number },
  wall: number,
  mono: number,
  limit = duration,
) {
  return Math.max(
    0,
    Math.ceil(
      (limit - Math.max(0, wall - start.wall, mono - start.mono)) / 1000,
    ),
  );
}
