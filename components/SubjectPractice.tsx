import { useState } from "react";
import { levels } from "../lib/subjectBank";
import { form, formId, formSetup, drillId } from "../lib/forms";
import { preview } from "../lib/mock";
import type { StudyControls } from "./useStudy";
import type { Card } from "../lib/content/books";

export function SubjectPractice({
  book,
  study,
  all,
  group,
}: {
  book: import("../lib/forms").GradedBook;
  study: StudyControls;
  all: Card[];
  group: string;
}) {
  const [level, choose] = useState(0);
  const [pace, setPace] = useState(0);
  const [timed, time] = useState(false);
  const [topic, pick] = useState(-1);
  const list = all.filter((c) => !group || c.group === group);
  const id = topic < 0 ? formId(level, group, book) : drillId(topic, book);
  const setup = formSetup(id, timed);
  const plan = preview(study.state, setup);
  const [learn, learnTopic] = useState(all.indexOf(list[0]));
  const [depth, learnLevel] = useState(0);
  const current = all[learn];
  const exercise = form(drillId(all.indexOf(current), book))!.items[depth];
  const blocked = study.busy || study.stale || !!study.session;
  return (
    <section className="oopStart">
      <div className="bookTools">
        <label>
          Topic
          <select
            value={topic}
            onChange={(e) => {
              const next = Number(e.target.value);
              pick(next);
              if (next >= 0) learnTopic(next);
            }}
          >
            <option value={-1}>All {list.length} topics</option>
            {list.map((c) => (
              <option key={c.term} value={all.indexOf(c)}>
                {c.term}
              </option>
            ))}
          </select>
        </label>
        <label>
          Assessment timer
          <select
            value={timed ? "timed" : "off"}
            onChange={(e) => time(e.target.value === "timed")}
          >
            <option value="off">Untimed</option>
            <option value="timed">
              {formSetup(id, true).minutes} minutes total
            </option>
          </select>
        </label>
      </div>
      {topic < 0 ? (
        <div className="bookLevels">
          {levels.map((l, i) => {
            const slots = form(formId(i, group, book))!.items;
            return (
              <button
                key={l}
                aria-pressed={i === level}
                onClick={() => {
                  choose(i);
                  learnLevel(i);
                }}
              >
                <strong>{l}</strong>
                <small>
                  {
                    [
                      "Recognise the rule",
                      "Apply it to a case",
                      "Trace the interaction",
                      "Defend a design",
                    ][i]
                  }
                </small>
                <b>
                  {slots.filter((q) => !study.state.seen.includes(q.id)).length}{" "}
                  of {slots.length} unseen
                </b>
              </button>
            );
          })}
        </div>
      ) : (
        <h3>{all[topic].term} · One question at each level</h3>
      )}
      {study.busy && (
        <p role="status">Preparing questions and saving your place…</p>
      )}
      <div className="oopSummary">
        <span className="eyebrow">{book} · Original assessment</span>
        <h3 aria-live="polite">
          {setup.count} questions · {timed ? setup.minutes + " min" : "Untimed"}{" "}
          · {plan.repeats} previously seen
        </h3>
        <p>
          1 mark per correct answer. Wrong or blank answers earn 0. Blanks
          create no reviews. Solutions unlock on submission.{" "}
          {timed && "The clock runs while you’re away."}
        </p>
        {study.status !== "local" ? (
          <p>Enable browser storage to save and start assessments.</p>
        ) : study.session ? (
          <p>Resume or discard your saved set to start.</p>
        ) : (
          <button
            className="cta"
            disabled={blocked}
            onClick={() => study.beginMock(setup)}
          >
            Start {topic < 0 ? levels[level] : "topic"} assessment →
          </button>
        )}
        <small>
          Replaces your last mock report. Graded attempts stay in your history.
        </small>
      </div>
      <div className="oopLearn">
        <h3>Learn with hints</h3>
        <p>
          Try one graded question with two hints. Using help schedules a review.
        </p>
        <div className="bookTools">
          <label>
            Practice topic
            <select
              value={learn}
              onChange={(e) => learnTopic(Number(e.target.value))}
            >
              {list.map((c) => (
                <option key={c.term} value={all.indexOf(c)}>
                  {c.term}
                </option>
              ))}
            </select>
          </label>
          <label>
            Practice level
            <select
              value={depth}
              onChange={(e) => learnLevel(Number(e.target.value))}
            >
              {levels.map((l, i) => (
                <option key={l} value={i}>
                  {l}
                </option>
              ))}
            </select>
          </label>
          <label>
            Learning timer
            <select
              value={pace}
              onChange={(e) => setPace(Number(e.target.value))}
            >
              <option value="0">Untimed</option>
              <option value="60">60 seconds</option>
              <option value="90">90 seconds</option>
            </select>
          </label>
        </div>
        {pace > 0 && (
          <p>
            Keep going after time runs out. A late answer schedules a review.
          </p>
        )}
        <button
          className="quiet"
          disabled={blocked}
          onClick={() =>
            study.begin(
              book + " · " + current.term,
              [{ mode: "focused", itemId: exercise.id }],
              pace,
            )
          }
        >
          Practise {current.term} {pace ? pace + "s" : "untimed"} ·{" "}
          {study.state.seen.includes(exercise.id) ? "Repeat" : "Unseen"} →
        </button>
      </div>
    </section>
  );
}
