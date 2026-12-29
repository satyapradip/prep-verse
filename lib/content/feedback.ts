import type { legacy } from "./legacy.ts";
type LegacyId = (typeof legacy)[number]["id"];
// In choice order, skipping the correct option. The original scoring data stays intact.
export const feedback: Record<LegacyId, [string, string, string]> = {
  "sql.club": [
    "Zero is the count of matching members. The query counts all joined rows.",
    "COUNT returns a number even when member columns are NULL.",
    "The left join preserves the club without a match.",
  ],
  "sql.deliveries": [
    "The star counts the surviving shop row.",
    "The constant 1 is non-null on every row.",
    "Zero is a non-null value, so it is counted too.",
  ],
  "aptitude.price": [
    "Equal rates apply to different amounts.",
    "The larger base makes the second change a bigger loss than the initial gain.",
    "On 120 the loss is 24, not 22.",
  ],
  "aptitude.discount": [
    "A 25% rise on 75 adds only 18.75.",
    "A fifth of 75 restores only 15.",
    "Three tenths of 75 adds 22.5, leaving a shortfall.",
  ],
  "dsa.discard": [
    "This removes the larger values where the target may lie.",
    "Keeping mid can stall when two candidates remain.",
    "This keeps only smaller values.",
  ],
  "dsa.stall": [
    "The lower index never advances to 1.",
    "Index 0 is tested again.",
    "Both bounds stay within the array.",
  ],
  "js.binding": [
    "The closure does not freeze the initial number.",
    "The function explicitly returns the captured value.",
    "The variable is still in scope when read.",
  ],
  "js.loop": [
    "Separate values would require distinct per-iteration bindings.",
    "No callback runs while the counter advances.",
    "The shared counter no longer holds its initial value.",
  ],
  "os.order": [
    "A lock can still allow only one owner.",
    "Ordering does not allow forced release.",
    "A thread can still keep a lower lock while waiting for a higher one.",
  ],
  "os.release": [
    "A lock may still be exclusive.",
    "This rule makes no guarantee about waiting time.",
    "Several processes can still execute concurrently.",
  ],
  "sql.attendance": [
    "This drops the unmatched room from the row count.",
    "The unmatched booking ID is NULL.",
    "Both real bookings count, plus one extra joined row.",
  ],
  "sql.repairs": [
    "Filtering rows after the join can eliminate the machine entirely.",
    "Requiring a positive count cannot produce the required zero group.",
    "Sorting changes the order, not the matches.",
  ],
  "aptitude.audience": [
    "That is the membership after the first loss.",
    "Multiplying 192 by 1.08 does not reach 216.",
    "Undo the growth and loss by dividing by each factor.",
  ],
  "aptitude.bandwidth": [
    "The second reduction is based on the remaining time.",
    "The two remaining times differ by one second per hundred.",
    "A takes 56 seconds per hundred, so it finishes later.",
  ],
  "dsa.threshold": [
    "The current midpoint already qualifies and may be first.",
    "Subtracting one excludes the preceding index from this half-open search too.",
    "Keeping the midpoint as the lower bound skips earlier possibilities.",
  ],
  "dsa.cutoff": [
    "Rounding down can repeat the lower endpoint.",
    "Testing low again cannot advance low on success.",
    "Subtracting one biases the midpoint toward low.",
  ],
  "js.factory": [
    "The calls to make do not share one counter.",
    "Prefix increment returns the incremented value.",
    "The second call to a retains its earlier count.",
  ],
  "js.snapshot": [
    "The saved number is independent of the object.",
    "The property is read again after mutation.",
    "A const object binding still allows changing properties.",
  ],
  "os.printer": [
    "Reclaiming a printer does not prescribe a lock order.",
    "The printer can still serve one job at a time.",
    "The policy does not forbid a job from holding other resources.",
  ],
  "os.cycle": [
    "A free lock creates no blocking dependency.",
    "Releasing C breaks the chain.",
    "Finishing makes C available to Q.",
  ],
};
