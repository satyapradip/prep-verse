"use client";
import { useState, useRef } from "react";
import {
  ArrowRight,
  ArrowLeft,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  Code2,
  Database,
  Flame,
  Layers3,
  LayoutGrid,
  Lightbulb,
  ListChecks,
  Play,
  RotateCcw,
  Star,
  Target,
  Terminal,
  Trophy,
  X,
  Zap,
  Clock3,
  Leaf,
  GraduationCap,
  Braces,
  ChevronsLeftRight,
  BrainCircuit,
  BookMarked,
  NotebookPen,
} from "lucide-react";
import CountUp from "./CountUp";
import { Hills, Mascot, OrbitArt } from "./Artwork";
import { options, type Design } from "../app/options";
import raw from "../prototype/bank.js";

type Skill = {
  name: string;
  subject: string;
  rule: string;
  say: string;
  answer: string;
  hint: string;
  variants: [string, string, string[], number, string][];
};
const bank = raw as Skill[];
const icons = [Database, BrainCircuit, ChevronsLeftRight, Braces, Layers3];
const order = [0, 2, 1, 3, 4];
const agenda = [
  [1, 2, 0],
  [0, 3, 2],
  [2, 1, 4],
  [4, 0, 1],
  [3, 2, 0],
  [2, 0, 3],
  [1, 4, 3],
];
const label = (n: number) => String(n).padStart(2, "0");
function Logo() {
  return (
    <strong className="logo">
      <Layers3 size={29} strokeWidth={2.5} />
      Prepverse
    </strong>
  );
}
function Exercise({
  topic,
  next,
  split = false,
}: {
  topic: number;
  next: () => void;
  split?: boolean;
}) {
  const [chosen, choose] = useState<number>();
  const [hint, show] = useState(false);
  const [checked, check] = useState(false);
  const skill = bank[topic],
    [question, code, answers, key, why] = skill.variants[0];
  const Icon = icons[topic];
  return (
    <div className="exercise">
      <div className="prompt">
        <span className="row eyebrow">
          <Icon size={17} />
          {skill.subject} / {skill.name}
        </span>
        <h2>{question}</h2>
        {code && (
          <div className="editor">
            <div className="row">
              <Code2 size={16} /> {topic === 0 ? "report.sql" : "closure.js"}
            </div>
            <pre>
              {code.split("\n").map((line, i) => (
                <span className="line" key={i}>
                  <i>{i + 1}</i>
                  <code>
                    {line
                      .split(
                        /(LEFT JOIN|SELECT|COUNT|GROUP BY|FROM|ON|let|const)/g,
                      )
                      .map((part, j) => (j % 2 ? <b key={j}>{part}</b> : part))}
                  </code>
                </span>
              ))}
            </pre>
          </div>
        )}
        {split && (
          <div className="context">
            <strong>What to watch for</strong>
            <p>
              {
                [
                  "Which rows survive the join?",
                  "Does the base change?",
                  "Does each step shrink the range?",
                  "When is the variable read?",
                  "What can form a cycle?",
                ][topic]
              }
            </p>
          </div>
        )}
      </div>
      <div className="responses">
        <div className="eyebrow">Choose one answer</div>
        {answers.map((text, i) => (
          <button
            key={text}
            className="choice"
            aria-pressed={i === chosen}
            disabled={checked}
            onClick={() => choose(i)}
          >
            <span>{"ABCD"[i]}</span>
            {text}
            {checked && i === key && <Check size={19} />}
          </button>
        ))}
        <div aria-live="polite">
          {hint && !checked && <p>{skill.hint}</p>}
          {checked && (
            <p>
              <b>{chosen === key ? "Correct!" : "Try this approach."}</b> {why}
            </p>
          )}
        </div>
        <div className="between">
          <button
            className="row"
            onClick={() => show(!hint)}
            disabled={checked}
          >
            <Lightbulb size={17} />
            {hint ? "Hide hint" : "Get a hint"}
          </button>
          <button
            className="cta"
            disabled={!checked && chosen === undefined}
            onClick={() => (checked ? next() : check(true))}
          >
            {checked ? "Next" : "Check answer"} <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}
export default function Studio({ design }: { design: Design }) {
  const [topic, setTopic] = useState(0);
  const [shown, reveal] = useState(false);
  const [day, setDay] = useState(1);
  const [target, change] = useState("TCS");
  const [notes, setNotes] = useState(false);
  const [active, setActive] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const idx = options.findIndex((o) => o.id === design);
  const skill = bank[topic];
  const plan = agenda[day].map((n) => (target === "TCS" ? n : (n + 2) % 5));
  function open(n: number, asNote = false) {
    setTopic(n);
    setNotes(asNote);
    setActive(true);
    dialog.current?.showModal();
  }
  function move(n: number) {
    setTopic((n + 5) % 5);
    reveal(false);
  }
  const xp = (
    <span className="xp row">
      <Zap size={17} fill="currentColor" />
      <CountUp
        from={1200}
        to={1280}
        separator=","
        duration={0.55}
        suffix=" XP"
      />
    </span>
  );
  const tasks = (ids: number[]) =>
    ids.map((n, i) => {
      const Icon = icons[n];
      return (
        <button key={n} className="task" onClick={() => open(n)}>
          <span className={"tile t" + n}>
            <Icon size={21} />
          </span>
          <span>
            <strong>{bank[n].name}</strong>
            <small>
              {bank[n].subject} · {["Practice", "Revision", "Quick check"][i]}
            </small>
          </span>
          <small>{[7, 5, 3][i]} min</small>
          <ChevronRight size={18} />
        </button>
      );
    });
  return (
    <div className={"studio " + design}>
      <nav className="switch" aria-label="Design comparison">
        <a href="/designs/" aria-label="All designs">
          <LayoutGrid size={15} />
          <span>All designs</span>
        </a>
        {options.map((o, i) => (
          <a
            key={o.id}
            href={"/" + o.id + "/"}
            aria-current={idx === i ? "page" : undefined}
          >
            {"ABCDE"[i]}
            <span>{o.name}</span>
          </a>
        ))}
        <small>Sample data</small>
      </nav>
      {design === "orbit" && (
        <div className="dashboard">
          <aside>
            <Logo />
            <div className="side">
              <strong className="row">
                <LayoutGrid />
                Overview
              </strong>
              <button onClick={() => open(0)}>
                <Target />
                Practice
              </button>
              <button onClick={() => open(2)}>
                <Code2 />
                Coding
              </button>
              <button onClick={() => open(3, true)}>
                <BookMarked />
                Quick notes
              </button>
              <button onClick={() => open(4)}>
                <RotateCcw />
                Review
              </button>
            </div>
            <div className="profile row">
              <b>S</b>
              <div>
                Satya<small>Student</small>
              </div>
            </div>
          </aside>
          <main>
            <header className="between">
              <div>
                <h1>Welcome back, Satya</h1>
                <p>Let’s pick up where you left off.</p>
              </div>
              {xp}
            </header>
            <div className="orbitGrid">
              <section className="banner">
                <OrbitArt />
                <div>
                  <div className="eyebrow row">
                    <Zap size={16} /> Daily practice
                  </div>
                  <h2>Your next 15 minutes</h2>
                  <p>3 exercises across SQL, DSA and aptitude</p>
                  <button className="cta" onClick={() => open(0)}>
                    Start practice <ArrowRight size={18} />
                  </button>
                </div>
              </section>
              <section className="panel">
                <div className="between">
                  <h3>Weekly activity</h3>
                  <Flame color="#f36d3a" fill="#ffb061" />
                </div>
                <div className="metric">
                  <CountUp to={84} duration={0.65} />{" "}
                  <small>min this week</small>
                </div>
                <div className="bars">
                  {[10, 16, 8, 22, 12, 16, 0].map((n, i) => (
                    <div key={i} title={n + " minutes"}>
                      <div>
                        <i style={{ height: n * 4 }} />
                      </div>
                      {"MTWTFSS"[i]}
                    </div>
                  ))}
                </div>
              </section>
              <section className="panel">
                <div className="between">
                  <h3>Today’s plan</h3>
                  <small>3 activities</small>
                </div>
                {tasks([0, 2, 1])}
              </section>
              <section className="panel">
                <h3>Needs practice</h3>
                <p>Recent accuracy by topic</p>
                {[4, 3, 0].map((n, i) => (
                  <button key={n} className="weak" onClick={() => open(n)}>
                    <span className="between">
                      {bank[n].subject}
                      <b>{[40, 55, 65][i]}%</b>
                    </span>
                    <span>
                      <i style={{ width: [40, 55, 65][i] + "%" }} />
                    </span>
                  </button>
                ))}
              </section>
            </div>
          </main>
        </div>
      )}
      {design === "console" && (
        <main className="shell">
          <header className="between">
            <Logo />
            <div className="row">
              <Terminal size={18} /> Practice lab
            </div>
            <button className="row" onClick={() => open(topic, true)}>
              <NotebookPen size={16} /> Notes
            </button>
          </header>
          <div className="between labHeading">
            <h1>Code tracing</h1>
            <span className="row">
              <Clock3 size={16} /> Untimed
            </span>
          </div>
          <div className="tabs">
            {[0, 3].map((n) => (
              <button
                key={n}
                onClick={() => move(n)}
                aria-pressed={topic === n}
              >
                {bank[n].subject}
              </button>
            ))}
          </div>
          <Exercise
            key={topic}
            topic={topic}
            split
            next={() => move(topic === 0 ? 3 : 0)}
          />
        </main>
      )}
      {design === "grove" && (
        <>
          <Hills />
          <main className="groveMain">
            <header className="between">
              <Logo />
              <button className="row" onClick={() => open(topic, true)}>
                <BookOpen size={17} />
                Open notes
              </button>
            </header>
            <section className="deck">
              <div className="row eyebrow">
                <Leaf size={16} />
                Daily recall
              </div>
              <h1>One idea at a time.</h1>
              <article>
                <div className="between">
                  <span>
                    {skill.subject} · {skill.name}
                  </span>
                  <span>{label(topic + 1)} / 05</span>
                </div>
                <h2>{shown ? skill.answer : skill.say}</h2>
                <p>
                  {shown
                    ? "Compare this with your explanation."
                    : "Try answering out loud before you look."}
                </p>
                <button className="cta" onClick={() => reveal(!shown)}>
                  {shown ? "Show question" : "Reveal answer"}
                  <RotateCcw size={17} />
                </button>
              </article>
              <div className="between controls">
                <button
                  onClick={() => move(topic - 1)}
                  aria-label="Previous card"
                >
                  <ArrowLeft />
                </button>
                <div className="row">
                  {bank.map((s, i) => (
                    <i
                      key={s.subject}
                      className={topic === i ? "active" : ""}
                    />
                  ))}
                </div>
                <button onClick={() => move(topic + 1)} aria-label="Next card">
                  <ArrowRight />
                </button>
              </div>
            </section>
          </main>
        </>
      )}
      {design === "sprint" && (
        <main className="club">
          <header className="between">
            <Logo />
            <div className="row">
              {xp}
              <span className="row">
                <Flame fill="#ff672d" /> 6 days
              </span>
            </div>
          </header>
          <section className="billboard">
            <div>
              <div className="eyebrow row">
                <Trophy size={18} /> Daily challenge
              </div>
              <h1>
                Beat the <em>blank.</em>
              </h1>
              <p>One warm-up. Two challenges. A little more confidence.</p>
              <button className="cta" onClick={() => open(1)}>
                Start a sprint <Play size={16} fill="currentColor" />
              </button>
            </div>
            <Mascot />
          </section>
          <h2>Pick a challenge</h2>
          <div className="challenges">
            {[1, 2, 0].map((n, i) => {
              const Icon = [Zap, Code2, Star][i];
              return (
                <button key={n} onClick={() => open(n)}>
                  <span className="between">
                    <Icon size={30} />
                    <ArrowRight />
                  </span>
                  <strong>
                    {["Quick maths", "Code workout", "SQL rescue"][i]}
                  </strong>
                  <span>{bank[n].name}</span>
                </button>
              );
            })}
          </div>
        </main>
      )}
      {design === "agenda" && (
        <main className="planner">
          <header className="between">
            <Logo />
            <button className="row" onClick={() => open(plan[0], true)}>
              <BookOpen size={18} />
              Revision sheet
            </button>
          </header>
          <div className="between planHead">
            <div>
              <span className="eyebrow row">
                <CalendarDays size={16} />
                Placement prep
              </span>
              <h1>Interview week</h1>
            </div>
            <label>
              Target company
              <select value={target} onChange={(e) => change(e.target.value)}>
                <option>TCS</option>
                <option>Amazon</option>
              </select>
            </label>
          </div>
          <div className="week">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
              (name, i) => (
                <button
                  aria-pressed={day === i}
                  onClick={() => setDay(i)}
                  key={name}
                >
                  <span>{name}</span>
                  <b>{14 + i}</b>
                  <i />
                </button>
              ),
            )}
          </div>
          <div className="planGrid">
            <section>
              <div className="between">
                <h2>
                  {
                    [
                      "Monday",
                      "Tuesday",
                      "Wednesday",
                      "Thursday",
                      "Friday",
                      "Saturday",
                      "Sunday",
                    ][day]
                  }
                  ’s sessions
                </h2>
                <span className="row">
                  <Clock3 size={16} />
                  15 minutes
                </span>
              </div>
              {tasks(plan)}
            </section>
            <section className="blue">
              <div className="row eyebrow">
                <GraduationCap size={21} /> {target} practice
              </div>
              <h2>{target === "TCS" ? "Placement warm-up" : "SDE warm-up"}</h2>
              <p>
                Start with {bank[plan[0]].name.toLowerCase()}, then revisit{" "}
                {bank[plan[1]].name.toLowerCase()}.
              </p>
              <button className="cta" onClick={() => open(plan[0])}>
                Begin session <ArrowRight size={17} />
              </button>
              <small>Sample plan · Unofficial</small>
            </section>
          </div>
        </main>
      )}
      <dialog
        ref={dialog}
        onClose={() => setActive(false)}
        aria-label={notes ? "Quick notes" : "Exercise"}
      >
        <div className="between">
          <b className="row">
            <ListChecks size={18} />
            {notes ? "Quick notes" : "Practice"}
          </b>
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        {active &&
          (notes ? (
            <div className="note">
              <h2>{skill.name}</h2>
              <p>{skill.rule}</p>
              <button
                className="cta"
                onClick={() =>
                  design === "console"
                    ? dialog.current?.close()
                    : setNotes(false)
                }
              >
                Try it <ArrowRight size={17} />
              </button>
            </div>
          ) : (
            <Exercise
              topic={topic}
              key={topic}
              next={() => {
                const ids =
                  design === "agenda"
                    ? plan
                    : design === "sprint"
                      ? [1, 2, 0]
                      : order;
                move(ids[(ids.indexOf(topic) + 1) % ids.length]);
              }}
            />
          ))}
      </dialog>
    </div>
  );
}
