import { challengeIds, question, isItem, type ItemId } from "./catalogue.ts";
import {
  grade,
  openItem,
  dayMs,
  type State,
  type Request,
  type Opening,
} from "./practice.ts";

type Planned = { itemId: ItemId; revision: number };
export type Session = {
  title: string;
  challenge: boolean;
  seconds: number;
  plan: Planned[];
  opening: Opening;
  index: number;
  choice: number | null;
  helped: boolean;
  secondHint?: boolean;
  results: string[];
  lastAt: number;
  deadline: number | null;
};
export type Study = { state: State; session: Session | null };
export type Step =
  | { type: "choose"; choice: number }
  | { type: "hint" | "more" | "submit" | "next" | "resume" };
const fail = () => {
  throw Error(
    "This saved set is invalid or uses expired content. Discard it to start a new set.",
  );
};
function check(value: unknown): asserts value {
  if (!value) fail();
}
const deadline = (at: number, seconds: number) =>
  seconds ? at + seconds * 1000 : null;
export function startSet(
  state: State,
  title: string,
  requests: Request[],
  seconds: number,
  id: string,
  now: number,
) {
  check(requests.length > 0 && requests.length <= 3);
  const planned = requests.map((request) => openItem(state, request, id, now));
  const plan = planned.map(({ opening: { itemId } }) => ({
    itemId,
    revision: question(itemId).revision,
  }));
  const { opening, state: next } = planned[0];
  const session: Session = {
    title,
    challenge: requests[0].mode === "challenge",
    seconds,
    plan,
    opening,
    index: 0,
    choice: null,
    helped: false,
    results: [],
    lastAt: now,
    deadline: deadline(now, seconds),
  };
  validateSession(session, next);
  return { state: next, session };
}

export function validateSession(s: Session, state: State) {
  check(
    s &&
      typeof s.title === "string" &&
      s.title.length > 0 &&
      s.title.length <= 80 &&
      typeof s.challenge === "boolean" &&
      [0, 60, 90].includes(s.seconds),
  );
  check(
    Array.isArray(s.plan) &&
      s.plan.length > 0 &&
      s.plan.length <= 3 &&
      Number.isInteger(s.index) &&
      s.index >= 0 &&
      s.index < s.plan.length,
  );
  check(
    s.plan.every(
      (p) =>
        p &&
        isItem(p.itemId) &&
        question(p.itemId, p.revision).revision === p.revision,
    ),
  );
  check(new Set(s.plan.map((p) => p.itemId)).size === s.plan.length);
  if (s.challenge)
    check(
      s.plan.length === challengeIds.length &&
        s.plan.every((p, i) => p.itemId === challengeIds[i]),
    );
  const o = s.opening;
  check(
    o &&
      typeof o.id === "string" &&
      o.id.length > 0 &&
      o.id.length <= 80 &&
      o.itemId === s.plan[s.index].itemId &&
      state.seen.includes(o.itemId),
  );
  check(
    Number.isSafeInteger(o.at) &&
      o.at >= 0 &&
      Number.isSafeInteger(s.lastAt) &&
      s.lastAt >= o.at &&
      s.deadline === deadline(o.at, s.seconds),
  );
  check(
    s.choice === null ||
      (Number.isInteger(s.choice) && s.choice >= 0 && s.choice < 4),
  );
  check(
    typeof s.helped === "boolean" &&
      Array.isArray(s.results) &&
      (s.results.length === s.index || s.results.length === s.index + 1),
  );
  check(
    s.secondHint === undefined ||
      (s.secondHint === true && s.helped && !!question(o.itemId).difficulty),
  );
  const attempts = state.attempts.slice(0, s.results.length).reverse();
  check(
    s.results.every(
      (id, i) =>
        attempts[i]?.id === id &&
        attempts[i].itemId === s.plan[i].itemId &&
        attempts[i].revision === s.plan[i].revision,
    ),
  );
  const graded = attempts[s.index];
  if (graded)
    check(
      graded.id === o.id &&
        s.choice !== null &&
        graded.correct ===
          (question(o.itemId, s.plan[s.index].revision).key === s.choice) &&
        graded.helped === s.helped &&
        graded.at >= o.at &&
        graded.at <= s.lastAt &&
        graded.late === (s.deadline !== null && graded.at >= s.deadline),
    );
  else check(!state.attempts.some((a) => a.id === o.id));
  if (o.kind === "fresh") {
    check(
      s.plan.length === 1 &&
        !s.challenge &&
        question(o.itemId).role === "followup" &&
        typeof o.reviewId === "string",
    );
    if (!graded)
      check(
        state.pending.some(
          (a) =>
            a.topic === question(o.itemId).topic &&
            a.id === o.reviewId &&
            o.at >= a.at + dayMs,
        ),
      );
  } else
    check(
      (o.kind === "practice" || o.kind === "repeat") &&
        s.plan.every((p) => question(p.itemId).role === "practice"),
    );
}
export function advance(
  { state, session: s }: Study,
  step: Step,
  now: number,
  id: string,
): Study {
  check(s);
  validateSession(s, state);
  if (now < s.lastAt)
    throw Error(
      "Your device clock moved backwards. Correct it and retry. The original deadline still applies.",
    );
  const session = { ...s, lastAt: now };
  if (step.type === "resume") return { state, session };
  const graded = s.results.length > s.index;
  if (step.type === "next") {
    check(graded);
    const index = s.index + 1;
    if (index === s.plan.length) return { state, session: null };
    const next = openItem(
      state,
      { mode: "challenge", itemId: s.plan[index].itemId },
      id,
      now,
    );
    return {
      state: next.state,
      session: {
        ...session,
        index,
        opening: next.opening,
        choice: null,
        helped: false,
        secondHint: undefined,
        deadline: deadline(now, s.seconds),
      },
    };
  }
  check(!graded);
  if (step.type === "choose") {
    check(Number.isInteger(step.choice) && step.choice >= 0 && step.choice < 4);
    session.choice = step.choice;
  } else if (step.type === "hint") session.helped = true;
  else if (step.type === "more") {
    check(s.helped && !!question(s.opening.itemId).difficulty);
    session.secondHint = true;
  } else {
    check(step.type === "submit" && s.choice !== null);
    const scored = grade(
      state,
      s.opening,
      s.choice,
      s.helped,
      s.seconds,
      now,
      s.plan[s.index].revision,
    );
    return {
      state: scored.state,
      session: { ...session, results: [...s.results, scored.attempt.id] },
    };
  }
  return { state, session };
}
