"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  BookOpen,
  CalendarDays,
  CircleCheck,
  Code2,
  HardDrive,
  Layers3,
  LayoutDashboard,
  Lightbulb,
  RotateCcw,
  Target,
  Timer,
  Trophy,
  Zap,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import { form } from "../lib/forms";
import { Subjects, type Selection } from "../components/Subjects";
import { CodeLab } from "../components/CodeLab";
import { Diagnostic, Revision } from "../components/Diagnostic";
import { Companies } from "../components/Companies";
import { recipes, type Company } from "../lib/recipes";
import { OrbitArt, Hills, Mascot } from "../components/Artwork";
import {
  Planner,
  Recall,
  Sprints,
  Topics,
  type Start,
} from "../components/StudyModes";
import { useStudy } from "../components/useStudy";
import { challengePath, guidePath } from "../lib/share";
import { Continuity, Device } from "../components/Continuity";
import { Library, Warmup } from "../components/Library";
import { MockBuilder, MockEntry } from "../components/MockBuilder";
import { MockRound } from "../components/MockRound";
import { MockReport } from "../components/MockReport";
import Round from "../components/Round";
import CountUp from "../components/CountUp";
import {
  reviewQueue,
  planFor,
  xp,
  onDay,
  result,
  shiftDate,
  topics,
  dayMs,
  independent,
  type Topic,
} from "../lib/practice";
import { coverageFor } from "../lib/coverage";
import { skill } from "../lib/questions";

const sections = [
  ["Today", LayoutDashboard],
  ["Practice", Target],
  ["Code lab", Code2],
  ["Recall", BookOpen],
  ["Sprints", Trophy],
  ["Companies", Building2],
  ["Planner", CalendarDays],
  ["Review", RotateCcw],
  ["Notes", Lightbulb],
] as const;
type Section = (typeof sections)[number][0];
export default function Workspace() {
  const study = useStudy();
  const { state, status, reset, begin, target } = study;
  const round = study.active ? (study.finished ?? study.session) : null;
  const [now, setNow] = useState(0);
  const [section, select] = useState<Section>("Today");
  const [selection, setSelection] = useState<Selection>({
    book: "OOP",
    group: "",
  });
  const [books, openBooks] = useState(false);
  const [company, chooseCompany] = useState<Company | null>(null);
  const [revising, setRevising] = useState(false);
  const [building, build] = useState(false);
  const [first, setFirst] = useState<Topic>("sql");
  const [seconds, pace] = useState(0);
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    if (
      [
        "#dbms",
        "#dbms-notes",
        "#os",
        "#os-notes",
        "#python",
        "#python-notes",
        "#java",
        "#java-notes",
        "#networks",
        "#networks-notes",
      ].includes(location.hash)
    ) {
      setSelection({
        book: location.hash.startsWith("#python")
          ? "Python"
          : location.hash.startsWith("#java")
            ? "Java"
            : location.hash.startsWith("#networks")
              ? "Networks"
              : location.hash.startsWith("#os")
                ? "OS"
                : "DBMS",
        group: "",
      });
      select(location.hash.endsWith("-notes") ? "Notes" : "Practice");
      openBooks(true);
    }
    if (location.hash === "#sets" || location.hash === "#notes") {
      select(location.hash === "#sets" ? "Practice" : "Notes");
      openBooks(true);
    }
    if (location.hash === "#code") select("Code lab");
    if (location.hash === "#mock") {
      select("Sprints");
      build(true);
    }
    if (location.hash === "#diagnostic") select("Sprints");
    if (location.hash === "#revision") {
      select("Planner");
      setRevising(true);
    }
    if (location.hash === "#companies") select("Companies");
    if (location.hash === "#review") select("Review");
    if (location.hash === "#practice") select("Practice");
    setNow(Date.now());
    const tick = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(tick);
  }, []);
  const inSet = !!(study.draft || study.session || study.showMock);
  useEffect(() => {
    if (!inSet) return;
    build(false);
    if (location.hash === "#mock") history.replaceState(null, "", "/");
  }, [inSet]);
  function revision() {
    study.displayMock(false);
    navigate("Planner", true);
  }
  function navigate(to: Section, showPlan = false) {
    openBooks(false);
    setRevising(showPlan);
    if (
      location.hash === "#python" ||
      location.hash === "#python-notes" ||
      location.hash === "#java" ||
      location.hash === "#java-notes" ||
      location.hash === "#networks" ||
      location.hash === "#networks-notes" ||
      location.hash === "#os" ||
      location.hash === "#os-notes" ||
      location.hash === "#dbms" ||
      location.hash === "#dbms-notes" ||
      location.hash === "#sets" ||
      location.hash === "#notes" ||
      location.hash === "#code" ||
      location.hash === "#revision" ||
      location.hash === "#diagnostic"
    )
      history.replaceState(null, "", "/");
    select(to);
    setNow(Date.now());
    requestAnimationFrame(() => {
      main.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    });
  }
  function recall(n: Topic) {
    setFirst(n);
    navigate("Recall");
  }
  const start: Start = (title, list) =>
    begin(
      title,
      list.map((topic) => ({ mode: "practice", topic })),
      seconds,
    );
  const retry = (topic: Topic) =>
    begin("Review", [{ topic, mode: "review" }], seconds);
  const { attempts } = state;
  const reviews = reviewQueue(state, now);
  const due = reviews.filter((r) => r.due && r.unused.length);
  const plan = planFor(state, 0, now);
  const days = Array.from({ length: 7 }, (_, i) => shiftDate(now, i - 6));
  const today = days[6];
  const bars = days.map(
    (day) => attempts.filter((a) => onDay(a.at, day)).length,
  );
  const points = xp(attempts);
  const ready = status !== "loading";
  const dateText = ready
    ? today.toLocaleDateString("en", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
    : "";
  const paceControl = (
    <label className="row">
      <Timer size={17} />
      <select
        aria-label="Time per question"
        value={seconds}
        onChange={(e) => pace(Number(e.target.value))}
      >
        <option value="0">Untimed</option>
        <option value="60">60s / question</option>
        <option value="90">90s / question</option>
      </select>
    </label>
  );
  const storageMessage = <Continuity study={study} />;
  if (!ready)
    return (
      <main className="loading" role="status">
        <Layers3 /> Opening your study space…
      </main>
    );
  const back = () => {
    study.displayMock(false);
    build(false);
    if (location.hash === "#mock") history.replaceState(null, "", "/");
    if (study.showMock && study.mock?.recipe) {
      chooseCompany(recipes[study.mock.recipe].company);
      navigate("Companies");
    } else if (study.mock?.form) {
      navigate("Practice");
      setSelection({ book: form(study.mock.form)!.book, group: "" });
      openBooks(true);
    } else navigate("Sprints");
  };
  if (study.draft)
    return (
      <main className="workspace round mockSpace">
        {storageMessage}
        <MockRound study={study} m={study.draft} />
      </main>
    );
  if (study.showMock && study.mock?.submitted)
    return (
      <main className="workspace round mockSpace">
        {storageMessage}
        <MockReport
          mock={study.mock}
          state={state}
          revision={revision}
          disabled={study.busy || study.stale}
          back={back}
          practice={(topic, id) =>
            begin(
              "After mock",
              [
                id
                  ? { mode: "focused", itemId: id }
                  : { mode: "practice", topic },
              ],
              0,
            )
          }
        />
      </main>
    );
  if (!round && building && !study.session)
    return (
      <main className="workspace round mockSpace">
        {storageMessage}
        <MockBuilder study={study} back={back} />
      </main>
    );
  if (round)
    return (
      <main className="workspace round">
        {storageMessage}
        <Round
          round={round}
          study={study}
          close={async () => {
            if (await study.discard()) navigate(section, revising);
          }}
          review={async () => {
            if (await study.discard()) navigate("Review");
          }}
        />
      </main>
    );
  return (
    <div className="workspace">
      <aside className="rail">
        <div className="between">
          <strong className="logo">
            <Layers3 size={29} />
            Prepverse
          </strong>
          <span className="xp row">
            <Zap size={16} fill="currentColor" />
            {points} XP
          </span>
        </div>
        <nav aria-label="Study sections">
          {sections.map(([name, Icon]) => (
            <button
              key={name}
              aria-current={section === name ? "page" : undefined}
              onClick={() => navigate(name)}
            >
              <Icon size={19} />
              {name}
              {name === "Review" && reviews.length > 0 && (
                <b>{reviews.length}</b>
              )}
            </button>
          ))}
        </nav>
        <div className="device">
          <HardDrive size={18} />
          {status === "local" ? "On this browser" : "Temporary"}
        </div>
      </aside>
      <main ref={main} tabIndex={-1}>
        <div className="between studyHead">
          <div>
            <span className="date">{dateText}</span>
            <h1>
              {section === "Today"
                ? "Today’s practice"
                : revising
                  ? "Revision"
                  : section}
            </h1>
          </div>
          <div className="row settings">
            {!revising &&
              section !== "Companies" &&
              section !== "Sprints" &&
              section !== "Code lab" &&
              !books &&
              paceControl}
            <span className="xp row">
              <Zap size={16} fill="currentColor" />
              <CountUp key={points} to={points} duration={0.35} suffix=" XP" />
            </span>
          </div>
        </div>
        {storageMessage}
        {section === "Today" && study.mock?.submitted && !study.session && (
          <button
            className="textLink row reportLink"
            onClick={() => study.displayMock(true)}
          >
            View last mock report <ArrowRight size={16} />
          </button>
        )}
        {section === "Sprints" && (
          <Diagnostic study={study} revision={revision} />
        )}
        {revising && (
          <Revision study={study} now={now} close={() => navigate("Planner")} />
        )}
        {section === "Planner" && !revising && (
          <button className="quiet row reportLink" onClick={revision}>
            Open revision plan <ArrowRight size={16} />
          </button>
        )}
        {!revising && (section === "Sprints" || section === "Planner") && (
          <MockEntry
            study={study}
            open={() => {
              build(true);
              window.scrollTo(0, 0);
            }}
          />
        )}
        {section === "Today" && (
          <div className="todayGrid">
            <section className="launch">
              <OrbitArt />
              <div>
                <span className="row eyebrow">
                  <Zap size={17} />{" "}
                  {state.track === "General"
                    ? "Daily mix"
                    : state.track + " practice"}
                </span>
                <h2>
                  {due.length ? "Time for a retry" : "Your next 15 minutes"}
                </h2>
                <p>{plan.map((id) => skill(id).subject).join("  ·  ")}</p>
                <button
                  className="cta"
                  onClick={() =>
                    due.length ? retry(due[0].topic) : start("Daily mix", plan)
                  }
                >
                  {due.length ? "Start fresh check" : "Start practice"}{" "}
                  <ArrowRight size={18} />
                </button>
              </div>
            </section>
            <section className="box activity">
              <div className="between">
                <h2>Last 7 days</h2>
                <CalendarDays size={20} />
              </div>
              <div className="metric">
                {bars.reduce((total, n) => total + n, 0)}{" "}
                <small>answers recorded</small>
              </div>
              <div className="bars">
                {days.map((day, i) => (
                  <div
                    key={i}
                    aria-label={
                      day.toDateString() + ", " + bars[i] + " answers"
                    }
                    title={day.toDateString() + " · " + bars[i] + " answers"}
                  >
                    <div>
                      <i
                        style={{
                          height: (bars[i] / Math.max(...bars, 3)) * 100 + "%",
                        }}
                      />
                    </div>
                    {day.toLocaleDateString("en", { weekday: "short" })}
                  </div>
                ))}
              </div>
            </section>
            <section className="box daily">
              <div className="between">
                <h2>Today’s plan</h2>
                <button
                  className="textLink row"
                  onClick={() => navigate("Planner")}
                >
                  Planner <ArrowUpRight size={15} />
                </button>
              </div>
              <Topics list={plan} start={start} />
              <button className="queueLink" onClick={() => navigate("Review")}>
                <RotateCcw size={19} />
                <span>
                  {reviews.length
                    ? reviews.length +
                      " to revisit · " +
                      due.length +
                      " fresh checks due"
                    : "Review queue is clear"}
                </span>
                <ChevronRight size={17} />
              </button>
            </section>
            <div className="shortcuts">
              <button
                className="recallCard"
                onClick={() => recall(reviews[0]?.topic ?? plan[0])}
              >
                <Hills />
                <span className="between">
                  <strong>Quick recall</strong>
                  <ArrowUpRight size={19} />
                </span>
                <span>Explain one idea out loud</span>
              </button>
              <button
                className="sprintCard"
                onClick={() => navigate("Sprints")}
              >
                <Mascot />
                <strong>Sprint Club</strong>
                <span>3 mini challenges</span>
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
        )}
        {section === "Companies" && (
          <Companies
            current={company}
            choose={chooseCompany}
            study={study}
            now={now}
          />
        )}
        {(section === "Notes" || section === "Practice") && (
          <>
            <div className="labModes bookModes">
              <button aria-pressed={!books} onClick={() => openBooks(false)}>
                {section === "Notes" ? "Quick revision" : "Graded topics"}
              </button>
              <button aria-pressed={books} onClick={() => openBooks(true)}>
                {section === "Notes" ? "Subject notes" : "Subject sets"}
              </button>
              {section === "Practice" && (
                <button
                  onClick={() => {
                    chooseCompany(null);
                    navigate("Companies");
                  }}
                >
                  By company <ArrowRight size={15} />
                </button>
              )}
            </div>
            {books && (
              <Subjects
                study={study}
                selection={selection}
                select={setSelection}
                notes={section === "Notes"}
                switchMode={() => {
                  navigate(section === "Notes" ? "Practice" : "Notes");
                  openBooks(true);
                }}
              />
            )}
          </>
        )}
        {section === "Notes" && !books && (
          <section className="quickSheet">
            <div className="between">
              <h2>Last-minute revision</h2>
              <button className="quiet" onClick={() => window.print()}>
                Print notes
              </button>
            </div>
            <Warmup state={state} start={start} />
            {[...new Set([...reviews.map((a) => a.topic), ...topics])].map(
              (id) => (
                <article key={id} className="box">
                  <small>{skill(id).subject}</small>
                  <h3>{skill(id).name}</h3>
                  <p>{skill(id).rule}</p>
                  {id === "sql" && (
                    <a className="guideLink" href={guidePath}>
                      See a worked LEFT JOIN example →
                    </a>
                  )}
                  <button className="quiet row" onClick={() => recall(id)}>
                    Explain aloud <ArrowRight size={16} />
                  </button>
                </article>
              ),
            )}
          </section>
        )}
        {section === "Practice" && !books && (
          <Library state={state} start={start} plan={plan} />
        )}
        {section === "Code lab" && (
          <>
            <CodeLab
              state={state}
              start={(title, ids) =>
                begin(
                  title,
                  ids.map((topic) => ({ topic, mode: "practice" })),
                  0,
                )
              }
              review={(topic) =>
                begin("Review", [{ topic, mode: "review" }], 0)
              }
              now={now}
            >
              <section className="labIntro console">
                <div className="between settings">
                  <Code2 size={38} />
                  {paceControl}
                </div>
                <h2>Trace the code</h2>
                <p>
                  Read the snippet, predict the result and check your reasoning.
                </p>
                <button
                  className="cta"
                  onClick={() => start("Code lab", ["sql", "js", "dsa"])}
                >
                  Start code set <ArrowRight size={18} />
                </button>
                <Topics
                  list={[
                    "sql",
                    "js",
                    "dsa",
                    "strings",
                    "mutable",
                    "override",
                    "pointers",
                    "atomicity",
                    "frequency",
                    "window",
                    "prefix",
                  ]}
                  start={(_, ids) => start("Code lab", ids)}
                />
              </section>
            </CodeLab>
          </>
        )}
        {section === "Recall" && <Recall first={first} start={start} />}
        {section === "Sprints" && (
          <>
            <a className="inviteLink" href={challengePath}>
              <Trophy />
              <span>
                Placement challenge 01
                <small>Three questions to share with a friend</small>
              </span>
              <ArrowUpRight />
            </a>
            <div className="settings sprintPace">
              <strong>Sprint timer</strong>
              {paceControl}
            </div>
            <Sprints start={start} />
          </>
        )}
        {!revising && section === "Planner" && (
          <Planner
            now={now}
            state={state}
            start={start}
            setTrack={target}
            recall={recall}
          />
        )}
        {section === "Review" && (
          <div className="reviewPage">
            <section className="box">
              <h2>Review queue</h2>
              <p>
                Missed, assisted and over-time attempts return in 24 hours.
                Solve an unseen check independently when due. Opening a check
                uses that example, even if you leave.
              </p>
              {!reviews.length && (
                <div className="empty">
                  <CircleCheck />
                  <h3>Nothing waiting</h3>
                  <button
                    onClick={() => start("Daily mix", plan)}
                    className="cta"
                  >
                    Try today’s mix
                  </button>
                </div>
              )}
              {reviews.map((r) => (
                <div className="reviewItem" key={r.id}>
                  <strong>
                    {skill(r.topic).subject} · {skill(r.topic).name}
                  </strong>
                  <small>
                    {result(r)} ·{" "}
                    {!r.unused.length
                      ? "No fresh checks left"
                      : r.due
                        ? "Due now"
                        : "Due " + new Date(r.at + dayMs).toLocaleString()}
                  </small>
                  <p>{skill(r.topic).rule}</p>
                  {!r.unused.length && (
                    <p>
                      Public practice can help you rehearse. It won’t clear this
                      review.
                    </p>
                  )}
                  <div className="row">
                    <button className="cta" onClick={() => retry(r.topic)}>
                      {!r.unused.length
                        ? coverageFor(state, [r.topic]).unseen
                          ? "Practise another"
                          : "Repeat practice"
                        : r.due
                          ? "Retry"
                          : "Practise early"}
                    </button>
                    <button className="quiet" onClick={() => recall(r.topic)}>
                      Recall
                    </button>
                  </div>
                </div>
              ))}
            </section>
            <section className="box">
              <h2>Recent results</h2>
              <p>
                {attempts.filter(independent).length} independent solves in{" "}
                {attempts.length} attempts.{" "}
                {attempts.filter((a) => a.recovered).length} fresh recoveries.
              </p>
              {attempts.slice(0, 8).map((a) => (
                <div key={a.id} className="between outcome">
                  <strong>{skill(a.topic).name}</strong>
                  <span>{result(a)}</span>
                </div>
              ))}
              <small>
                Best result per example earns 10 XP independently or 5 with help
                or extra time. Totals use your last 500 attempts.
              </small>
            </section>
          </div>
        )}
        <footer className="studyFoot">
          <Device study={study} />
          <span>
            {status === "local"
              ? "Progress stays in this browser."
              : "Temporary session."}
          </span>
          <button
            disabled={study.busy || study.stale || status !== "local"}
            onClick={async () => {
              if (
                confirm(
                  "Delete your progress, saved set, target and restore point on this browser? Downloaded study files will stay.",
                ) &&
                (await reset())
              ) {
                pace(0);
                navigate("Today");
              }
            }}
          >
            Reset progress
          </button>
        </footer>
      </main>
    </div>
  );
}
