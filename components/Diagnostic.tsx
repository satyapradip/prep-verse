import { useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Printer,
  Timer,
  ClipboardCheck,
  BookOpenCheck,
} from "lucide-react";
import type { StudyControls } from "./useStudy";
import {
  areas,
  diagnosticMinutes,
  preset,
  preview,
  type debrief,
} from "../lib/mock";
import { areaLabel, areaResults, revisionPlan } from "../lib/diagnostic";
import { skills } from "../lib/catalogue";

export function Diagnostic({
  study,
  revision,
}: {
  study: StudyControls;
  revision: () => void;
}) {
  const [timed, time] = useState(false);
  const setup = {
    ...preset("diagnostic"),
    minutes: timed ? diagnosticMinutes : 0,
  };
  const p = preview(study.state, setup);
  return (
    <section className="box diagnostic">
      <span className="eyebrow row">
        <ClipboardCheck size={17} />
        Optional · 6 questions
      </span>
      <h2>Placement diagnostic</h2>
      <p>
        Try two questions per area. Each correct answer earns one point. No
        penalty for mistakes or blanks. Feedback follows submission. A timed
        round keeps running if you leave.
      </p>
      <div className="areaGrid">
        {areas.map((area, i) => (
          <div key={area}>
            <strong>{areaLabel(area)}</strong>
            <small>
              {p.selected
                .slice(i * 2, i * 2 + 2)
                .map((q) => skills[q.topic].name)
                .join(" · ")}
            </small>
          </div>
        ))}
      </div>
      <div className="diagnosticActions">
        <label className="row">
          <Timer size={17} />
          <select
            aria-label="Diagnostic timer"
            value={timed ? "timed" : "free"}
            onChange={(e) => time(e.target.value === "timed")}
          >
            <option value="free">Untimed</option>
            <option value="timed">{diagnosticMinutes} minutes total</option>
          </select>
        </label>
        <span>
          {6 - p.repeats} unseen · {p.repeats}{" "}
          {p.repeats === 1 ? "repeat" : "repeats"}
        </span>
        <button
          className="cta"
          disabled={
            study.busy ||
            study.stale ||
            !!study.session ||
            study.status !== "local"
          }
          onClick={() => study.beginMock(setup)}
        >
          Start diagnostic <ArrowRight size={16} />
        </button>
      </div>
      {study.status !== "local" ? (
        <p>Local storage is required to save this round.</p>
      ) : study.session ? (
        <p>Resume or discard your saved set first.</p>
      ) : (
        study.mock?.submitted && (
          <p>
            Starting replaces your last mock report. Your graded attempts stay
            in progress.
          </p>
        )
      )}
      <button className="textLink row" onClick={revision}>
        Open revision plan <ArrowRight size={16} />
      </button>
    </section>
  );
}
export function AreaReport({
  report,
  revision,
}: {
  report: ReturnType<typeof debrief>;
  revision: () => void;
}) {
  return (
    <section className="box areaReport">
      <h2>Your diagnostic by area</h2>
      <p>
        Two questions per area, without hints. A blank shows a gap in evidence.
        Repeats may feel easier.
      </p>
      <div className="areaGrid">
        {areaResults(report).map((a) => (
          <div key={a.subject}>
            <strong>{areaLabel(a.subject)}</strong>
            <span>
              {a.correct} correct · {a.wrong} incorrect
            </span>
            <small>
              {a.skips} skipped · {a.timeouts} timed out · {a.repeats} repeated
            </small>
            <small>
              Not sampled · {a.missing.map((t) => skills[t].name).join(", ")}
            </small>
          </div>
        ))}
      </div>
      <button className="textLink row" onClick={revision}>
        Open revision plan <ArrowRight size={16} />
      </button>
    </section>
  );
}
export function Revision({
  study,
  now,
  close,
}: {
  study: StudyControls;
  now: number;
  close: () => void;
}) {
  const plan = revisionPlan(study.state, now, study.mock);
  return (
    <section className="revision">
      <div className="between">
        <button className="row textLink" onClick={close}>
          <ArrowLeft size={16} />
          Back to Planner
        </button>
        <button className="quiet row" onClick={() => window.print()}>
          <Printer size={17} />
          Print revision plan
        </button>
      </div>
      <div className="planIntro">
        <span className="eyebrow row">
          <BookOpenCheck size={18} />
          Private ·{" "}
          {new Date(now).toLocaleDateString("en", { dateStyle: "medium" })}
        </span>
        <h2>Your revision plan</h2>
        <p>
          {plan.attempted
            ? plan.independent +
              " independent solves in " +
              plan.attempted +
              " saved answers · " +
              plan.helped +
              " with a hint · " +
              plan.late +
              " over time. Hint and time counts can overlap."
            : "No saved answers yet. Start with your daily mix or take the diagnostic in Sprints."}
        </p>
        <p>
          Start at the top. Explain your first step aloud. Only an unseen,
          independent check after 24 hours can clear Review.
        </p>
      </div>
      <ol>
        {plan.steps.map(({ topic, reason, fresh, due, unseen }) => {
          const s = skills[topic];
          return (
            <li key={topic} className="box">
              <div>
                <small>
                  {s.subject} · {reason}
                </small>
                <h3>{s.name}</h3>
                <p>
                  {fresh
                    ? "Due now · Try the fresh check before revising."
                    : s.say}
                </p>
                {due !== null && !fresh && (
                  <p>
                    Fresh check due{" "}
                    {new Date(due).toLocaleString("en", {
                      dateStyle: "medium",
                      timeStyle: "medium",
                    })}
                  </p>
                )}
                <small>
                  {fresh
                    ? "Use Review for your independent check."
                    : unseen + " unseen public examples · Untimed practice"}
                </small>
              </div>
              <button
                className={fresh ? "cta" : "quiet row"}
                disabled={study.busy || study.stale || !!study.session}
                aria-label={
                  (fresh
                    ? "Start fresh check"
                    : unseen
                      ? "Practise"
                      : "Repeat") +
                  " · " +
                  s.name
                }
                onClick={() =>
                  study.begin(
                    fresh ? "Review" : "Revision plan",
                    [{ topic, mode: fresh ? "review" : "practice" }],
                    0,
                  )
                }
              >
                {fresh ? "Start fresh check" : unseen ? "Practise" : "Repeat"}{" "}
                <ArrowRight size={15} />
              </button>
            </li>
          );
        })}
      </ol>
      {study.session && <p>Resolve your saved set before starting another.</p>}
    </section>
  );
}
