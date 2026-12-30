import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Clock3,
  Lightbulb,
  RotateCcw,
  X,
} from "lucide-react";
import { dayMs, independent, result, type Attempt } from "../lib/practice";
import { question as lookup } from "../lib/catalogue";
import { skill } from "../lib/questions";
import type { StudyControls } from "./useStudy";
import type { Session } from "../lib/session";
type Props = {
  round: Session;
  study: StudyControls;
  summary?: (results: Attempt[]) => React.ReactNode;
  close: () => void;
  review: () => void;
};
export default function Round({ round, study, summary, close, review }: Props) {
  const { choice, helped, opening, index } = round;
  const { finished, step } = study;
  const busy = study.busy || study.stale;
  const question = finished ? undefined : round.plan[index];
  const results = study.state.attempts.slice(0, round.results.length).reverse();
  const start = opening.at;
  const [now, setNow] = useState(Date.now);
  const focus = useRef<HTMLHeadingElement>(null);
  const graded = results[index];
  const end = round.deadline ?? start;
  useEffect(() => {
    focus.current?.focus();
    window.scrollTo(0, 0);
  }, [index, finished]);
  useEffect(() => {
    if (!round.seconds || graded || !question || now >= end) return;
    const tick = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(tick);
  }, [round.seconds, graded, question, end, now >= end]);
  if (!question && summary) return summary(results);
  if (!question)
    return (
      <section className="finish box">
        <span className="eyebrow">{round.title} · Set complete</span>
        <h1 ref={focus} tabIndex={-1}>
          {results.filter(independent).length} of {results.length} solved
          independently
        </h1>
        {results.map((a) => (
          <div className="between outcome" key={a.id}>
            <strong>{skill(a.topic).name}</strong>
            <span>{result(a)}</span>
          </div>
        ))}
        <p>
          {results.some((a) => !independent(a))
            ? "Check Review for the topics to revisit and when to try again."
            : "Set complete. Your review queue tracks any remaining topics."}
        </p>
        <div className="row">
          <button className="cta" onClick={close}>
            Done
          </button>
          <button className="quiet" onClick={review}>
            View review queue
          </button>
        </div>
      </section>
    );
  const {
    topic,
    prompt,
    code,
    choices: answers,
    key,
    explanation: why,
    hint: firstStep,
    difficulty,
    secondHint,
    objective,
    reasons,
  } = lookup(opening.itemId, question.revision);
  const s = skill(topic);
  return (
    <div
      className={
        code || round.title === "Code lab" ? "labView console" : "labView"
      }
    >
      <div className="shell">
        <div className="between roundHead">
          <button className="row" disabled={busy} onClick={close}>
            <X size={19} /> Exit set
          </button>
          <span className="row">
            <Clock3 size={16} />{" "}
            {!round.seconds
              ? "Untimed"
              : (graded?.at ?? now) >= end
                ? "Time’s up · keep going"
                : Math.ceil((end - (graded?.at ?? now)) / 1000) + "s left"}
          </span>
        </div>
        <p>
          {round.title} · Question {index + 1} of {round.plan.length}
        </p>
        <h1 tabIndex={-1} ref={focus}>
          {s.name}
        </h1>
        <div className="saveInfo">
          <small>
            {study.status === "temporary"
              ? "Temporary session"
              : study.stale
                ? "Refresh to see the current set."
                : study.busy
                  ? "Saving…"
                  : study.message
                    ? "Last change could not be saved. Please retry."
                    : "Saved here · Exit set ends this set."}
          </small>
          {study.status === "local" && (
            <button disabled={busy} onClick={study.leave}>
              Resume later
            </button>
          )}
        </div>
        <div className="exercise">
          <div className="prompt">
            <div className="eyebrow">
              {s.subject} {difficulty} ·{" "}
              {opening.kind === "fresh"
                ? "Fresh check"
                : opening.kind === "repeat"
                  ? "Repeat practice"
                  : "Practice"}
            </div>
            <h2>{prompt}</h2>
            {code && (
              <div className="editor">
                <div className="row">
                  {difficulty
                    ? s.subject === "DBMS"
                      ? "SQLite"
                      : prompt.startsWith("Java")
                        ? "Java 21"
                        : "C++20"
                    : topic === "sql"
                      ? "report.sql"
                      : topic === "js"
                        ? "closure.js"
                        : topic === "atomicity"
                          ? "stock.sql"
                          : topic === "strings" || topic === "override"
                            ? "Example.java"
                            : topic === "mutable"
                              ? "example.py"
                              : "Pseudocode"}
                </div>
                <pre>
                  {code.split("\n").map((line, i) => (
                    <span className="line" key={i}>
                      <i aria-hidden="true">{i + 1}</i>
                      <code>{line}</code>
                    </span>
                  ))}
                </pre>
              </div>
            )}
            {helped && !graded && (
              <p role="status">
                <b>First step. </b>
                {firstStep}
                {secondHint &&
                  (round.secondHint ? (
                    <>
                      <br />
                      <b>Next step. </b>
                      {secondHint}
                    </>
                  ) : (
                    <button
                      className="quiet"
                      disabled={busy}
                      onClick={() => step({ type: "more" })}
                    >
                      Show second hint
                    </button>
                  ))}
              </p>
            )}
          </div>
          <div className="responses">
            <div className="eyebrow">Choose one answer</div>
            {answers.map((answer, i) => (
              <button
                key={answer}
                className="choice"
                aria-pressed={choice === i}
                onClick={() => step({ type: "choose", choice: i })}
                aria-disabled={busy || !!graded}
                disabled={!!graded}
              >
                <span>{"ABCD"[i]}</span>
                {answer}
                {graded && key === i && (
                  <Check size={18} aria-label="Correct answer" />
                )}
              </button>
            ))}
            {graded && (
              <div role="status" className="answerNote">
                <strong>
                  {result(graded)} ·{" "}
                  {graded.correct ? "Correct" : "Answer " + "ABCD"[key]}
                </strong>
                {!graded.correct && choice !== null && (
                  <p>
                    <b>Your choice · {"ABCD"[choice]}</b> {reasons[choice]}
                  </p>
                )}
                {objective && (
                  <p>
                    <b>{objective}</b>
                  </p>
                )}
                <p>{why}</p>
                {graded.recovered && (
                  <p>Fresh recovery · Topic cleared from Review.</p>
                )}
                {graded.helped && (
                  <p>
                    Next time, try describing the first step before using the
                    hint.
                  </p>
                )}
                {graded.late && (
                  <p>
                    Trace a small example without a timer before trying another
                    paced round.
                  </p>
                )}
                {!independent(graded) && (
                  <p className="row">
                    <RotateCcw size={15} /> Review after{" "}
                    {new Date(graded.at + dayMs).toLocaleString()}
                  </p>
                )}
              </div>
            )}
            {graded && (
              <details key={graded.id} className="alternatives">
                <summary>Compare the other choices</summary>
                {reasons.map(
                  (reason, i) =>
                    reason &&
                    i !== choice && (
                      <p key={i}>
                        <strong>
                          {"ABCD"[i]} · {answers[i]}
                        </strong>{" "}
                        {reason}
                      </p>
                    ),
                )}
              </details>
            )}
            <div className="between">
              {!graded && (
                <button
                  className="row"
                  disabled={helped || busy}
                  onClick={() => step({ type: "hint" })}
                >
                  <Lightbulb size={18} />
                  {helped ? "Hint used" : "I’m stuck"}
                </button>
              )}
              <button
                className="cta"
                onClick={async () => {
                  if (await step({ type: graded ? "next" : "submit" }))
                    setNow(Date.now());
                }}
                disabled={choice === null || busy}
              >
                {graded
                  ? index + 1 === round.plan.length
                    ? "See results"
                    : "Next question"
                  : "Check answer"}
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
