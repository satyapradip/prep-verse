import { form } from "./forms.ts";
import { areas, debrief, type Mock } from "./mock.ts";
import { skills, topics, type Topic } from "./catalogue.ts";
import { recommend } from "./discovery.ts";
import {
  dayMs,
  independent,
  planFor,
  result,
  reviewQueue,
  type State,
} from "./practice.ts";
import { coverageFor } from "./coverage.ts";

export const areaLabel = (subject: string) =>
  subject === "Aptitude" ? "Numerical" : subject;
export function areaResults(report: ReturnType<typeof debrief>) {
  return areas.map((subject) => {
    const rows = report.rows.filter(
      (r) => skills[r.q.topic].subject === subject,
    );
    const count = (outcome: string) =>
      rows.filter((r) => r.outcome === outcome).length;
    const missing = topics.filter(
      (t) =>
        skills[t].subject === subject && !rows.some((r) => r.q.topic === t),
    );
    return {
      subject,
      missing,
      correct: count("Correct"),
      wrong: count("Incorrect"),
      skips: count("Skipped"),
      timeouts: count("Timed out"),
      repeats: rows.filter((r) => r.slot.repeat).length,
    };
  });
}

export function diagnosticTarget(
  state: State,
  report: ReturnType<typeof debrief>,
) {
  const misses = report.rows
    .filter((r) => r.outcome === "Incorrect")
    .map((r) => r.q.topic);
  const blanks = report.rows
    .filter((r) => r.slot.choice === null)
    .map((r) => r.q.topic);
  const choices = misses.length
    ? misses
    : blanks.length
      ? blanks
      : areaResults(report).flatMap((a) => a.missing);
  return recommend(state, choices)?.topic ?? report.target;
}

// Projection only. No answer, reveal or exposure is committed until the learner starts.
export function revisionPlan(state: State, now: number, mock: Mock | null) {
  const reviews = reviewQueue(state, now);
  const plan = new Map<
    Topic,
    {
      topic: Topic;
      reason: string;
      fresh: boolean;
      unseen: number;
      due: number | null;
    }
  >();
  function add(
    topic: Topic,
    reason: string,
    fresh = false,
    due: number | null = null,
  ) {
    if (plan.has(topic)) return;
    plan.set(topic, {
      topic,
      reason,
      fresh,
      due,
      unseen: coverageFor(state, [topic]).unseen,
    });
  }
  for (const r of reviews)
    add(
      r.topic,
      result(r) + (r.unused.length ? "" : " · Fresh checks exhausted"),
      r.due && !!r.unused.length,
      r.unused.length ? r.at + dayMs : null,
    );
  if (mock?.submitted && mock.form) {
    const r = debrief(mock);
    for (const row of r.rows)
      if (row.slot.choice === null)
        add(
          row.q.topic,
          row.outcome + " in " + form(mock.form)!.book + " · Try untimed",
        );
    if (r.correct === r.rows.length)
      add(
        r.target,
        form(mock.form)!.book + " · Explain a solution from memory",
      );
  }
  if (mock?.submitted && mock.preset === "diagnostic") {
    const report = debrief(mock);
    for (const row of report.rows)
      if (row.slot.choice === null)
        add(
          row.q.topic,
          row.outcome + " in your diagnostic · Try without a clock",
        );
    const untested = areaResults(report).flatMap((a) => a.missing);
    const next = recommend(state, untested);
    if (next) add(next.topic, "Outside your diagnostic · Extend coverage");
  }
  for (const topic of planFor(state, 0, now)) {
    if (plan.size >= 3) break;
    add(topic, "From today’s " + state.track.toLowerCase() + " practice mix");
  }
  const attempted = state.attempts.length;
  return {
    steps: [...plan.values()],
    attempted,
    independent: state.attempts.filter(independent).length,
    helped: state.attempts.filter((a) => a.helped).length,
    late: state.attempts.filter((a) => a.late).length,
  };
}
