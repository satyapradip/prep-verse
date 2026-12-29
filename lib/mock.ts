import {
  items,
  question,
  isItem,
  skills,
  type ItemId,
  type Topic,
} from "./catalogue.ts";
import { subjects, type Subject } from "./content/skills.ts";
import { grade, dayMs, type State } from "./practice.ts";

export const presets = {
  placement: {
    name: "Placement mix",
    subjects: ["SQL", "Aptitude", "DSA", "OS", "Networks"],
    count: 5,
  },
  backend: {
    name: "Backend developer",
    subjects: ["Java", "DBMS", "SQL", "OOP", "Networks", "DSA"],
    count: 6,
  },
  custom: { name: "Custom mock", subjects: [], count: 5 },
} as const;
export type Preset = keyof typeof presets;
export type Setup = {
  preset: Preset;
  subjects: Subject[];
  count: number;
  minutes: number;
};
export function preset(id: Preset): Setup {
  const p = presets[id];
  return { preset: id, subjects: [...p.subjects], count: p.count, minutes: 0 };
}
export const maxQuestions = 24;
export const maxMinutes = 180;
type Slot = {
  id: ItemId;
  revision: number;
  repeat: boolean;
  visited: boolean;
  flagged: boolean;
  skipped: boolean;
  choice: number | null;
};
export type Mock = {
  id: string;
  preset: Preset;
  plan: Slot[];
  index: number;
  started: number;
  lastAt: number;
  deadline: number | null;
  submitted: boolean;
  resumed: boolean;
};
export type Action =
  | { type: "choose"; choice: number }
  | { type: "go"; index: number }
  | {
      type:
        | "flag"
        | "skip"
        | "clear"
        | "resume"
        | "leave"
        | "discard"
        | "submit"
        | "expire";
    };

const integer = (n: number, min: number, max: number) =>
  Number.isSafeInteger(n) && n >= min && n <= max;
function check(ok: unknown): asserts ok {
  if (!ok)
    throw Error(
      "Invalid mock or incompatible content. Use a compatible build to recover your progress.",
    );
}
function validSetup(s: Setup) {
  return (
    Object.hasOwn(presets, s.preset) &&
    Array.isArray(s.subjects) &&
    s.subjects.length > 0 &&
    s.subjects.length <= Object.keys(subjects).length &&
    new Set(s.subjects).size === s.subjects.length &&
    s.subjects.every((x) => Object.hasOwn(subjects, x)) &&
    integer(s.count, 1, maxQuestions) &&
    integer(s.minutes, 0, maxMinutes)
  );
}
// Rotate subjects, then skills within a subject. Unseen items always go first.
export function preview(state: State, setup: Setup) {
  const pool = items.filter(
    (q) =>
      q.role === "practice" && setup.subjects.includes(skills[q.topic].subject),
  );
  const seen = new Set(state.seen);
  const order: typeof pool = [];
  for (const repeat of [false, true]) {
    const groups = setup.subjects.map((subject) => {
      const qs = pool.filter(
        (q) => skills[q.topic].subject === subject && seen.has(q.id) === repeat,
      );
      const counts = new Map<Topic, number>();
      const ranks = new Map<ItemId, number>();
      for (const q of qs) {
        const rank = counts.get(q.topic) ?? 0;
        ranks.set(q.id, rank);
        counts.set(q.topic, rank + 1);
      }
      return qs.sort((a, b) => ranks.get(a.id)! - ranks.get(b.id)!);
    });
    for (let row = 0; groups.some((group) => row < group.length); row++) {
      for (const group of groups) if (group[row]) order.push(group[row]);
    }
  }
  const selected = validSetup(setup) ? order.slice(0, setup.count) : [];
  return {
    available: pool.length,
    selected,
    repeats: selected.filter((q) => seen.has(q.id)).length,
    coverage: [...new Set(selected.map((q) => skills[q.topic].subject))],
  };
}
function expose(state: State, ids: ItemId[]): State {
  return { ...state, seen: [...new Set([...state.seen, ...ids])] };
}
export function startMock(state: State, setup: Setup, id: string, now: number) {
  check(validSetup(setup));
  const { selected } = preview(state, setup);
  check(selected.length > 0);
  const plan = selected.map((q, i) => ({
    id: q.id,
    revision: q.revision,
    visited: i === 0,
    repeat: state.seen.includes(q.id),
    flagged: false,
    skipped: false,
    choice: null,
  }));
  const mock: Mock = {
    id,
    preset: setup.preset,
    plan,
    index: 0,
    started: now,
    lastAt: now,
    deadline: setup.minutes ? now + setup.minutes * 60000 : null,
    submitted: false,
    resumed: false,
  };
  const next = expose(state, [plan[0].id]);
  validateMock(mock, next);
  return { mock, state: next };
}
export function validateMock(m: Mock, state: State) {
  check(
    m &&
      typeof m.id === "string" &&
      /^[a-zA-Z0-9-]{1,64}$/.test(m.id) &&
      typeof m.preset === "string" &&
      Object.hasOwn(presets, m.preset),
  );
  check(
    Array.isArray(m.plan) &&
      integer(m.plan.length, 1, maxQuestions) &&
      integer(m.index, 0, m.plan.length - 1),
  );
  check(
    integer(m.started, 0, 8640000000000000 - dayMs) &&
      integer(m.lastAt, m.started, 8640000000000000 - dayMs),
  );
  check(typeof m.submitted === "boolean" && typeof m.resumed === "boolean");
  check(
    m.deadline === null ||
      (Number.isSafeInteger(m.deadline) &&
        integer((m.deadline - m.started) / 60000, 1, maxMinutes) &&
        (m.submitted ? m.lastAt <= m.deadline : m.lastAt < m.deadline)),
  );
  const unique = new Set<ItemId>();
  for (const slot of m.plan) {
    check(
      slot &&
        isItem(slot.id) &&
        !unique.has(slot.id) &&
        integer(slot.revision, 1, Number.MAX_SAFE_INTEGER),
    );
    unique.add(slot.id);
    const q = question(slot.id, slot.revision);
    check(
      q.role === "practice" &&
        [slot.visited, slot.skipped, slot.flagged, slot.repeat].every(
          (v) => typeof v === "boolean",
        ),
    );
    check(
      slot.choice === null || integer(slot.choice, 0, q.choices.length - 1),
    );
    check(!slot.skipped || slot.choice === null);
    check(
      slot.visited || (!slot.flagged && !slot.skipped && slot.choice === null),
    );
    check(
      state.seen.includes(slot.id) ===
        (slot.visited || slot.repeat || m.submitted),
    );
  }
  check(m.plan[0].visited && m.plan[m.index].visited);
}
export function due(m: Mock, now: number) {
  return !m.submitted && m.deadline !== null && now >= m.deadline;
}
type Snapshot = { mock: Mock | null; state: State };
export function transition(
  { state, mock }: Snapshot,
  action: Action,
  now: number,
): Snapshot {
  check(mock);
  validateMock(mock, state);
  if (mock.submitted) {
    check(action.type === "submit" || action.type === "expire");
    return { mock, state };
  }
  if (action.type === "discard" && !due(mock, now))
    return { state, mock: null };
  if (now < mock.lastAt)
    throw Error(
      "Your clock moved backwards. Correct it and retry. The original deadline still applies.",
    );
  const expired = due(mock, now);
  const lastAt = expired ? mock.deadline! : now;
  const plan = mock.plan.map((slot) => ({ ...slot }));
  const next = { ...mock, plan, lastAt };
  if (expired || action.type === "submit") {
    // Debrief exposes every solution. Only answers committed before expiry count.
    state = expose(
      state,
      plan.map((p) => p.id),
    );
    for (const [i, p] of plan.entries()) {
      if (p.choice === null) continue;
      const opening = {
        itemId: p.id,
        id: mock.id + "-" + i,
        at: mock.started,
        kind: p.repeat ? ("repeat" as const) : ("practice" as const),
      };
      state = grade(
        state,
        opening,
        p.choice,
        false,
        0,
        lastAt,
        p.revision,
      ).state;
    }
    next.submitted = true;
  } else {
    const slot = plan[next.index];
    switch (action.type) {
      case "choose":
        check(integer(action.choice, 0, 3));
        slot.choice = action.choice;
        slot.skipped = false;
        break;
      case "clear":
        slot.choice = null;
        slot.skipped = false;
        break;
      case "flag":
        slot.flagged = !slot.flagged;
        break;
      case "resume":
        next.resumed = true;
        break;
      case "leave":
        break;
      case "go":
        check(integer(action.index, 0, plan.length - 1));
        next.index = action.index;
        break;
      case "skip":
        slot.choice = null;
        slot.skipped = true;
        if (next.index + 1 < plan.length) next.index++;
        break;
      case "expire":
        throw Error("Check your device clock. The mock is still running.");
      default:
        check(false);
    }
    const current = plan[next.index];
    current.visited = true;
    state = expose(state, [current.id]);
  }
  validateMock(next, state);
  return { mock: next, state };
}
export function debrief(m: Mock) {
  check(m.submitted);
  const expired = m.deadline === m.lastAt;
  const rows = m.plan.map((slot) => {
    const q = question(slot.id, slot.revision);
    const outcome =
      slot.choice === null
        ? expired && !slot.skipped
          ? "Timed out"
          : "Skipped"
        : q.key === slot.choice
          ? "Correct"
          : "Incorrect";
    return { slot, q, outcome };
  });
  const count = (label: string) =>
    rows.filter((r) => r.outcome === label).length;
  const evidence = [...new Set(rows.map((r) => r.q.topic))].map((topic) => {
    const answers = rows.filter(
      (r) => r.q.topic === topic && r.slot.choice !== null,
    );
    return {
      topic,
      answered: answers.length,
      correct: answers.filter((r) => r.outcome === "Correct").length,
    };
  });
  const target: Topic =
    rows.find((r) => r.outcome === "Incorrect")?.q.topic ??
    rows.find((r) => r.slot.choice === null)?.q.topic ??
    rows[0].q.topic;
  return {
    rows,
    expired,
    evidence,
    target,
    answered: count("Correct") + count("Incorrect"),
    correct: count("Correct"),
    skipped: count("Skipped"),
    timedOut: count("Timed out"),
    elapsed: m.lastAt - m.started,
  };
}
