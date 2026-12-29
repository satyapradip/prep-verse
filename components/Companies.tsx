import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Search,
  Code2,
  GraduationCap,
  Laptop,
  BriefcaseBusiness,
  BrainCircuit,
  ChevronRight,
  BookOpen,
  Mic,
  Timer,
} from "lucide-react";
import {
  evidenceLabels,
  pageSize,
  pageRows,
  pathById,
  edition,
  paths,
  searchPaths,
  timeline,
  type Path,
  type Source,
  type Rehearsal,
} from "../lib/companies";
import {
  recipes,
  companySetup,
  type Recipe,
  type Company,
} from "../lib/recipes";
import { preview } from "../lib/mock";
import { recommend } from "../lib/discovery";
import { coverageFor } from "../lib/coverage";
import { skills } from "../lib/content/skills";
import type { StudyControls } from "./useStudy";

const icons = {
  tcs: GraduationCap,
  ion: BrainCircuit,
  infy: Code2,
  amazon: BriefcaseBusiness,
  posthog: Laptop,
};
const categories = [...new Set(paths.map((p) => p.category))];
function pool(p: Path) {
  return [...new Set(p.rounds.flatMap((id) => [...recipes[id].topics]))];
}
function Reference({ source: s, now }: { source: Source; now: number }) {
  const old = now - Date.parse(s.checked) > 90 * 86400000;
  return (
    <div className="reference">
      <strong>{evidenceLabels[s.kind]}</strong>
      <p>{s.note}</p>
      {s.kind === "paper" && <p>{s.useEvidence}</p>}
      <small>
        Checked {s.checked}
        {old ? " · Recheck before relying on this guide" : ""}
      </small>
      <a
        href={s.url}
        target="_blank"
        rel="noopener noreferrer"
        referrerPolicy="no-referrer"
      >
        {new URL(s.url).hostname.replace(/^www\./, "")}{" "}
        <ArrowUpRight size={15} />
        <span className="srOnly">
          {" "}
          {s.year} {s.note} (opens in a new tab)
        </span>
      </a>
    </div>
  );
}
function History({ path, now }: { path: Path; now: number }) {
  const [years, range] = useState<5 | 10>(5);
  const rows = timeline(path, years);
  return (
    <section className="box archive">
      <div className="between">
        <h3>Sources & history</h3>
        <select
          aria-label="History window"
          value={years}
          onChange={(e) => range(e.target.value === "5" ? 5 : 10)}
        >
          {[5, 10].map((n) => (
            <option value={n} key={n}>
              {n} years · {edition - n + 1}–{edition}
            </option>
          ))}
        </select>
      </div>
      <p>
        Years refer to the event or published sample. A sample shows the style
        of a task. Only a publisher-confirmed exam can be a verified previous
        paper. Gaps reflect our records. Publisher links open online in a new
        tab.
      </p>
      {path.sources
        .filter((s) => s.year === null)
        .map((s) => (
          <div className="yearRow" key={s.kind + s.url}>
            <b>Undated</b>
            <Reference source={s} now={now} />
          </div>
        ))}
      {rows.map((row) => (
        <div className="yearRow" key={row.year}>
          <b>{row.year}</b>
          <div>
            {row.sources.map((s) => (
              <Reference key={s.url + s.kind} source={s} now={now} />
            ))}
            {!row.hasPaper && <small>No verified paper found</small>}
          </div>
        </div>
      ))}
    </section>
  );
}
function Exercise({ exercise: e }: { exercise: Rehearsal }) {
  const [ticks, mark] = useState<string[]>([]);
  return (
    <article className="box rehearsal">
      <h3>{e.title}</h3>
      <p>{e.prompt}</p>
      <details>
        <summary>Check your answer</summary>
        {e.checks.map((c) => (
          <label key={c}>
            <input
              type="checkbox"
              checked={ticks.includes(c)}
              onChange={(event) =>
                mark(
                  event.target.checked
                    ? [...ticks, c]
                    : ticks.filter((x) => x !== c),
                )
              }
            />
            {c}
          </label>
        ))}
        <div className="model">
          <strong>One approach</strong>
          <p>{e.solution}</p>
        </div>
        <div className="between">
          <small role="status">
            {ticks.length === e.checks.length
              ? "Try explaining it again without notes."
              : e.checks.length - ticks.length === 1
                ? "1 point to revisit"
                : e.checks.length - ticks.length + " points to revisit"}
          </small>
          <button
            className="textLink"
            onClick={() => mark([])}
            disabled={!ticks.length}
          >
            Reset checklist
          </button>
        </div>
      </details>
    </article>
  );
}
function Drill({ id, study }: { id: Recipe; study: StudyControls }) {
  const [timed, setTimed] = useState(false);
  const setup = companySetup(id, timed),
    r = recipes[id];
  const plan = preview(study.state, setup);
  const disabled = study.busy || study.stale || !!study.session;
  return (
    <article className="box drill">
      <h3>{r.name}</h3>
      <p>
        {r.topics.length} questions · {plan.repeats} repeats · {plan.unseen}{" "}
        unseen in pool
      </p>
      <ul>
        {r.topics.map((t) => (
          <li key={t}>
            <span>{skills[t].name}</span>
            <small>{coverageFor(study.state, [t]).unseen} unseen</small>
          </li>
        ))}
      </ul>
      <div className="between">
        <label className="row">
          <Timer size={18} />
          <select
            aria-label={r.name + " timer"}
            value={timed ? "timed" : "free"}
            onChange={(e) => setTimed(e.target.value === "timed")}
          >
            <option value="free">Untimed</option>
            <option value="timed">{r.minutes} min total</option>
          </select>
        </label>
        <button
          className="cta"
          aria-label={"Start " + r.name}
          disabled={disabled || study.status !== "local"}
          onClick={() => study.beginMock(setup)}
        >
          Start mock <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );
}
const modes = ["Mocks", "Rehearse", "History"] as const;
export function Companies({
  current,
  choose,
  study,
  now,
}: {
  current: Company | null;
  choose: (c: Company | null) => void;
  study: StudyControls;
  now: number;
}) {
  const [query, search] = useState(""),
    [category, filter] = useState("");
  const [page, move] = useState(0);
  const [mode, setMode] = useState<(typeof modes)[number]>("Mocks");
  const head = useRef<HTMLHeadingElement>(null),
    input = useRef<HTMLInputElement>(null);
  const selected = current ? pathById.get(current) : undefined;
  const matches = selected ? [] : searchPaths(query, category);
  function focus() {
    requestAnimationFrame(() => {
      head.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    });
  }
  function open(id: Company | null) {
    choose(id);
    setMode("Mocks");
    focus();
  }
  if (!selected)
    return (
      <section className="companies">
        <div className="box directory">
          <h2 tabIndex={-1} ref={head}>
            Find your placement path
          </h2>
          <p>
            Choose a mock, talk through a task or check the original sources.
          </p>
          <div role="search" className="searchTools">
            <label>
              Search companies
              <span>
                <Search size={18} />
                <input
                  type="search"
                  ref={input}
                  maxLength={80}
                  placeholder="Try TCS, Amazon or coding"
                  value={query}
                  onChange={(e) => {
                    search(e.target.value);
                    move(0);
                  }}
                />
              </span>
            </label>
            <label>
              Path type
              <select
                value={category}
                onChange={(e) => {
                  filter(e.target.value);
                  move(0);
                }}
              >
                <option value="">All types</option>
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="between matchCount">
            <small role="status">
              {matches.length} {matches.length === 1 ? "path" : "paths"} ·
              Independent practice
            </small>
            {(category || query) && (
              <button
                className="textLink"
                onClick={() => {
                  search("");
                  filter("");
                  move(0);
                  input.current?.focus();
                }}
              >
                Clear filters
              </button>
            )}
          </div>
          {matches.length === 0 ? (
            <p>No matching paths. Try an employer name or clear the filters.</p>
          ) : (
            <div className="pathGrid">
              {pageRows(matches, page).map((p) => {
                const Icon = icons[p.id],
                  counts = coverageFor(study.state, pool(p));
                return (
                  <button
                    className="pathCard"
                    key={p.id}
                    onClick={() => open(p.id)}
                  >
                    <span className={"emblem " + p.id}>
                      <Icon size={24} />
                    </span>
                    <span>
                      <small>{p.category}</small>
                      <strong>{p.name}</strong>
                      <span>{p.role}</span>
                      <small>
                        {counts.unseen} of {counts.available} unseen ·{" "}
                        {p.exercises.length} rehearsals
                      </small>
                    </span>
                    <ChevronRight size={20} />
                  </button>
                );
              })}
            </div>
          )}
          {matches.length > pageSize && (
            <div className="between">
              <button
                disabled={!page}
                onClick={() => {
                  move(page - 1);
                  focus();
                }}
              >
                Previous
              </button>
              <span>Page {page + 1}</span>
              <button
                disabled={(page + 1) * pageSize >= matches.length}
                onClick={() => {
                  move(page + 1);
                  focus();
                }}
              >
                Next
              </button>
            </div>
          )}
        </div>
        <p className="context">
          Prepverse originals draw from shared skills. No employer affiliation.
          Check your invitation for the applicable rounds and eligibility.
        </p>
      </section>
    );
  const next = recommend(study.state, pool(selected))!;
  const src = selected.sources[0];
  return (
    <section className="companies">
      <button className="row textLink" onClick={() => open(null)}>
        <ArrowLeft size={16} />
        All companies
      </button>
      <div className="pathHero">
        <small>
          {selected.category} · {selected.region} · {selected.role}
        </small>
        <h2 ref={head} tabIndex={-1}>
          {selected.name}
        </h2>
        <p>{selected.cohort}</p>
        <p>{selected.brief}</p>
        {now - Date.parse(src.checked) > 90 * 86400000 && (
          <p>Check the publisher for updates before using this guide.</p>
        )}
        <a
          href={src.url}
          target="_blank"
          rel="noopener noreferrer"
          referrerPolicy="no-referrer"
        >
          {evidenceLabels[src.kind]} · Checked {src.checked}{" "}
          <ArrowUpRight size={16} />{" "}
          <span className="srOnly">Open publisher online in a new tab</span>
        </a>
      </div>
      <div className="pathModes" role="group" aria-label="Path sections">
        {modes.map((m, i) => {
          const Icon = [GraduationCap, Mic, BookOpen][i];
          return (
            <button
              key={m}
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
            >
              <Icon size={17} />
              {m}
            </button>
          );
        })}
      </div>
      {mode === "History" ? (
        <History path={selected} now={now} />
      ) : mode === "Rehearse" ? (
        <>
          <p>
            Prepverse originals · Respond aloud, then open each checklist. No
            recording, grades or XP. Checks clear when you leave this view.
          </p>
          {selected.exercises.map((e) => (
            <Exercise exercise={e} key={e.title} />
          ))}
        </>
      ) : (
        <div className="pathPractice">
          <div>
            <p>
              <strong>Prepverse originals</strong> · One point per correct
              answer. No penalty for mistakes or blanks. Timers apply to the
              whole round.
            </p>
            {study.session && <p>Resume or discard your saved set first.</p>}
            {study.status !== "local" && (
              <p>
                Mocks need local storage. You can still rehearse and try single
                questions.
              </p>
            )}
            {selected.rounds.map((id) => (
              <Drill key={id} id={id} study={study} />
            ))}
          </div>
          <aside>
            <div className="model">
              <span className="eyebrow">{next.title}</span>
              <h3>{skills[next.topic].name}</h3>
              <p>{next.reason}</p>
              <button
                className="quiet row"
                disabled={!!study.session || study.busy || study.stale}
                onClick={() =>
                  study.begin(
                    "Company practice",
                    [{ topic: next.topic, mode: "practice" }],
                    0,
                  )
                }
              >
                {next.repeat ? "Repeat untimed" : "Try one untimed"}
                <ArrowRight size={15} />
              </button>
            </div>
            <h3>What’s missing?</h3>
            <p>{selected.gap}</p>
            <p>
              These are independent exercises. Check the History section and
              your invitation before preparing for a drive.
            </p>
          </aside>
        </div>
      )}
    </section>
  );
}
