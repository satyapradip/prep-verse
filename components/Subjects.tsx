import { useEffect, useRef, useState } from "react";
import { SubjectPractice } from "./SubjectPractice";
import { pyNotes } from "../lib/content/pythonNotes";
import { javaNotes } from "../lib/content/javaNotes";
import { netNotes } from "../lib/content/netNotes";
import { osNotes } from "../lib/content/osNotes";
import { dbNotes } from "../lib/content/dbNotes";
import { oopNotes } from "../lib/content/oopNotes";
import { form, drillId } from "../lib/forms";
import type { StudyControls } from "./useStudy";
import { ArrowRight, BookOpen } from "lucide-react";
import {
  subjects,
  cards,
  alternatives,
  type Book,
  type Card,
} from "../lib/content/books";
import { shuffled } from "../lib/recognition";
const levels = ["Beginner", "Intermediate", "Advanced", "Pro"];
const instructions = [
  "Pick the concept matching a short description.",
  "Select the rule for a given concept.",
  "Answer a question aloud without choices.",
  "Contrast two concepts and defend your answer.",
];
type Task = { card: Card; level: number };
function drill(card: Card) {
  return levels.map((_, level) => ({ card, level }));
}
export type Selection = { book: Book; group: string };
type Props = {
  study: StudyControls;
  selection: Selection;
  select: (s: Selection) => void;
  notes?: boolean;
  switchMode: () => void;
};
export function Subjects({
  study,
  selection,
  select,
  notes,
  switchMode,
}: Props) {
  const { book, group } = selection;
  const [graded, grade] = useState(true);
  const assessed =
    book === "Python" ||
    book === "Java" ||
    book === "Networks" ||
    book === "OOP" ||
    book === "DBMS" ||
    book === "OS";
  const extra =
    book === "Python"
      ? pyNotes
      : book === "Java"
        ? javaNotes
        : book === "Networks"
          ? netNotes
          : book === "OS"
            ? osNotes
            : book === "DBMS"
              ? dbNotes
              : oopNotes;
  const assessment = assessed && graded;
  const [level, choose] = useState(0);
  const [query, search] = useState("");
  const [set, begin] = useState<Task[] | null>(null);
  const all = cards(book);
  const groups = Array.from(new Set(all.map((c) => c.group)));
  const chosen = all.filter((c) => !group || c.group === group);
  const matches = chosen.filter((c) =>
    (
      c.group +
      " " +
      c.term +
      " " +
      c.note +
      (assessed ? " " + extra[all.indexOf(c)].join(" ") : "")
    )
      .toLowerCase()
      .includes(query.toLowerCase().trim()),
  );
  const heading = useRef<HTMLHeadingElement>(null);
  if (set)
    return (
      <CardSet
        list={set}
        pool={all}
        book={book}
        exit={() => {
          begin(null);
          requestAnimationFrame(() => heading.current?.focus());
        }}
      />
    );
  return (
    <section className="subjects box">
      <div className="labTitle">
        <h2 tabIndex={-1} ref={heading}>
          {notes ? "Subject notes" : "Subject sets"}
        </h2>
        <button className="quiet" onClick={switchMode}>
          <BookOpen size={16} />
          {notes
            ? group
              ? "Practise this chapter"
              : "Practise this subject"
            : "Read these notes"}
        </button>
      </div>
      <p>
        {notes
          ? "Pick a subject and a chapter. Use each recall question to test your explanation."
          : assessment
            ? "Choose a full form, a chapter or one topic. Each level has its own original questions."
            : "Practise a full subject or narrow it to a chapter. Each level revisits the same concepts in a different way."}
      </p>
      {book === "Python" && (
        <p>
          <strong>Python 3.14</strong> · Trace each example in a fresh script.
          CPython questions assume a GIL-enabled build unless stated.
        </p>
      )}
      {book === "Java" && (
        <p>
          <strong>Java 21</strong> · Assume standard library imports and valid
          surrounding code unless stated. Trace examples on paper.
        </p>
      )}
      <div className="bookTabs">
        {subjects.map((s) => (
          <button
            key={s}
            aria-pressed={s === book}
            onClick={() => {
              select({ book: s, group: "" });
              search("");
            }}
          >
            {s === "Networks" ? "Networks (CN)" : s}
          </button>
        ))}
      </div>
      {!notes && assessed && (
        <div className="labModes">
          <button aria-pressed={graded} onClick={() => grade(true)}>
            Graded assessment
          </button>
          <button aria-pressed={!graded} onClick={() => grade(false)}>
            Self-study
          </button>
        </div>
      )}
      <div className="bookTools">
        <label>
          Chapter
          <select
            value={group}
            onChange={(e) => {
              select({ book, group: e.target.value });
              search("");
            }}
          >
            <option value="">Whole subject · {all.length}</option>
            {groups.map((g) => (
              <option key={g} value={g}>
                {g} · {all.filter((c) => c.group === g).length}
              </option>
            ))}
          </select>
        </label>
        {notes && (
          <label>
            Find in notes
            <input
              type="search"
              maxLength={80}
              value={query}
              onChange={(e) => search(e.target.value)}
              placeholder={
                book === "Python"
                  ? "Try generators or MRO"
                  : book === "Java"
                    ? "Try boxing or stream"
                    : book === "Networks"
                      ? "Try CIDR or flow control"
                      : book === "OS"
                        ? "Try paging or SRTF"
                        : book === "DBMS"
                          ? "Try joins or BCNF"
                          : "Find a concept"
              }
            />
          </label>
        )}
      </div>
      {!notes && assessment ? (
        <SubjectPractice
          key={book + group}
          book={book}
          study={study}
          group={group}
          all={all}
        />
      ) : notes ? (
        <div className="bookPages">
          <div className="labTitle">
            <h3>
              {book} · {matches.length}{" "}
              {matches.length === 1 ? "concept" : "concepts"}
            </h3>
            {!!matches.length && (
              <button className="quiet" onClick={() => window.print()}>
                Print selection
              </button>
            )}
          </div>
          {!matches.length && (
            <button className="quiet" onClick={() => search("")}>
              No matches · Clear search
            </button>
          )}
          {matches.map((c, i) => (
            <div key={c.term} className="bookCard">
              {matches[i - 1]?.group !== c.group && <small>{c.group}</small>}
              <h3>{c.term}</h3>
              <p>{c.note}</p>
              {assessed && (
                <>
                  <code className="oopExample">{extra[all.indexOf(c)][0]}</code>
                  <p>{extra[all.indexOf(c)][1]}</p>
                </>
              )}
              <strong>Recall · {c.cue}</strong>
              <div>
                {assessed && (
                  <button
                    className="textLink"
                    disabled={study.busy || study.stale}
                    onClick={() => {
                      const pool = form(drillId(all.indexOf(c), book))!.items;
                      const next =
                        pool.find((q) => !study.state.seen.includes(q.id)) ??
                        pool[0];
                      void study.begin(
                        book + " · " + c.term,
                        [{ mode: "focused", itemId: next.id }],
                        0,
                      );
                    }}
                  >
                    Graded practice · {c.term} →
                  </button>
                )}
                <button className="textLink" onClick={() => begin(drill(c))}>
                  Drill {c.term} →
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="bookLevels">
            {levels.map((l, i) => (
              <button
                key={l}
                aria-pressed={level === i}
                onClick={() => choose(i)}
              >
                <strong>{l}</strong>
                <small>{instructions[i]}</small>
                <b>{chosen.length} questions</b>
              </button>
            ))}
          </div>
          <p>
            Self-study · No XP. Only this session keeps your answers. Leaving
            clears them.
          </p>
          <button
            className="cta"
            onClick={() =>
              begin(
                shuffled(chosen.length).map((i) => ({
                  card: chosen[i],
                  level,
                })),
              )
            }
          >
            Start {levels[level]} set <ArrowRight size={17} />
          </button>
          <h3 className="scopeTitle">Included topics</h3>
          <p>Pick one topic for a four-question drill, one at each level.</p>
          {groups
            .filter((g) => !group || g === group)
            .map((g) => (
              <div className="bookCard" key={g}>
                <button
                  className="textLink"
                  onClick={() => {
                    select({ book, group: g });
                    heading.current?.focus();
                  }}
                >
                  Practise {g} →
                </button>
                <div className="termList">
                  {all
                    .filter((c) => c.group === g)
                    .map((c) => (
                      <button key={c.term} onClick={() => begin(drill(c))}>
                        {c.term}
                      </button>
                    ))}
                </div>
              </div>
            ))}
        </>
      )}
    </section>
  );
}
function CardSet({
  list,
  pool,
  book,
  exit,
}: {
  list: Task[];
  pool: Card[];
  book: Book;
  exit: () => void;
}) {
  const [deck, replace] = useState(list);
  const [index, move] = useState(0);
  const [marked, save] = useState<Task[]>([]);
  const [pick, answer] = useState<Card | null>(null);
  const [rotation] = useState(() => shuffled(pool.length));
  const title = useRef<HTMLHeadingElement>(null);
  const focus = () => requestAnimationFrame(() => title.current?.focus());
  useEffect(() => {
    focus();
  }, []);
  const { card: c, level } = deck[index] ?? deck[0];
  const others = alternatives(pool, c, rotation);
  const options = others.slice(0, 3);
  const active = index < deck.length;
  if (active) options.splice(rotation[index] % 4, 0, c);
  function advance(revisit: boolean) {
    if (revisit) save([...marked, deck[index]]);
    move(index + 1);
    answer(null);
    focus();
  }
  return (
    <section className="subjects box">
      <div className="labTitle">
        <strong>
          {book} · {active ? levels[level] : "Summary"} · Self-study
        </strong>
        <button className="quiet" onClick={exit}>
          Leave set
        </button>
      </div>
      <h2 tabIndex={-1} ref={title}>
        {active
          ? "Question " + (index + 1) + " of " + deck.length
          : "Set complete"}
      </h2>
      {active ? (
        <>
          <p className="mystery">
            {level === 0
              ? c.note
              : level === 1
                ? "Which statement describes " + c.term + "?"
                : level === 2
                  ? c.cue
                  : "Compare " +
                    c.term +
                    " with " +
                    others[0].term +
                    ". Explain a use or distinguishing property of each."}
          </p>
          {!pick ? (
            level < 2 ? (
              <div className="labChoices">
                {options.map((o) => (
                  <button
                    key={o.term}
                    onClick={() => {
                      answer(o);
                      focus();
                    }}
                  >
                    {level === 0 ? o.term : o.note}
                  </button>
                ))}
              </div>
            ) : (
              <button
                className="cta"
                onClick={() => {
                  answer(c);
                  focus();
                }}
              >
                Show reference
              </button>
            )
          ) : (
            <div role="status">
              <h3>
                {level > 1
                  ? "Compare your explanation"
                  : pick === c
                    ? "Correct"
                    : "Review this distinction"}
              </h3>
              <p>
                <strong>{c.term}</strong> · {c.note}
              </p>
              {pick !== c && (
                <p>
                  Your choice · {pick.term} · {pick.note}
                </p>
              )}
              {level === 3 && (
                <p>
                  <strong>{others[0].term}</strong> · {others[0].note}
                </p>
              )}
              <div className="labActions">
                <button className="cta" onClick={() => advance(pick !== c)}>
                  {level > 1
                    ? "I explained it"
                    : pick === c
                      ? "Continue"
                      : "Save for retry & continue"}
                </button>
                {pick === c && (
                  <button className="quiet" onClick={() => advance(true)}>
                    Revisit later
                  </button>
                )}
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          <p>
            {deck.length} questions completed · {marked.length} marked for
            another try. No changes to graded progress.
          </p>
          {!!marked.length && (
            <button
              className="cta"
              onClick={() => {
                replace(marked);
                move(0);
                save([]);
                focus();
              }}
            >
              Retry marked questions
            </button>
          )}
          <button className="quiet" onClick={exit}>
            Back to sets
          </button>
        </>
      )}
    </section>
  );
}
