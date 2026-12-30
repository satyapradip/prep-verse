import { useEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Printer,
  LockKeyhole,
  Flag,
} from "lucide-react";
import { skills, type Topic } from "../lib/catalogue";
import { debrief, mockName, type Mock } from "../lib/mock";
import { AreaReport } from "./Diagnostic";
import { diagnosticTarget } from "../lib/diagnostic";
import type { State } from "../lib/practice";
import { clock } from "./MockRound";

export function MockReport({
  mock,
  back,
  practice,
  disabled,
  state,
  revision,
}: {
  mock: Mock;
  back: () => void;
  practice: (topic: Topic) => void;
  disabled: boolean;
  state: State;
  revision: () => void;
}) {
  const r = debrief(mock);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
    window.scrollTo(0, 0);
  }, []);
  const diagnostic = mock.preset === "diagnostic";
  const target = diagnostic ? diagnosticTarget(state, r) : r.target;
  const missed = r.answered - r.correct;
  return (
    <div className="mockFrame report">
      <div className="mockTop">
        <button className="row" onClick={back}>
          <ArrowLeft size={17} />
          {mock.recipe ? "Back to Companies" : "Back to Sprints"}
        </button>
        <button className="row" onClick={() => window.print()}>
          <Printer size={16} />
          Print summary
        </button>
      </div>
      <section className="reportBanner">
        <span className="eyebrow row">
          <LockKeyhole size={15} />
          Private report · {mockName(mock)}
        </span>
        <h1 ref={heading} tabIndex={-1}>
          {r.correct} of {r.rows.length} correct
        </h1>
        <div>
          {r.expired ? "Time expired" : "Submitted"} · {clock(r.elapsed)}{" "}
          elapsed{mock.resumed ? " · Resumed" : ""} ·{" "}
          {new Date(mock.lastAt).toLocaleString()}
        </div>
        <dl>
          {[
            ["Answered", r.answered],
            ["Incorrect", missed],
            ["Skipped", r.skipped],
            ["Timed out", r.timedOut],
          ].map(([label, count]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{count}</dd>
            </div>
          ))}
        </dl>
      </section>
      {diagnostic && <AreaReport report={r} revision={revision} />}
      <div className="mockSplit">
        <section className="box evidence">
          <h2>How you did by skill</h2>
          <p>
            Only answered questions count toward each skill. One round can’t
            establish mastery.
          </p>
          {r.evidence.map(({ topic, answered, correct }) => (
            <div key={topic} className="between">
              <span>{skills[topic].name}</span>
              <strong>
                {answered
                  ? correct + " of " + answered + " correct"
                  : "No attempt"}
              </strong>
            </div>
          ))}
        </section>
        <aside className="box nextMock">
          <span className="eyebrow">Next practice</span>
          <h2>{skills[target].name}</h2>
          <p>
            {missed
              ? "Revisit the skill with the most missed answers. Check Review for the next available follow-up."
              : r.answered < r.rows.length
                ? "Try an unanswered topic at your own pace. No review was added for a blank."
                : diagnostic
                  ? "All six answers were correct. Try an area of the syllabus this round didn’t cover."
                  : "Explain your first solution aloud, then try the same skill again."}
          </p>
          <button
            className="cta"
            disabled={disabled}
            onClick={() => practice(target)}
          >
            Practise untimed <ArrowRight size={17} />
          </button>
          <small>
            Public practice may repeat a question. It won’t clear a pending
            review.
          </small>
        </aside>
      </div>
      <section className="solutions">
        <h2>Review your answers</h2>
        {r.rows.map(({ q, slot, outcome }, i) => (
          <details key={q.id} className="box">
            <summary>
              <span>
                {i + 1}. {skills[q.topic].name}{" "}
                {slot.flagged && <Flag size={15} aria-label="Flagged" />}
                {slot.repeat ? " · Repeat" : ""}
              </span>
              <b data-result={outcome}>{outcome}</b>
            </summary>
            <h3>{q.prompt}</h3>
            {q.code && (
              <pre>
                <code>{q.code}</code>
              </pre>
            )}
            {slot.choice !== null && slot.choice !== q.key && (
              <div className="wrongReason">
                <strong>Your choice · {q.choices[slot.choice]}</strong>
                <p>{q.reasons[slot.choice]}</p>
              </div>
            )}
            <div className="workedReason">
              <strong>
                {slot.choice === q.key
                  ? "Your correct answer"
                  : "Correct answer"}{" "}
                · {q.choices[q.key]}
              </strong>
              <p>{q.explanation}</p>
            </div>
          </details>
        ))}
      </section>
      <small>
        Only your latest report is kept in this browser. Starting another mock,
        restoring a backup or resetting progress removes it. Your graded
        attempts are included in backups.
      </small>
    </div>
  );
}
