import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Leaf,
  RotateCcw,
  Star,
  Zap,
  Code2,
  Play,
} from "lucide-react";
import {
  topics,
  shiftDate,
  tracks,
  forecastDays,
  planFor,
  isTrack,
  type Track,
  type Topic,
  type State,
} from "../lib/practice";
import { goals } from "../lib/content/skills";
import { coverageFor } from "../lib/coverage";
import { skill, iconFor } from "../lib/questions";
import { Hills, Mascot } from "./Artwork";

export type Start = (title: string, list: readonly Topic[]) => void;
export function Topics({
  state,
  list,
  start,
}: {
  state?: State;
  list: readonly Topic[];
  start: Start;
}) {
  return (
    <div>
      {list.map((id) => {
        const Icon = iconFor(id);
        const stats = state ? coverageFor(state, [id]) : null;
        return (
          <button
            key={id}
            className="task"
            onClick={() => start(skill(id).subject, [id])}
          >
            <span className={"tile t" + topics.indexOf(id)}>
              <Icon size={20} />
            </span>
            <span>
              <strong>{skill(id).name}</strong>
              {stats ? (
                <>
                  <small className="skillGoal">{goals[id]}</small>
                  <span className="skillMeta">
                    <b>{skill(id).subject}</b>
                    <span>
                      {stats.unseen} unseen of {stats.available}
                    </span>
                  </span>
                </>
              ) : (
                <small>{skill(id).subject}</small>
              )}
            </span>
            <ChevronRight size={19} />
          </button>
        );
      })}
    </div>
  );
}
export function Recall({ start, first }: { start: Start; first: Topic }) {
  const [index, move] = useState(topics.indexOf(first));
  const [shown, show] = useState(false);
  const current = topics[index],
    s = skill(current);
  function flip(step: number) {
    move((index + topics.length + step) % topics.length);
    show(false);
  }
  return (
    <section className="grove recall">
      <Hills />
      <div className="deck">
        <div className="row eyebrow">
          <Leaf size={16} /> Spoken recall
        </div>
        <h1>One idea at a time.</h1>
        <select
          className="recallPicker"
          aria-label="Recall skill"
          value={index}
          onChange={(e) => {
            move(Number(e.target.value));
            show(false);
          }}
        >
          {topics.map((id, i) => (
            <option key={id} value={i}>
              {skill(id).subject} · {skill(id).name}
            </option>
          ))}
        </select>
        <article>
          <div className="between">
            <span>
              {s.subject} · {s.name}
            </span>
            <span>
              {index + 1} / {topics.length}
            </span>
          </div>
          <h2 aria-live="polite">{shown ? s.answer : s.say}</h2>
          <p>{shown ? s.rule : "Try answering out loud before you look."}</p>
          <button className="cta" onClick={() => show(!shown)}>
            {shown ? "Show question" : "Reveal answer"}
            <RotateCcw size={16} />
          </button>
          {shown && (
            <button
              className="row try"
              onClick={() => start("Recall follow-up", [current])}
            >
              Practise this topic <ArrowRight size={16} />
            </button>
          )}
        </article>
        <div className="between controls">
          <button aria-label="Previous card" onClick={() => flip(-1)}>
            <ArrowLeft />
          </button>
          <div className="row">
            {topics.map((id, i) => (
              <i className={i === index ? "active" : ""} key={id} />
            ))}
          </div>
          <button aria-label="Next card" onClick={() => flip(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
export function Sprints({ start }: { start: Start }) {
  return (
    <section className="sprint sprintPage">
      <div className="club">
        <div className="billboard">
          <div>
            <div className="row eyebrow">
              <Zap size={17} />
              Three questions
            </div>
            <h1>
              Beat the <em>blank.</em>
            </h1>
            <p>Warm up with percentages, then try binary search and SQL.</p>
            <button
              className="cta"
              onClick={() => start("Sprint", ["aptitude", "dsa", "sql"])}
            >
              Start a sprint <Play size={17} />
            </button>
          </div>
          <Mascot />
        </div>
        <h2>Pick a challenge</h2>
        <div className="challenges">
          {(["aptitude", "dsa", "sql"] as const).map((id, i) => {
            const Icon = [Zap, Code2, Star][i];
            return (
              <button key={id} onClick={() => start("Challenge", [id])}>
                <span className="between">
                  <Icon />
                  <ArrowRight />
                </span>
                <strong>
                  {["Quick maths", "Code workout", "SQL rescue"][i]}
                </strong>
                {skill(id).name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export function Planner({
  state,
  now,
  setTrack,
  start,
  recall,
}: {
  state: State;
  now: number;
  setTrack: (t: Track) => void;
  start: Start;
  recall: (id: Topic) => void;
}) {
  const [day, select] = useState(0);
  const week = Math.floor(day / 7) * 7;
  const end = Math.min(week + 7, forecastDays);
  const list = planFor(state, day, now);
  return (
    <section className="agenda planView">
      <div className="between planHead">
        <h1>Interview week</h1>
        <label>
          Practice target
          <select
            value={state.track}
            onChange={(e) => {
              const target = e.target.value;
              if (isTrack(target)) setTrack(target);
            }}
          >
            {Object.keys(tracks).map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      <p>
        Unofficial practice mix · Three skills a day. Due checks come first
        today. The next {forecastDays - 1} days cover every skill.
      </p>
      <div className="between planWeek">
        <strong aria-live="polite">
          Days {week + 1}–{end}
        </strong>
        <div className="row">
          <button
            className="quiet"
            aria-label="Previous week"
            disabled={!week}
            onClick={() => select(week - 7)}
          >
            <ArrowLeft size={16} />
            Previous
          </button>
          <button
            className="quiet"
            aria-label="Next week"
            disabled={end === forecastDays}
            onClick={() => select(end)}
          >
            Next
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
      <div className="week">
        {Array.from({ length: end - week }, (_, index) => {
          const i = week + index;
          const d = shiftDate(now, i);
          return (
            <button
              key={i}
              aria-label={d.toDateString()}
              aria-pressed={i === day}
              onClick={() => select(i)}
            >
              <span>
                {i === 0
                  ? "Today"
                  : d.toLocaleDateString("en", { weekday: "short" })}
              </span>
              <b>{d.getDate()}</b>
              <i />
            </button>
          );
        })}
      </div>
      <div className="planGrid">
        <section>
          <h2>
            {shiftDate(now, day).toLocaleDateString("en", {
              weekday: "long",
              month: "short",
              day: "numeric",
            })}
          </h2>
          <Topics list={list} start={start} />
        </section>
        <section className="blue">
          <div className="eyebrow">{state.track} practice</div>
          <h2>Three short exercises</h2>
          <p>Start with {skill(list[0]).name.toLowerCase()}.</p>
          <button
            className="cta"
            onClick={() => start("Planned practice", list)}
          >
            Start this set <ArrowRight size={16} />
          </button>
          <button className="row" onClick={() => recall(list[0])}>
            <BookOpen size={17} /> Revise first topic
          </button>
        </section>
      </div>
    </section>
  );
}
