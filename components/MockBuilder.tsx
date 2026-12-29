import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardList,
  Code2,
  SlidersHorizontal,
  GraduationCap,
  Timer,
  LockKeyhole,
} from "lucide-react";
import {
  preset,
  presets,
  preview,
  maxQuestions,
  maxMinutes,
  type Preset,
} from "../lib/mock";
import { coverageFor } from "../lib/coverage";
import {
  subjects,
  skills,
  topics,
  goals,
  type Subject,
} from "../lib/content/skills";
import type { StudyControls } from "./useStudy";

export function MockEntry({
  study,
  open,
}: {
  study: StudyControls;
  open: () => void;
}) {
  return (
    <div className="mockEntry">
      <div className="row">
        <span className="mockIcon">
          <ClipboardList size={24} />
        </span>
        <div>
          <h2>Mock assessment</h2>
          <small>Choose subjects and pace. Get feedback at the end.</small>
        </div>
      </div>
      <div className="row">
        {study.mock?.submitted && !study.session && (
          <button className="quiet" onClick={() => study.displayMock(true)}>
            Last report
          </button>
        )}
        <button
          className="cta"
          disabled={!!study.session || study.stale || study.busy}
          onClick={open}
        >
          Build a mock <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}
const formats = [
  ["placement", GraduationCap, "Quantitative and CS fundamentals"],
  ["backend", Code2, "Data, Java and system concepts"],
  ["custom", SlidersHorizontal, "Pick your own subjects"],
] as const;

export function MockBuilder({
  study,
  back,
}: {
  study: StudyControls;
  back: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
    window.scrollTo(0, 0);
  }, []);
  const [setup, set] = useState(() => preset("placement"));
  const [timed, limit] = useState(false);
  const [minutes, duration] = useState("10");
  const config = { ...setup, minutes: timed ? Number(minutes) : 0 };
  const invalid =
    timed &&
    (!Number.isInteger(config.minutes) ||
      config.minutes < 1 ||
      config.minutes > maxMinutes);
  const { selected, available, unseen, repeats, coverage } = preview(
    study.state,
    config,
  );
  const length = selected.length;
  const blocked =
    study.status !== "local" || study.stale || study.busy || !!study.session;
  const switchMode = (id: Preset) => set(preset(id));
  function toggle(subject: Subject) {
    const list = setup.subjects;
    set({
      ...setup,
      preset: "custom",
      subjects: list.includes(subject)
        ? list.filter((s) => s !== subject)
        : [...list, subject],
    });
  }
  return (
    <div className="mockFrame">
      <div className="mockTop">
        <button className="row" onClick={back}>
          <ArrowLeft size={18} />
          Back to Sprints
        </button>
        <span className="eyebrow">Unofficial practice</span>
      </div>
      <h1 ref={heading} tabIndex={-1}>
        Build a mock
      </h1>
      <p className="mockLead">
        One round, your pace. Try it without notes. Hints and solutions stay
        hidden until submission.
      </p>
      <div className="mockSplit">
        <div className="box mockForm">
          <fieldset>
            <legend>Choose a starting point</legend>
            <div className="presetGrid">
              {formats.map(([id, Icon, caption]) => (
                <button
                  key={id}
                  aria-pressed={id === setup.preset}
                  onClick={() => switchMode(id)}
                >
                  <Icon size={22} />
                  <strong>{presets[id].name}</strong>
                  <small>{caption}</small>
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Subjects</legend>
            <div className="subjectPills">
              {(Object.keys(subjects) as Subject[]).map((subject) => {
                const selected = setup.subjects.includes(subject);
                return (
                  <button
                    key={subject}
                    aria-pressed={selected}
                    onClick={() => toggle(subject)}
                  >
                    {selected && <Check size={16} />}
                    {subject}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <div className="mockFields">
            <label>
              Questions
              <select
                value={setup.count}
                onChange={(e) =>
                  set({ ...setup, count: Number(e.target.value) })
                }
              >
                {Array.from({ length: maxQuestions }, (_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Round timer
              <select
                value={timed ? "timed" : "off"}
                onChange={(e) => limit(e.target.value === "timed")}
              >
                <option value="off">Untimed</option>
                <option value="timed">Set total time</option>
              </select>
            </label>
            {timed && (
              <label>
                Minutes
                <input
                  type="number"
                  min="1"
                  max={maxMinutes}
                  value={minutes}
                  aria-invalid={invalid}
                  onChange={(e) => duration(e.target.value)}
                />
              </label>
            )}
          </div>
          {invalid && (
            <p role="alert">
              Enter a whole number from 1 to {maxMinutes} minutes.
            </p>
          )}
        </div>
        <aside className="box mockTicket">
          <div className="ticketHead">
            <div className="eyebrow row">
              <ClipboardList size={18} />
              Round preview
            </div>
            <h2>{presets[setup.preset].name}</h2>
            <span className="row">
              <Timer size={16} />
              {timed
                ? invalid
                  ? "Choose a duration"
                  : minutes + " min total"
                : "Untimed"}
            </span>
          </div>
          <div className="ticketBody">
            <div role="status">
              <div className="ticketCount">
                <b>{length}</b> {length === 1 ? "question" : "questions"} ·{" "}
                {repeats} {repeats === 1 ? "repeat" : "repeats"}
              </div>
              <p>
                {available} available · {unseen} unseen
              </p>
              {available > 0 && !unseen && (
                <p className="mockNotice">
                  You’ve seen this pool. Add subjects for more variety or
                  revisit earlier questions.
                </p>
              )}
              {!setup.subjects.length ? (
                <p className="mockNotice">Choose at least one subject.</p>
              ) : !invalid && length < setup.count ? (
                <p className="mockNotice">
                  Only {length} fit. Start this shorter round or add subjects.
                </p>
              ) : null}
              {length > 0 && (
                <>
                  <strong>In this round</strong>
                  <p>{coverage.join(" · ")}</p>
                  {coverage.length < setup.subjects.length && (
                    <p className="mockNotice">
                      Outside this round ·{" "}
                      {setup.subjects
                        .filter((s) => !coverage.includes(s))
                        .join(", ")}
                      . Unseen questions come first. Increase the length or
                      narrow your selection.
                    </p>
                  )}
                  {timed && (
                    <p>
                      About {Math.round((config.minutes * 60) / length)} seconds
                      per question.
                    </p>
                  )}
                </>
              )}
            </div>
            {!!available && (
              <details className="skillPreview">
                <summary>Subjects &amp; learning goals</summary>
                {setup.subjects.map((subject) => {
                  const list = topics.filter(
                    (t) => skills[t].subject === subject,
                  );
                  const stats = coverageFor(study.state, list);
                  return (
                    <div key={subject}>
                      <strong>
                        {subject} · {stats.unseen} unseen of {stats.available}
                      </strong>
                      {list.map((t) => (
                        <small key={t}>
                          <b>{skills[t].name}</b> ·{" "}
                          {coverageFor(study.state, [t]).unseen} unseen
                          <br />
                          {goals[t]}
                        </small>
                      ))}
                    </div>
                  );
                })}
              </details>
            )}
            <p>
              Skip, flag and return before submitting. Blanks earn no points and
              create no reviews. Submitting marks every question seen.
            </p>
            {timed && (
              <p className="mockNotice">
                You can hide the timer. The clock keeps running when you leave.
                At zero, saved answers submit automatically.
              </p>
            )}
            <button
              className="cta"
              disabled={blocked || !length || invalid}
              onClick={() => study.beginMock(config)}
            >
              Start mock <ArrowRight size={17} />
            </button>
            {study.status !== "local" && (
              <p role="alert">Enable browser storage to save a mock safely.</p>
            )}
            {study.session && (
              <p>Resume or discard the saved set above first.</p>
            )}
            <small>
              <LockKeyhole size={14} /> Saved here only. Clearing browser data
              or closing a private window can erase progress. Download or update
              the pack in Offline &amp; backup before going offline.
            </small>
            {study.mock && (
              <small>
                Starting replaces your last report. Your graded attempts stay in
                history.
              </small>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
