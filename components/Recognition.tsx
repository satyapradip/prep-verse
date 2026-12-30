import { useEffect, useRef, useState } from "react";
import { scenarios, choices, prompts, shuffled } from "../lib/recognition";
import { lessons, type Pattern } from "../lib/traces";
import { secondsLeft } from "../lib/rehearsal";
type Props = {
  recommendation: React.ReactNode;
  exit: () => void;
  trace: (id: Pattern) => void;
  practice: (id: Pattern) => void;
};
const budget = 90;
export function Recognition({ exit, trace, practice, recommendation }: Props) {
  const [order, setOrder] = useState(() => shuffled(scenarios.length));
  const [index, move] = useState(0);
  const [session, begin] = useState<{
    wall: number;
    mono: number;
    timed: boolean;
    slots: number[];
  } | null>(null);
  const [time, tick] = useState(budget);
  const [done, finish] = useState(false);
  const [answers, answer] = useState<string[]>([]);
  const [help, hint] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const item = scenarios[order[index]];
  const pairs = choices(item);
  const stage = answers.length;
  const focus = () => requestAnimationFrame(() => heading.current?.focus());
  useEffect(() => {
    focus();
  }, [session, done, stage]);
  function start(timed: boolean) {
    begin({
      wall: Date.now(),
      mono: performance.now(),
      timed,
      slots: prompts.map(() => Math.floor(Math.random() * 2)),
    });
    answer([]);
    hint(0);
    finish(false);
    tick(budget);
  }
  useEffect(() => {
    if (!session?.timed || done) return;
    const clock = session;
    function update() {
      const left = secondsLeft(
        clock,
        Date.now(),
        performance.now(),
        budget * 1000,
      );
      tick((t) => Math.min(t, left));
      if (!left) finish(true);
    }
    const timer = setInterval(update, 250);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, [session, done]);
  function next() {
    if (index + 1 === order.length) {
      setOrder(shuffled(order.length));
      move(0);
    } else move(index + 1);
    start(!!session?.timed);
  }
  return (
    <section className="codePath">
      <div className="labTitle">
        <button className="quiet" onClick={exit}>
          ← Back to lab
        </button>
        <small>Private practice · No XP</small>
      </div>
      <div className="recognition box">
        <div className="labTitle">
          <strong>Choose a pattern</strong>
          {session && (
            <span>
              Problem {index + 1} of {order.length} ·{" "}
              <span role="timer">{session.timed ? time + "s" : "Untimed"}</span>
            </span>
          )}
        </div>
        <h2 tabIndex={-1} ref={heading}>
          {!session
            ? "Can you spot the deciding clue?"
            : done
              ? time
                ? "Compare your reasoning"
                : "Time’s up"
              : prompts[stage]}
        </h2>
        {!session ? (
          <>
            <p>
              Read a new situation. Pick the constraint, the method and the
              reason. Then test your thinking against a counterexample. Each
              problem has its own clock. Leaving clears this round.
            </p>
            <div className="labActions">
              <button className="cta" onClick={() => start(false)}>
                Start untimed
              </button>
              <button className="quiet" onClick={() => start(true)}>
                90 seconds each
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="mystery">{item.prompt}</p>
            {!done ? (
              <>
                <small>
                  Decision {stage + 1} of 3 · Explain your pick aloud.
                </small>
                <div className="labChoices" key={stage}>
                  {[session.slots[stage], 1 - session.slots[stage]].map((k) => (
                    <button
                      key={k}
                      onClick={() => {
                        if (
                          session.timed &&
                          secondsLeft(
                            session,
                            Date.now(),
                            performance.now(),
                            budget * 1000,
                          ) === 0
                        ) {
                          tick(0);
                          finish(true);
                          return;
                        }
                        answer([...answers, pairs[stage][k]]);
                        if (stage === 2) finish(true);
                      }}
                    >
                      {pairs[stage][k]}
                    </button>
                  ))}
                </div>
                <div aria-live="polite">
                  {help >= 1 && (
                    <p>
                      Underline what must stay true after each update. Check the
                      time and space limits.
                    </p>
                  )}
                  {help === 2 && <p>Focus on this clue · {item.clue}</p>}
                </div>
                <div className="labActions">
                  <button
                    className="quiet"
                    disabled={help === 2}
                    onClick={() => hint(help + 1)}
                  >
                    {help === 2 ? "Hints shown" : "Hint " + (help + 1)}
                  </button>
                  <button className="quiet" onClick={() => finish(true)}>
                    Reveal reasoning
                  </button>
                </div>
              </>
            ) : (
              <>
                <h3>{lessons[item.id].name}</h3>
                {pairs.map(([right], i) => (
                  <p key={i}>
                    <strong>{prompts[i]}</strong> {right}.<br />
                    <small>
                      {!answers[i]
                        ? "Unanswered"
                        : answers[i] === right
                          ? "Your choice matched."
                          : "You picked “" + answers[i] + "”."}
                    </small>
                  </p>
                ))}
                <div className="reference">
                  <strong>Test the alternative · {item.other}</strong>
                  <p>{item.example}</p>
                </div>
                <p>
                  {help} hints used · These decisions stay out of your progress
                  history.
                </p>
                <div className="labActions">
                  <button className="cta" onClick={next}>
                    {index + 1 === order.length
                      ? "Shuffle again"
                      : "Next problem"}
                  </button>
                  <button className="quiet" onClick={() => start(false)}>
                    Retry untimed
                  </button>
                  <button className="quiet" onClick={() => trace(item.id)}>
                    Trace this pattern
                  </button>
                  <button className="quiet" onClick={() => practice(item.id)}>
                    Practise this skill
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </div>
      {done && recommendation}
    </section>
  );
}
