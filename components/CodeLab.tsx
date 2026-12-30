import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Printer,
  Lightbulb,
  AudioLines,
  Braces,
} from "lucide-react";
import { Recognition } from "./Recognition";
import { lessons, path, trace, type Pattern } from "../lib/traces";
import { interviews, rubric, secondsLeft } from "../lib/rehearsal";
import { reviewQueue, type State, type Topic } from "../lib/practice";
import { recommend } from "../lib/discovery";
import { skill } from "../lib/questions";
import { coverageFor } from "../lib/coverage";
import type { Start } from "./StudyModes";

type Props = {
  state: State;
  now: number;
  start: Start;
  review: (topic: Topic) => void;
};
export function CodeLab({
  state,
  now,
  start,
  review,
  children,
}: Props & { children: React.ReactNode }) {
  const [mixed, mix] = useState(false);
  const [id, choose] = useState<Pattern>("dsa");
  const [interview, mode] = useState(false);
  const next = recommend(state, path)!;
  const due = reviewQueue(state, now).find(
    (r) => r.due && r.unused.length && path.some((t) => t === r.topic),
  );
  const unseen = coverageFor(state, [id]).unseen;
  function leave(pattern?: Pattern) {
    if (pattern) {
      choose(pattern);
      mode(false);
    }
    mix(false);
    requestAnimationFrame(() =>
      document
        .querySelector<HTMLButtonElement>(
          pattern ? ".pathSteps [aria-pressed=true]" : ".mixedEntry button",
        )
        ?.focus(),
    );
  }
  const recommendation = (
    <div className="labNext box">
      <div>
        <small>{due ? "Fresh check due" : next.title}</small>
        <h3>{skill(due?.topic ?? next.topic).name}</h3>
        <p>
          {due
            ? "Try an independent check from your review queue."
            : next.reason}
        </p>
      </div>
      <div className="labActions">
        {due ? (
          <button className="cta" onClick={() => review(due.topic)}>
            Start fresh check <ArrowRight size={16} />
          </button>
        ) : (
          <button
            className="cta"
            onClick={() => start("Code lab", [next.topic])}
          >
            {next.repeat ? "Repeat" : "Practise"} {skill(next.topic).name}{" "}
            <ArrowRight size={16} />
          </button>
        )}
        {!mixed && (due || next.topic !== id) && (
          <button className="quiet" onClick={() => start("Code lab", [id])}>
            {unseen ? "Practise" : "Repeat"} {lessons[id].name}
          </button>
        )}
      </div>
    </div>
  );
  if (mixed)
    return (
      <Recognition
        recommendation={recommendation}
        exit={() => leave()}
        trace={leave}
        practice={(t) => start("Code lab", [t])}
      />
    );
  return (
    <>
      <section className="codePath" aria-label="DSA path">
        <div className="mixedEntry labTitle">
          <div>
            <strong>Can you recognise the approach?</strong>
            <p>16 mixed problems · No topic labels</p>
          </div>
          <button className="cta" onClick={() => mix(true)}>
            Choose a pattern <ArrowRight size={16} />
          </button>
        </div>
        <div className="pathSteps" role="group" aria-label="Trace patterns">
          {path.map((t, i) => (
            <button key={t} aria-pressed={t === id} onClick={() => choose(t)}>
              <b>0{i + 1}</b>
              {lessons[t].name}
            </button>
          ))}
        </div>
        <div className="labModes" role="group" aria-label="Learning mode">
          <button aria-pressed={!interview} onClick={() => mode(false)}>
            <Braces size={18} />
            Trace
          </button>
          <button aria-pressed={interview} onClick={() => mode(true)}>
            <AudioLines size={18} />
            Interview
          </button>
        </div>
        {interview ? (
          <Interview key={id} id={id} />
        ) : (
          <Trace key={id} id={id} choose={choose} />
        )}
        {recommendation}
      </section>
      {children}
    </>
  );
}
function Trace({ id, choose }: { id: Pattern; choose: (p: Pattern) => void }) {
  const following = path[path.indexOf(id) + 1];
  const [variant, set] = useState("example");
  const [i, move] = useState(0);
  const [guess, predict] = useState("");
  const [feedback, say] = useState("");
  const lesson = lessons[id],
    a =
      variant === "empty"
        ? []
        : variant === "edge"
          ? lesson.edge
          : lesson.sample;
  const { steps, summary } = trace(id, a);
  const frame = steps[i];
  const choices = frame ? [frame.answer, frame.alternative] : [];
  // Keep option order stable across re-renders and backtracking.
  if (frame && (frame.why.length + i + path.indexOf(id)) % 2 === 0)
    choices.reverse();
  function go(to: number, message = "") {
    move(to);
    predict("");
    say(message);
  }
  return (
    <div className="labGrid">
      <div className="arrayBoard">
        <div className="labTitle">
          <h2>{lesson.name}</h2>
          <select
            aria-label="Trace input"
            value={variant}
            onChange={(e) => {
              set(e.target.value);
              go(0);
            }}
          >
            <option value="example">Example</option>
            <option value="edge">Boundary</option>
            <option value="empty">Empty</option>
          </select>
        </div>
        <p>{lesson.task}</p>
        <div
          className="arrayStrip"
          role="group"
          aria-label={
            a.length
              ? "Array. " +
                a.map((x, j) => "Index " + j + ", value " + x).join(". ")
              : "Empty array"
          }
        >
          {a.length ? (
            a.map((x, j) => (
              <div
                aria-hidden="true"
                className={frame?.active.includes(j) ? "marked" : ""}
                key={j}
              >
                <small>{j}</small>
                <b>{x}</b>
              </div>
            ))
          ) : (
            <code aria-hidden="true">[ ] Empty array</code>
          )}
        </div>
        <div className="arrayState" aria-live="polite" aria-atomic="true">
          <small>
            {frame
              ? `Step ${i + 1} of ${steps.length} · ${frame.active.length ? (frame.active.length === 1 ? "Inspect index " : "Inspect indices ") + frame.active.join(", ") : "Empty range"}`
              : "Trace complete"}
          </small>
          <code>{frame ? frame.state : summary}</code>
        </div>
        <p className="labRule">
          <strong>Invariant</strong> {lesson.rule}
        </p>
      </div>
      <div className="box prediction">
        <small>
          {frame ? "Predict the next step" : "Cost of the algorithm"}
        </small>
        {frame ? (
          <>
            <h3>{frame.ask}</h3>
            <div className="labChoices" key={i}>
              {choices.map((c) => (
                <button
                  key={c}
                  aria-pressed={guess === c}
                  onClick={() => predict(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <h3>{lesson.cost}</h3>
          </>
        )}
        <div className="labActions">
          <button
            className="quiet"
            aria-label="Step back"
            disabled={!i}
            onClick={() => go(i - 1)}
          >
            <ArrowLeft size={17} />
          </button>
          {frame ? (
            <button
              className="cta"
              onClick={() =>
                go(
                  i + 1,
                  "Step " +
                    (i + 1) +
                    " · " +
                    (guess === frame.answer
                      ? "Correct. "
                      : (guess ? "You chose " + guess + ". " : "") +
                        "Expected " +
                        frame.answer +
                        ". ") +
                    frame.why,
                )
              }
            >
              Step forward <ArrowRight size={16} />
            </button>
          ) : (
            <button
              className="cta"
              onClick={() => {
                choose(following ?? path[0]);
                requestAnimationFrame(() => {
                  document
                    .querySelector<HTMLButtonElement>(
                      ".pathSteps [aria-pressed=true]",
                    )
                    ?.focus();
                });
              }}
            >
              {following ? "Next pattern" : "Return to start"}{" "}
              <ArrowRight size={16} />
            </button>
          )}
          <button
            className="quiet"
            aria-label="Reset trace"
            onClick={() => go(0)}
          >
            <RotateCcw size={17} />
          </button>
        </div>
        <p role="status">
          {feedback ||
            (frame
              ? "Choose a prediction or step through without one. No XP."
              : "Try a different input or switch to Interview.")}
        </p>
      </div>
    </div>
  );
}

function Interview({ id }: { id: Pattern }) {
  const task = interviews[id];
  const [stage, change] = useState<"ready" | "live" | "review">("ready");
  const [timed, pace] = useState(false);
  const [clock, setClock] = useState<{ wall: number; mono: number } | null>(
    null,
  );
  const [time, tick] = useState(300);
  const [hints, reveal] = useState(0);
  const [checked, mark] = useState<boolean[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  function focus() {
    requestAnimationFrame(() => heading.current?.focus());
  }
  function begin(useClock: boolean) {
    change("live");
    reveal(0);
    mark([]);
    tick(300);
    setClock(useClock ? { wall: Date.now(), mono: performance.now() } : null);
    focus();
  }
  useEffect(() => {
    if (stage !== "live" || !clock) return;
    function update() {
      if (!clock) return;
      const left = secondsLeft(clock, Date.now(), performance.now());
      tick((last) => Math.min(last, left));
      if (!left) {
        change("review");
        focus();
      }
    }
    const timer = setInterval(update, 250);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, [clock, stage]);
  const complete = stage === "review";
  return (
    <article className="interview box">
      <div className="labTitle">
        <small>Private rehearsal · {lessons[id].name}</small>
        {stage === "live" && (
          <b role="timer">
            {clock
              ? Math.floor(time / 60) +
                ":" +
                String(time % 60).padStart(2, "0") +
                " left"
              : "Untimed"}
          </b>
        )}
      </div>
      <h2 tabIndex={-1} ref={heading}>
        {complete ? (time ? "Self-assessment" : "Time’s up") + " · " : ""}
        {task.title}
      </h2>
      <p>{task.prompt}</p>
      {stage === "ready" ? (
        <>
          <p>
            Explain your solution aloud. Clarify the constraints, choose a
            method, trace it, test an edge case and justify the costs.
          </p>
          <div className="labActions">
            <select
              aria-label="Interview timer"
              value={timed ? "timed" : "free"}
              onChange={(e) => pace(e.target.value === "timed")}
            >
              <option value="free">Untimed</option>
              <option value="timed">5 minutes</option>
            </select>
            <button className="cta" onClick={() => begin(timed)}>
              Start rehearsal <ArrowRight size={16} />
            </button>
          </div>
        </>
      ) : !complete ? (
        <>
          <ol>
            {[
              "Clarify the inputs and expected output.",
              "Choose a method and defend each update.",
              "Walk through the example out loud.",
              "Pick an edge case. What should happen?",
              "Explain time and extra space.",
            ].map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <div aria-live="polite">
            {task.hints.slice(0, hints).map((h) => (
              <p key={h}>{h}</p>
            ))}
          </div>
          <div className="labActions">
            <button
              className="quiet"
              disabled={hints === 2}
              onClick={() => reveal(hints + 1)}
            >
              <Lightbulb size={16} />
              {hints === 2 ? "Both hints shown" : "Show hint " + (hints + 1)}
            </button>
            <button
              className="cta"
              onClick={() => {
                change("review");
                focus();
              }}
            >
              Finish & compare
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="reference">
            <h3>Reference approach</h3>
            <p>{task.solution}</p>
            <p>
              <strong>Dry run</strong> {task.example}
            </p>
            <p>
              <strong>Boundaries</strong> {task.limits}
            </p>
            <p>
              <strong>Complexity</strong> {task.cost}
            </p>
          </div>
          <h3>Your rubric · {hints} of 2 hints used</h3>
          {rubric.map((s, i) => (
            <label key={s}>
              <input
                type="checkbox"
                checked={!!checked[i]}
                onChange={(e) => {
                  const copy = checked.slice();
                  copy[i] = e.target.checked;
                  mark(copy);
                }}
              />
              {s}
            </label>
          ))}
          <div className="labActions">
            <button className="cta" onClick={() => window.print()}>
              <Printer size={16} />
              Print rubric
            </button>
            <button className="quiet" onClick={() => begin(false)}>
              Retry untimed
            </button>
            <button
              className="quiet"
              onClick={() => {
                change("ready");
                focus();
              }}
            >
              Timer options
            </button>
          </div>
        </>
      )}
      <p className="labPrivacy">
        Self-check only · No recording, grading or XP. Switching patterns or
        leaving clears this rehearsal.
      </p>
    </article>
  );
}
