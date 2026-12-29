import { useRef, useState } from "react";
import { Search, ArrowRight, Timer, SearchX } from "lucide-react";
import { subjects, skills } from "../lib/content/skills";
import { coverageFor } from "../lib/coverage";
import { matchingTopics, lastMinute, recommend } from "../lib/discovery";
import type { State, Topic } from "../lib/practice";
import { Topics, type Start } from "./StudyModes";

export function Warmup({ state, start }: { state: State; start: Start }) {
  const list = lastMinute(state);
  if (!list.length) return null;
  return (
    <section className="warmup">
      <div>
        <span className="eyebrow row">
          <Timer size={16} />
          Last-minute practice
        </span>
        <h3>{list.map((id) => skills[id].name).join(" · ")}</h3>
        <p>
          From your review queue, misses first. Save fresh checks for Review.
        </p>
      </div>
      <button
        className="cta"
        onClick={() => start("Last-minute practice", list)}
      >
        Practise {list.length} {list.length === 1 ? "skill" : "skills"}
        <ArrowRight size={16} />
      </button>
    </section>
  );
}
export function Library({
  state,
  start,
  plan,
}: {
  state: State;
  start: Start;
  plan: readonly Topic[];
}) {
  const [query, search] = useState("");
  const [subject, filter] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const list = matchingTopics(query, subject);
  const { available, unseen } = coverageFor(state, list);
  const next = recommend(state, list);
  const broaden = !unseen && coverageFor(state).unseen > 0;
  function reset() {
    search("");
    filter("");
    input.current?.focus();
  }
  return (
    <section className="library">
      <Warmup state={state} start={start} />
      <section className="box catalogue">
        <div className="between">
          <div>
            <h2>Choose a topic</h2>
            <p>Try one question or start a three-question mix.</p>
          </div>
          <button className="cta" onClick={() => start("Daily mix", plan)}>
            Daily mix <ArrowRight size={17} />
          </button>
        </div>
        <div role="search" className="searchTools">
          <label>
            Search skills
            <span>
              <Search size={18} />
              <input
                type="search"
                ref={input}
                maxLength={80}
                value={query}
                onChange={(e) => search(e.target.value)}
                placeholder="Try TCP, OOP or ratios"
              />
            </span>
          </label>
          <label>
            Subject
            <select value={subject} onChange={(e) => filter(e.target.value)}>
              <option value="">All subjects</option>
              {Object.keys(subjects)
                .sort()
                .map((name) => (
                  <option key={name} value={name}>
                    {name} ·{" "}
                    {coverageFor(state, matchingTopics("", name)).unseen} unseen
                  </option>
                ))}
            </select>
          </label>
        </div>
        {next && (
          <section className="nextSkill">
            <div>
              <span className="eyebrow">{next.title}</span>
              <h3>{skills[next.topic].name}</h3>
              <p>{next.reason}</p>
            </div>
            <div className="nextActions">
              <button
                className="quiet row"
                onClick={() => start("Suggested practice", [next.topic])}
              >
                {next.repeat ? "Try a repeat" : "Try an unseen question"}
                <ArrowRight size={16} />
              </button>
              {broaden && (
                <button className="textLink" onClick={reset}>
                  Explore other subjects
                </button>
              )}
            </div>
          </section>
        )}
        <div className="between matches">
          <span role="status">
            {list.length} {list.length === 1 ? "skill" : "skills"} · {available}{" "}
            available · {unseen} unseen
          </span>
          {(query || subject) && (
            <button className="quiet" onClick={reset}>
              Clear filters
            </button>
          )}
        </div>
        {list.length ? (
          <Topics list={list} start={start} state={state} />
        ) : (
          <div className="empty">
            <SearchX size={32} />
            <h3>No matching skills</h3>
            <p>
              Try a shorter keyword, such as CN or JS, or clear your filters.
            </p>
          </div>
        )}
      </section>
    </section>
  );
}
