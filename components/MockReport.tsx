import { useEffect, useRef, useState } from "react";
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

import { missing, prepare } from "../lib/subjectBank";
import {
  form,
  subjectFor,
  conceptFor,
  nextOnConcept,
  formAnalysis,
} from "../lib/forms";
import { cards } from "../lib/content/books";
import type { ItemId } from "../lib/catalogue";

type Props = {
  mock: Mock;
  back: () => void;
  practice: (topic: Topic, id?: ItemId) => void;
  disabled: boolean;
  state: State;
  revision: () => void;
};
export function MockReport(props: Props) {
  const { mock } = props;
  const [attempt, retry] = useState(0);
  const [error, tell] = useState("");
  const [ready, setReady] = useState(
    () => !missing(mock.plan.map((p) => p.id)).length,
  );
  useEffect(() => {
    if (ready) return;
    let active = true;
    prepare(mock.plan.map((p) => p.id)).then(
      () => {
        if (active) setReady(true);
      },
      () => {
        if (active)
          tell(
            "Saved report retained. Reconnect or repair your offline pack to load the explanations.",
          );
      },
    );
    return () => {
      active = false;
    };
  }, [attempt, mock, ready]);
  if (!ready)
    return (
      <section className="box mockSaved">
        <p role="status">{error || "Loading your saved solutions…"}</p>
        {error && (
          <button
            className="cta"
            onClick={() => {
              tell("");
              retry((n) => n + 1);
            }}
          >
            Retry solutions
          </button>
        )}
        <button className="quiet" onClick={props.back}>
          Go back
        </button>
      </section>
    );
  return <Results {...props} />;
}
function Results({ mock, back, practice, disabled, state, revision }: Props) {
  const r = debrief(mock);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
    window.scrollTo(0, 0);
  }, []);
  const diagnostic = mock.preset === "diagnostic";
  const target = diagnostic ? diagnosticTarget(state, r) : r.target;
  const missed = r.answered - r.correct;
  const focusRow =
    r.rows.find(
      ({ q, outcome }) => q.topic === target && outcome === "Incorrect",
    ) ??
    r.rows.find(({ slot }) => slot.choice === null) ??
    r.rows[0];
  const book = form(mock.form)?.book;
  const notes = cards(book ?? "OOP");
  const follow = mock.form
    ? nextOnConcept(focusRow.q.id, state.seen)
    : undefined;
  const { concepts, errors } = formAnalysis(mock.form ? r.rows : []);

  return (
    <div className="mockFrame report">
      <div className="mockTop">
        <button className="row" onClick={back}>
          <ArrowLeft size={17} />
          {mock.form
            ? "Back to " + book
            : mock.recipe
              ? "Back to Companies"
              : "Back to Sprints"}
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
                  ? correct +
                    " of " +
                    answered +
                    " correct" +
                    (mock.form
                      ? " · " + Math.round((100 * correct) / answered) + "%"
                      : "")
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
          {follow && (
            <p>
              <strong>
                {notes[conceptFor(follow.id)!].term} · {follow.difficulty}
              </strong>
              <br />
              {follow.objective} ·{" "}
              {state.seen.includes(follow.id) ? "Repeat" : "Unseen"}
            </p>
          )}
          <button
            className="cta"
            disabled={disabled}
            onClick={() => practice(target, follow?.id)}
          >
            Practise untimed <ArrowRight size={17} />
          </button>
          {mock.form && (
            <button className="quiet" onClick={revision}>
              Open revision plan
            </button>
          )}
          <small>
            Public practice may repeat a question. It won’t clear a pending
            review.
          </small>
        </aside>
      </div>
      {mock.form && (
        <section className="box oopBreakdown">
          <h2>Topic accuracy</h2>
          <p>
            Correct / answered · An empty topic has no score. Mistakes are
            grouped by the rule tested.
          </p>
          {missed > 0 && (
            <ul>
              {errors.map(([rule, n]) => (
                <li key={rule}>
                  {rule} · {n} missed
                </li>
              ))}
            </ul>
          )}
          <details>
            <summary>
              See {concepts.size} {concepts.size === 1 ? "topic" : "topics"}
            </summary>
            <dl>
              {[...concepts].map(([i, c]) => (
                <div key={i}>
                  <dt>{notes[i].term}</dt>
                  <dd>{c.total ? c.right + " / " + c.total : "No answer"}</dd>
                </div>
              ))}
            </dl>
          </details>
        </section>
      )}
      <section className="solutions">
        <h2>Review your answers</h2>
        {r.rows.map(({ q, slot, outcome }, i) => (
          <details key={q.id} className="box">
            <summary>
              <span>
                {i + 1}.{" "}
                {conceptFor(q.id) !== undefined
                  ? cards(subjectFor(q.id)!)[conceptFor(q.id)!].term
                  : skills[q.topic].name}{" "}
                {slot.flagged && <Flag size={15} aria-label="Flagged" />}
                {slot.repeat ? " · Repeat" : ""}
              </span>
              <b data-result={outcome}>{outcome}</b>
            </summary>
            {q.objective && (
              <p>
                {q.difficulty} · {q.objective} · {q.id} v{q.revision}
              </p>
            )}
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
            {q.objective &&
              q.reasons.map(
                (why, j) =>
                  why &&
                  slot.choice !== j && (
                    <p key={j}>
                      <strong>{q.choices[j]}</strong> · {why}
                    </p>
                  ),
              )}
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
