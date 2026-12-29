// Each variant contains a prompt, optional code, choices, key index and explanation.
const bank = [
  {
    subject: "SQL", name: "Counting after a join",
    hint: "Sketch the row that survives when the right table has no match.",
    rule: "A LEFT JOIN keeps the left row. COUNT(*) counts rows. COUNT(right_id) counts matches when the right ID is a non-null key.",
    say: "Why could counting an optional email column give a different result?",
    answer: "A real member can have a missing email. COUNT(email) would skip that member.",
    variants: [
      ["Music Club has no members. What count does this query return for Music Club?",
       "SELECT c.id, COUNT(*)\nFROM clubs c LEFT JOIN members m\n  ON m.club_id = c.id\nGROUP BY c.id",
       ["0", "1", "NULL", "No row is returned"], 1,
       "Music Club survives the join as one row with NULL member fields. COUNT(*) counts that row, so the result is 1."],
      ["A shop has no deliveries. Which expression reports zero after a LEFT JOIN to deliveries d? Each delivery has a non-null ID.",
       "", ["COUNT(*)", "COUNT(1)", "COUNT(d.id)", "COUNT(0)"], 2,
       "The unmatched row has a NULL delivery ID. COUNT(d.id) skips it, while each of the other expressions counts the row."]
    ]
  },
  {
    subject: "Aptitude", name: "Successive percentages",
    hint: "Begin with ₹100. Calculate the new base before applying the second percentage.",
    rule: "Multiply the change factors. A 10% rise multiplies by 1.10 and a 10% drop by 0.90. The product is 0.99.",
    say: "Why don't equal percentage changes cancel?",
    answer: "The second percentage applies to a different base.",
    variants: [
      ["A price rises 20% and then falls 20%. How does it compare with the original price?",
       "", ["Unchanged", "4% higher", "4% lower", "2% lower"], 2,
       "₹100 rises to ₹120. The drop is ₹24, leaving ₹96. That is 4% below the original."],
      ["A store gives a 25% discount. By what percentage must the new price rise to restore the original?",
       "", ["33⅓%", "25%", "20%", "30%"], 0,
       "The discount takes ₹100 to ₹75. To recover ₹25, the rise must be 25 divided by 75, or one third."]
    ]
  },
  {
    subject: "DSA", name: "Binary search boundaries",
    hint: "Write the candidate indices before and after the update. The interval must shrink.",
    rule: "For an inclusive search interval, discard a tested midpoint with mid + 1 or mid − 1 when it cannot be the answer.",
    say: "How would you expose a binary search that can loop forever?",
    answer: "Try two elements, target the larger one and trace whether the lower boundary actually changes.",
    variants: [
      ["Binary search uses inclusive bounds. If a[mid] is below the target in an ascending array, which update safely discards the tested index?",
       "", ["high = mid", "low = mid", "high = mid − 1", "low = mid + 1"], 3,
       "Everything through mid is too small. Starting at mid + 1 discards those values and guarantees progress."],
      ["The target is 9. What happens if this loop keeps using low = mid when a[mid] is too small?",
       "a = [4, 9], low = 0, high = 1\nmid = floor((low + high) / 2)",
       ["It finds 9 next", "It repeats the same interval", "It skips index 0", "It goes out of bounds"], 1,
       "The midpoint is 0. Assigning low = 0 changes nothing, so the same interval repeats."]
    ]
  },
  {
    subject: "JavaScript", name: "Closures",
    hint: "Count the number of bindings captured by the functions. When are their values read?",
    rule: "A closure keeps access to a binding. A for loop with let gives each iteration a distinct binding. A var loop shares one.",
    say: "Why can two functions from the same factory keep independent counters?",
    answer: "Each call creates its own lexical environment and its own counter binding.",
    variants: [
      ["What does the last line return?", "let n = 2;\nconst read = () => n;\nn = 7;\nread();",
       ["2", "7", "undefined", "ReferenceError"], 1,
       "The function reads the current value of the captured binding when called. That value is 7."],
      ["What array does the last line produce?", "const f = [];\nfor (var i = 0; i < 3; i++) {\n  f.push(() => i);\n}\nf.map(fn => fn());",
       ["[0, 1, 2]", "[1, 2, 3]", "[3, 3, 3]", "[0, 0, 0]"], 2,
       "All three functions share the same var binding. When they run, the loop has finished and i equals 3."]
    ]
  },
  {
    subject: "OS", name: "Deadlock conditions",
    hint: "Draw an arrow from each process to the one holding the resource it needs.",
    rule: "A classic resource deadlock needs mutual exclusion, hold and wait, no preemption and circular wait. Preventing one breaks this model.",
    say: "Why does one consistent order for acquiring locks help?",
    answer: "Following the same strictly increasing order makes a cycle of lock dependencies impossible.",
    variants: [
      ["Every thread must acquire distinct locks in increasing ID order. Which deadlock condition does this prevent?",
       "", ["Mutual exclusion", "No preemption", "Hold and wait", "Circular wait"], 3,
       "Following a cycle would require getting back to a lower ID, which this rule prohibits."],
      ["A process must release its current locks before waiting for another. Which condition does this directly remove?",
       "", ["Hold and wait", "Mutual exclusion", "Bounded waiting", "Concurrency"], 0,
       "A waiting process no longer holds a lock while it waits for another resource."]
    ]
  }
];

// Share the same original exercises with the Next.js concept gallery.
if (typeof module !== "undefined") module.exports = bank;
