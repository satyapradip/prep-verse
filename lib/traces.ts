// Only bounded integer arrays from the authored examples enter the UI.
export const path = [
  "dsa",
  "pointers",
  "frequency",
  "window",
  "prefix",
  "stack",
  "queue",
  "mono",
] as const;
export type Pattern = (typeof path)[number];
export type Frame = {
  active: number[];
  state: string;
  ask: string;
  answer: string;
  alternative: string;
  why: string;
};
export const lessons = {
  stack: {
    name: "Stacks",
    sample: [2, 4, 5, 5, 4, 7],
    edge: [3, 3],
    task: "Cancel adjacent equal pairs as they form. How many entries survive?",
    rule: "The stack is the fully reduced prefix, with the newest survivor on the right.",
    cost: "O(n) time · O(n) extra space",
  },
  queue: {
    name: "Queues",
    sample: [4, 7, 1, 8, 3, 6],
    edge: [9],
    task: "Keep the latest three arrivals. Return the oldest retained value or empty.",
    rule: "The front is on the left. Retained entries stay in arrival order.",
    cost: "O(n) time · O(1) space for three entries",
  },
  mono: {
    name: "Monotonic stacks",
    sample: [6, 3, 3, 5, 2, 8],
    edge: [5, 5],
    task: "How many positions have a strictly larger value later? Resolve each at the first such value.",
    rule: "Pending indices have non-increasing values from bottom to top. Equal values remain pending.",
    cost: "O(n) time · O(n) extra space",
  },
  dsa: {
    name: "Binary search",
    sample: [1, 3, 5, 5, 7, 9],
    edge: [3],
    task: "Find the first index with value ≥ 5 in sorted input. Return the length if none qualifies.",
    rule: "Every index before low holds less than 5. Every index from high onwards holds at least 5.",
    cost: "O(log n) time · O(1) extra space",
  },
  pointers: {
    name: "Two pointers",
    sample: [1, 3, 4, 6, 8, 12],
    edge: [5],
    task: "Can two distinct indices in this sorted array add to 10?",
    rule: "Unless a pair has been found, any possible pair lies between left and right, inclusive.",
    cost: "O(n) time · O(1) extra space",
  },
  frequency: {
    name: "Frequency maps",
    sample: [3, 1, 3, 2, 1, 3],
    edge: [4, 4],
    task: "Build a histogram and return the number of distinct values.",
    rule: "Before index i, each count equals the occurrences of that value in the first i entries.",
    cost: "Expected O(n) time · O(d) space for d distinct keys",
  },
  window: {
    name: "Sliding windows",
    sample: [4, -2, 5, 3, 1, 6],
    edge: [-8, -3],
    task: "Return the largest sum of two adjacent values. Report no window for fewer than two entries.",
    rule: "After each complete window, best is the largest sum seen so far, including negative sums.",
    cost: "O(n) time · O(1) extra space",
  },
  prefix: {
    name: "Prefix sums",
    sample: [6, 2, -3, 5, 4, 1],
    edge: [-3],
    task: "Build prefix totals, then query indices 1 through 3 inclusive. Clip both boundaries to the array length.",
    rule: "P[i] holds exactly the sum of the first i values. Subtract two boundaries to isolate a range.",
    cost: "O(n) build · O(1) per query · O(n) extra space",
  },
} satisfies Record<
  Pattern,
  {
    name: string;
    sample: number[];
    edge: number[];
    task: string;
    rule: string;
    cost: string;
  }
>;

export function trace(id: Pattern, a: readonly number[]) {
  if (!Array.isArray(a)) throw Error("Invalid trace input");
  const n = a.length;
  if (
    !path.includes(id) ||
    n > 8 ||
    Array.from(a).some(
      (x, i) =>
        !Number.isInteger(x) ||
        Math.abs(x) > 99 ||
        ((id === "dsa" || id === "pointers") && i > 0 && x < a[i - 1]),
    )
  )
    throw Error("Invalid trace input");
  const steps: Frame[] = [];
  function step(
    active: number[],
    state: string,
    ask: string,
    answer: string,
    alternative: string,
    why: string,
  ) {
    steps.push({ active, state, ask, answer, alternative, why });
  }
  function finish(value: number | boolean | null, summary: string) {
    return { steps, value, summary };
  }
  switch (id) {
    case "stack": {
      const kept: number[] = [];
      a.forEach((x, i) => {
        const cancel = kept.at(-1) === x;
        step(
          [i],
          `i = ${i}   bottom → top [${kept.join(", ")}]`,
          "What happens to " + x + "?",
          cancel ? "Pop" : "Push",
          cancel ? "Push" : "Pop",
          cancel
            ? "The top matches. Discard the pair."
            : "No matching top. Keep the arrival.",
        );
        if (cancel) kept.pop();
        else kept.push(x);
      });
      return finish(
        kept.length,
        `Survivors [${kept.join(", ")}] · count ${kept.length}.`,
      );
    }
    case "queue": {
      const line: number[] = [];
      a.forEach((x, i) => {
        const full = line.length === 3;
        const front = full ? line[1] : (line[0] ?? x);
        const other = full ? line[0] : x;
        step(
          [i],
          `i = ${i}   front → back [${line.join(", ")}]`,
          "Front after admitting " + x + "?",
          String(front),
          other === front ? "Empty" : String(other),
          full
            ? "Evict " +
                line[0] +
                " before appending. The second entry becomes first."
            : "Append without eviction. The earliest arrival remains first.",
        );
        if (full) line.shift();
        line.push(x);
      });
      return finish(
        line[0] ?? null,
        line.length
          ? `Retained [${line.join(", ")}]. Return ${line[0]}.`
          : "No arrivals. Return empty.",
      );
    }
    case "mono": {
      const pending: number[] = [];
      let matched = 0;
      a.forEach((x, i) => {
        const before = pending.map((j) => j + "→" + a[j]).join(", ");
        const resolved: number[] = [];
        while (pending.length && a[pending[pending.length - 1]] < x)
          resolved.push(pending.pop()!);
        step(
          [i],
          `i = ${i}   resolved = ${matched}   pending (index→value) [${before}]`,
          "How many positions does " + x + " resolve?",
          String(resolved.length),
          String(resolved.length ? resolved.length - 1 : 1),
          resolved.length
            ? "Pop indices " +
                resolved.join(", ") +
                ". Each first meets a larger value here. Push " +
                i +
                "."
            : "No smaller top. Push index " + i + ".",
        );
        matched += resolved.length;
        pending.push(i);
      });
      return finish(
        matched,
        `${matched} resolved. ${pending.length} have no larger value later.`,
      );
    }
    case "dsa": {
      let lo = 0,
        hi = n;
      while (lo < hi) {
        const m = Math.floor((lo + hi) / 2),
          left = a[m] >= 5;
        const lower = "low → " + (m + 1),
          upper = "high → " + m;
        step(
          [m],
          `low = ${lo}   high = ${hi}   mid = ${m}`,
          "Which bound moves?",
          left ? upper : lower,
          left ? lower : upper,
          left
            ? `${a[m]} ≥ 5. Keep index ${m} as a possible first match and search earlier.`
            : `${a[m]} < 5. Sorted order rules out all indices up to ${m}.`,
        );
        if (left) hi = m;
        else lo = m + 1;
      }
      return finish(
        lo,
        `low = high = ${lo}. ` +
          (lo === n
            ? "No qualifying value. Return the length."
            : "First qualifying index " + lo + "."),
      );
    }
    case "pointers": {
      let l = 0,
        r = n - 1;
      while (l < r) {
        const sum = a[l] + a[r];
        const move =
          sum < 10
            ? "Advance left"
            : sum > 10
              ? "Retreat right"
              : "Return true";
        step(
          [l, r],
          `left = ${l}   right = ${r}   sum = ${sum}`,
          "Which move is safe?",
          move,
          sum < 10
            ? "Retreat right"
            : sum > 10
              ? "Advance left"
              : "Retreat right",
          sum === 10
            ? "The indices differ and their values total 10."
            : sum < 10
              ? "Even the largest partner is too small for this left value."
              : "Even the smallest partner is too large for this right value.",
        );
        if (sum === 10)
          return finish(
            true,
            `Pair found at indices ${l} and ${r}. Return true.`,
          );
        if (sum < 10) l++;
        else r--;
      }
      return finish(false, "Fewer than two candidates remain. Return false.");
    }
    case "frequency": {
      const counts = new Map<number, number>();
      const table = () =>
        Array.from(counts, ([k, v]) => k + "×" + v).join("  ") || "empty";
      a.forEach((x, i) => {
        const old = counts.get(x) ?? 0;
        step(
          [i],
          `i = ${i}   counts: ${table()}`,
          `New count for ${x}?`,
          String(old + 1),
          String(old || 2),
          `Increment only the count for ${x}, from ${old} to ${old + 1}.`,
        );
        counts.set(x, old + 1);
      });
      return finish(
        counts.size,
        `Counts: ${table()}. Distinct values: ${counts.size}.`,
      );
    }
    case "window": {
      let sum = 0,
        best: number | null = null;
      for (let r = 1; r < n; r++) {
        const next: number = r === 1 ? a[0] + a[1] : sum - a[r - 2] + a[r];
        const wrong = r === 1 ? a[1] : sum + a[r];
        step(
          [r - 1, r],
          `[ ${r - 1}, ${r} ]   previous sum = ${best === null ? "—" : sum}   best = ${best ?? "—"}`,
          "Sum of the highlighted pair?",
          String(next),
          String(wrong === next ? next + 1 : wrong),
          (r === 1
            ? "Start with both entries."
            : `Drop (${a[r - 2]}) and add (${a[r]}).`) + ` The sum is ${next}.`,
        );
        sum = next;
        best = best === null ? sum : Math.max(best, sum);
      }
      return finish(
        best,
        best === null
          ? "No complete pair. Report no window."
          : "Largest pair sum: " + best + ".",
      );
    }
    case "prefix": {
      const p = [0];
      a.forEach((x, i) => {
        const next = p[i] + x;
        step(
          [i],
          `i = ${i}   P = [${p.join(", ")}]`,
          `What is P[${i + 1}]?`,
          String(next),
          String(next === x ? next + 1 : x),
          `P[${i}] + (${x}) = ${next}. Append the new total.`,
        );
        p.push(next);
      });
      const l = Math.min(1, n),
        r = Math.min(4, n),
        value = p[r] - p[l];
      step(
        a.map((_, i) => i).slice(l, r),
        `P = [${p.join(", ")}]`,
        `Sum for [${l}, ${r})?`,
        String(value),
        String(value === p[r] ? value + 1 : p[r]),
        `P[${r}] − P[${l}] = ${p[r]} − (${p[l]}) = ${value}.`,
      );
      return finish(value, `Range [${l}, ${r}) totals ${value}.`);
    }
  }
}
