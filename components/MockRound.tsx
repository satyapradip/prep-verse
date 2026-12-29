import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Flag,
  Layers3,
  Timer,
  Eye,
  EyeOff,
  Bookmark,
  ChevronRight,
} from "lucide-react";
import { question, skills } from "../lib/catalogue";
import { due, presets, type Mock } from "../lib/mock";
import { Device } from "./Continuity";
import type { StudyControls } from "./useStudy";

export function clock(ms: number) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
function Confirm({
  unanswered,
  flags,
  cancel,
  submit,
  busy,
}: {
  unanswered: number;
  flags: number;
  cancel: () => void;
  submit: () => void;
  busy: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      className="mockDialog"
      ref={dialog}
      aria-labelledby="confirmTitle"
      onCancel={cancel}
    >
      <h2 id="confirmTitle">Submit this mock?</h2>
      <p>
        {unanswered} unanswered · {flags} flagged
      </p>
      <p>
        Blank questions will count as skipped. All questions will be marked seen
        when solutions unlock. Answers become final.
      </p>
      <div className="row">
        <button className="quiet" onClick={cancel}>
          Keep working
        </button>
        <button className="cta" disabled={busy} onClick={submit}>
          Confirm submission
        </button>
      </div>
    </dialog>
  );
}

export function MockRound({ study, m }: { study: StudyControls; m: Mock }) {
  const { busy, stale, mockStep: send } = study;
  const [now, tick] = useState(Date.now);
  const [hidden, hide] = useState(false);
  const [confirming, ask] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const { plan, index, deadline } = m;
  const current = plan[index];
  const q = question(current.id, current.revision);
  const unanswered = plan.filter((p) => p.choice === null).length;
  const flags = plan.filter((p) => p.flagged).length;
  const expired = due(m, now);
  const backwards = now < m.lastAt && Date.now() < m.lastAt;
  useEffect(() => {
    const update = () => tick(Date.now());
    update();
    const interval = setInterval(update, 500);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [index, study.showMock, backwards, expired]);
  useEffect(() => {
    if (stale || expired || backwards || study.message) ask(false);
  }, [stale, expired, backwards, study.message]);
  const name = presets[m.preset].name;
  const timing = deadline ? (
    <div className="mockTime">
      <span className="row" role="timer">
        <Timer size={18} />
        {hidden ? "Timed" : clock(deadline - now) + " left"}
      </span>
      <button
        aria-label={hidden ? "Show timer" : "Hide timer"}
        onClick={() => hide(!hidden)}
      >
        {hidden ? <Eye size={17} /> : <EyeOff size={17} />}
      </button>
    </div>
  ) : (
    <span className="eyebrow">Untimed</span>
  );
  if (stale) return null;
  if (!study.showMock || expired || backwards)
    return (
      <section className="box mockSaved">
        <span className="eyebrow row">
          <Bookmark size={18} />
          Saved mock · {name}
        </span>
        <h1 ref={heading} tabIndex={-1}>
          {expired
            ? "Time’s up"
            : backwards
              ? "Check your clock"
              : "Continue your mock"}
        </h1>
        <p>
          {plan.length - unanswered} of {plan.length} answered · {flags} flagged
        </p>
        {expired ? (
          <p>
            Submitting answers saved before the deadline. Unanswered questions
            create no reviews.
          </p>
        ) : backwards ? (
          <p>
            Your clock moved backwards. Correct it to continue with the original
            deadline.
          </p>
        ) : (
          <>
            {timing}
            <p>
              {deadline ? "The timer continues while you’re away. " : ""}
              Resuming takes over from other tabs.
            </p>
          </>
        )}
        <div className="row">
          {expired ? (
            study.message && (
              <button
                className="cta"
                disabled={busy}
                onClick={() => send({ type: "expire" })}
              >
                Retry submission
              </button>
            )
          ) : (
            <>
              {!backwards && (
                <button
                  className="cta"
                  disabled={busy}
                  onClick={() => send({ type: "resume" })}
                >
                  Resume mock <ArrowRight size={17} />
                </button>
              )}
              <button
                className="danger"
                disabled={busy}
                onClick={() => {
                  if (
                    confirm(
                      "Discard this mock without grading? Opened questions will stay seen.",
                    )
                  )
                    void send({ type: "discard" });
                }}
              >
                Discard mock
              </button>
            </>
          )}
        </div>
        {!expired && <Device study={study} />}
      </section>
    );
  const status = (p: typeof current) =>
    p.choice !== null
      ? "Answered"
      : p.skipped
        ? "Skipped"
        : p.visited
          ? "Unanswered"
          : "Unvisited";
  return (
    <div className="mockFrame exam" aria-busy={busy}>
      <header className="mockTop">
        <div className="logo">
          <Layers3 size={26} />
          Prepverse
        </div>
        <div className="row">
          {timing}
          <button
            className="quiet"
            disabled={busy}
            onClick={() => send({ type: "leave" })}
          >
            Resume later
          </button>
        </div>
      </header>
      <div className="examTitle">
        <span className="eyebrow">{name} · Mock</span>
        <small>
          {busy
            ? "Saving…"
            : study.message
              ? "Check save status"
              : "Saved on this browser"}
        </small>
      </div>
      <div className="mockSplit">
        <section className="box examQuestion">
          <div className="between">
            <strong>
              Question {index + 1} of {plan.length}
            </strong>
            <button
              className="flagBtn row"
              aria-disabled={busy}
              aria-pressed={current.flagged}
              onClick={() => send({ type: "flag" })}
            >
              <Flag
                size={16}
                fill={current.flagged ? "currentColor" : "none"}
              />
              {current.flagged ? "Flagged" : "Flag"}
            </button>
          </div>
          <small>
            {skills[q.topic].subject}
            {current.repeat ? " · Repeat" : ""}
          </small>
          <h1 id="mockPrompt" ref={heading} tabIndex={-1}>
            {q.prompt}
          </h1>
          {q.code && (
            <pre>
              <code>{q.code}</code>
            </pre>
          )}
          <div
            className="answerList"
            role="radiogroup"
            aria-labelledby="mockPrompt"
          >
            {q.choices.map((text, i) => (
              <label
                key={current.id + i}
                className={current.choice === i ? "chosen" : ""}
              >
                <input
                  type="radio"
                  aria-disabled={busy}
                  name="mockAnswer"
                  checked={current.choice === i}
                  onChange={() => send({ type: "choose", choice: i })}
                />
                <b>{String.fromCharCode(65 + i)}</b>
                {text}
              </label>
            ))}
          </div>
          <div className="between questionActions">
            <button
              className="row"
              disabled={!index || busy}
              onClick={() => send({ type: "go", index: index - 1 })}
            >
              <ArrowLeft size={16} />
              Previous
            </button>
            {current.choice !== null ? (
              <button disabled={busy} onClick={() => send({ type: "clear" })}>
                Clear answer
              </button>
            ) : (
              <button
                disabled={
                  busy || (current.skipped && index === plan.length - 1)
                }
                onClick={() => send({ type: "skip" })}
              >
                Skip
              </button>
            )}
            {index < plan.length - 1 ? (
              <button
                className="cta"
                disabled={busy}
                onClick={() => send({ type: "go", index: index + 1 })}
              >
                Next <ArrowRight size={16} />
              </button>
            ) : (
              <button className="cta" disabled={busy} onClick={() => ask(true)}>
                Finish mock
              </button>
            )}
          </div>
        </section>
        <aside className="box examMap" aria-label="Question map">
          <h2>Question map</h2>
          <progress
            max={plan.length}
            value={plan.length - unanswered}
            aria-label="Questions answered"
          />
          <strong>
            {plan.length - unanswered} answered · {unanswered} unanswered
          </strong>
          <div className="jumpGrid">
            {plan.map((p, i) => (
              <button
                key={p.id}
                aria-label={
                  "Question " +
                  (i + 1) +
                  ", " +
                  status(p) +
                  (p.flagged ? ", flagged" : "")
                }
                aria-disabled={busy}
                aria-current={index === i ? "step" : undefined}
                data-status={status(p)}
                onClick={() => send({ type: "go", index: i })}
              >
                {i + 1}
                {p.choice !== null ? (
                  <Check size={12} />
                ) : p.skipped ? (
                  <ChevronRight size={13} />
                ) : null}
                {p.flagged && (
                  <Flag className="tinyFlag" size={12} fill="currentColor" />
                )}
              </button>
            ))}
          </div>
          <div className="mapKey">
            <span>
              <Check size={15} />
              Answered
            </span>
            <span>
              <ChevronRight size={15} />
              Skipped
            </span>
            <span>
              <Flag size={14} />
              {flags} flagged
            </span>
          </div>
          <button className="quiet" disabled={busy} onClick={() => ask(true)}>
            Submit mock
          </button>
        </aside>
      </div>
      {confirming && (
        <Confirm
          unanswered={unanswered}
          flags={flags}
          busy={busy}
          cancel={() => ask(false)}
          submit={() => {
            ask(false);
            void send({ type: "submit" });
          }}
        />
      )}
    </div>
  );
}
