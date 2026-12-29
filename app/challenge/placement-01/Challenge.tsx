"use client";
import { useEffect, useState, useRef } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Minus,
  Share2,
  Trophy,
  Database,
  BrainCircuit,
  ChevronsLeftRight,
} from "lucide-react";
import { Mascot } from "../../../components/Artwork";
import PublicHeader from "../../../components/PublicHeader";
import { useStudy } from "../../../components/useStudy";
import { Continuity } from "../../../components/Continuity";
import Round from "../../../components/Round";
import { independent, type Attempt, type Request } from "../../../lib/practice";
import { challengeIds } from "../../../lib/catalogue";
import { shareText, isLocal } from "../../../lib/share";

function Results({
  results,
  temporary,
}: {
  results: Attempt[];
  temporary: boolean;
}) {
  const [withScore, setScore] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, notify] = useState("");
  const [manual, manualCopy] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const count = results.filter(independent).length;
  const local = isLocal(location.hostname);
  useEffect(() => {
    heading.current?.focus();
  }, []);
  async function share(native: boolean) {
    if (busy) return;
    const text = shareText(location.origin, withScore ? count : undefined);
    setBusy(true);
    notify("");
    manualCopy("");
    try {
      if (native && navigator.share) {
        await navigator.share(withScore ? { text } : { url: text });
        notify("Share sheet closed.");
      } else {
        await navigator.clipboard.writeText(text);
        notify(
          local
            ? "Preview copied. It only works on this device."
            : "Copied to clipboard.",
        );
      }
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") {
        notify("Sharing cancelled.");
        return;
      }
      manualCopy(text);
      notify("Select the text below to copy it manually.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="resultsCard box">
      <span className="row eyebrow">
        <Trophy size={18} />
        Placement challenge 01
      </span>
      <h1 tabIndex={-1} ref={heading}>
        {count} of 3 solved independently
      </h1>
      <div className="markers">
        {results.map((r, i) => (
          <span
            className={independent(r) ? "won" : ""}
            key={r.id}
            role="img"
            aria-label={
              "Question " +
              (i + 1) +
              (independent(r) ? " independent" : " revisit")
            }
          >
            {independent(r) ? <Check /> : <Minus />}
          </span>
        ))}
      </div>
      <p>
        {temporary
          ? "This result is temporary. Opening practice leaves this page and discards unsaved progress."
          : count < 3
            ? "A dash marks a topic to revisit. Check Review for your next practice time."
            : "Keep going with a personalised mix in your workspace."}
      </p>
      <a
        className="cta"
        href={temporary ? "/#practice" : count < 3 ? "/#review" : "/"}
      >
        {!temporary && count < 3 ? "View review queue" : "Open my practice"}
        <ArrowRight size={17} />
      </a>
      <div className="shareBox">
        <h2>Challenge a friend</h2>
        <p>
          The link opens the same three questions. Your answers and study
          history stay here.
        </p>
        <label className="row">
          <input
            type="checkbox"
            disabled={busy}
            checked={withScore}
            onChange={(e) => {
              setScore(e.target.checked);
              notify("");
              manualCopy("");
            }}
          />{" "}
          Include my score ({count}/3)
        </label>
        {local && (
          <p className="previewHint">
            Local preview · This link works on this device only.
          </p>
        )}
        <div className="row">
          <button disabled={busy} className="cta" onClick={() => share(false)}>
            <Copy size={16} />
            {local ? "Copy preview link" : "Copy challenge"}
          </button>
          {!local && typeof navigator.share === "function" && (
            <button
              disabled={busy}
              className="quiet row"
              onClick={() => share(true)}
            >
              <Share2 size={18} />
              Share
            </button>
          )}
        </div>
        <p role="status">{message}</p>
        {manual && (
          <textarea
            aria-label="Challenge to copy"
            readOnly
            value={manual}
            onFocus={(e) => e.currentTarget.select()}
          />
        )}
      </div>
    </section>
  );
}

export default function Challenge() {
  const study = useStudy();
  const { status } = study;
  const [seconds, pace] = useState(0);
  const round = study.active ? (study.finished ?? study.session) : null;
  function begin() {
    const items: Request[] = challengeIds.map((itemId) => ({
      mode: "challenge",
      itemId,
    }));
    void study.begin("Placement challenge 01", items, seconds);
  }
  return (
    <main className="workspace round publicRound">
      {!round && <PublicHeader />}
      <Continuity study={study} challenge />
      {round ? (
        <Round
          round={round}
          study={study}
          close={study.discard}
          review={() => location.assign("/#review")}
          summary={(results) => (
            <Results results={results} temporary={status === "temporary"} />
          )}
        />
      ) : (
        <section className="match">
          <div className="matchIntro">
            <div>
              <span className="eyebrow row">
                <Trophy size={17} />
                Placement challenge 01
              </span>
              <h1>
                Three questions.
                <br />
                Your pace.
              </h1>
              <p>
                Take the same set as a friend. Start without an account and use
                a hint if you get stuck.
              </p>
            </div>
            <Mascot />
          </div>
          <div className="matchBody">
            <div className="lineup">
              <div>
                <Database />
                SQL
              </div>
              <div>
                <BrainCircuit />
                Aptitude
              </div>
              <div>
                <ChevronsLeftRight />
                Binary search
              </div>
            </div>
            <fieldset>
              <legend>Time per question</legend>
              <div className="paces">
                {[0, 60, 90].map((n) => (
                  <button
                    key={n}
                    aria-pressed={seconds === n}
                    onClick={() => pace(n)}
                  >
                    {n ? n + " sec" : "Untimed"}
                  </button>
                ))}
              </div>
            </fieldset>
            <button
              className="cta"
              disabled={
                status === "loading" ||
                study.busy ||
                study.stale ||
                !!study.session ||
                !!study.draft
              }
              onClick={begin}
            >
              Start challenge <ArrowRight size={18} />
            </button>
            <noscript>Enable JavaScript to answer the challenge.</noscript>
          </div>
        </section>
      )}
    </main>
  );
}
