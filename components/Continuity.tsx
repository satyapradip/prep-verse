"use client";
import { useState, useEffect, useRef } from "react";
import {
  Archive,
  ArrowRight,
  CheckCircle2,
  Download,
  HardDrive,
  Upload,
  WifiOff,
  X,
} from "lucide-react";
import type { StudyControls } from "./useStudy";
import {
  exportJSON,
  maxBytes,
  mergeProgress,
  parseBackup,
} from "../lib/backup";
import {
  changeSubject,
  retained,
  type SubjectPack,
  type Installed,
  available,
  installed,
  supported,
  download,
  remove,
  type Pack,
} from "../lib/offline";
import { challengePath } from "../lib/share";
import { xp, type State } from "../lib/practice";
import { items, skills } from "../lib/catalogue";

function Export({ state }: { state: State }) {
  const [error, tell] = useState(false);
  function save() {
    try {
      const link = document.createElement("a");
      const url = URL.createObjectURL(
        new Blob([exportJSON(state)], { type: "application/json" }),
      );
      link.href = url;
      link.download =
        "prepverse-progress-" + new Date().toISOString().slice(0, 10) + ".json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch {
      tell(true);
    }
  }
  return (
    <>
      <button className="quiet row" onClick={save}>
        <Download size={16} />
        Export JSON
      </button>
      {error && (
        <p role="alert">Download unavailable. Check browser permissions.</p>
      )}
    </>
  );
}

export function Continuity({
  study,
  challenge = false,
}: {
  study: StudyControls;
  challenge?: boolean;
}) {
  const {
    session: s,
    expired,
    active,
    busy,
    stale,
    message,
    status,
    refresh,
    discard,
    step,
  } = study;
  const [now, tick] = useState(0);
  useEffect(() => {
    if (!s || active || expired) return;
    tick(Date.now());
    const timer = setInterval(() => tick(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [s, active, expired]);
  const temporary = status === "temporary";
  const wrongRoute = s && s.challenge !== challenge;
  return (
    <>
      {(stale || message || temporary) && (
        <div role="alert" className="warning deviceWarning">
          {temporary &&
            "Temporary session. Progress here will be lost on reload. "}
          {stale
            ? "Another tab changed progress. Refresh before continuing or taking over."
            : message}
          <div className="row">
            <button
              disabled={busy}
              onClick={() => {
                if (
                  !temporary ||
                  confirm(
                    "Reload saved progress and leave this temporary session?",
                  )
                )
                  void refresh();
              }}
            >
              Refresh progress
            </button>
            {message && !stale && <Export state={study.state} />}
          </div>
        </div>
      )}
      {challenge && study.draft && (
        <section className="resumeCard">
          <h2>Finish your saved mock first</h2>
          <a className="cta" href="/">
            Open saved mock
          </a>
        </section>
      )}
      {!active && s && !stale && (
        <section className="resumeCard">
          <div>
            <span className="eyebrow">Saved on this browser</span>
            <h2>
              {expired
                ? "This set uses invalid or expired content"
                : s.title +
                  " · Question " +
                  (s.index + 1) +
                  " of " +
                  s.plan.length}
            </h2>
            <p>
              {expired ? (
                "Discard this set to continue. Your valid history will stay here."
              ) : (
                <>
                  {s.results.length > s.index
                    ? "Answer saved."
                    : s.deadline
                      ? now >= s.deadline
                        ? "Time’s up. You can still finish."
                        : "Timer continues · due " +
                          new Date(s.deadline).toLocaleString() +
                          "."
                      : "Untimed."}{" "}
                  {s.helped && "Hint used. "}Resuming takes over from other
                  tabs.
                  {now > 0 &&
                    now < s.lastAt &&
                    " Your clock moved backwards. Correct it before resuming."}
                </>
              )}
            </p>
          </div>
          <div className="row">
            {!expired &&
              (wrongRoute ? (
                <a className="cta" href={s.challenge ? challengePath : "/"}>
                  Open saved set
                </a>
              ) : (
                <button
                  className="cta"
                  disabled={busy}
                  onClick={() => step({ type: "resume" })}
                >
                  Resume set <ArrowRight size={16} />
                </button>
              ))}
            <button
              className="danger"
              disabled={busy}
              onClick={() => {
                if (
                  confirm(
                    "Discard this set? Submitted answers and opened checks will stay recorded.",
                  )
                )
                  void discard();
              }}
            >
              Discard set
            </button>
          </div>
        </section>
      )}
    </>
  );
}

function Starter({ unfinished }: { unfinished: boolean }) {
  const [pack, offer] = useState<Pack | null>(null);
  const [saved, ready] = useState<Installed | null>(null);
  const [target, choose] = useState<SubjectPack | null>(null);
  const channel = useRef<BroadcastChannel | null>(null);
  const [busy, lock] = useState(true);
  const [error, warn] = useState("");
  const [progress, count] = useState(0);
  const [broken, repair] = useState(false);
  const canUse = supported();
  async function inspect() {
    choose(null);
    lock(true);
    warn("");
    count(0);
    try {
      try {
        ready(await installed());
        repair(false);
      } catch {
        ready(null);
        repair(true);
      }
      if (navigator.onLine) offer(await available());
      else offer(null);
    } catch {
      offer(null);
      warn("Connect to check for a new version.");
    } finally {
      lock(false);
    }
  }
  useEffect(() => {
    if (!canUse) return;
    void inspect();
    if (typeof BroadcastChannel === "function") {
      const updates = (channel.current = new BroadcastChannel(
        "prepverse-downloads",
      ));
      updates.onmessage = () => void inspect();
      return () => {
        channel.current = null;
        updates.close();
      };
    }
  }, [canUse]);
  async function change(deleting: boolean, subject?: SubjectPack) {
    choose(subject ?? null);
    lock(true);
    warn("");
    count(0);
    try {
      if (subject && saved) {
        ready(await changeSubject(saved, subject.name, deleting, count));
      } else if (deleting) {
        await remove(saved);
        ready(null);
      } else if (pack) ready(await download(pack, count));
      repair(false);
      channel.current?.postMessage("refresh");
    } catch {
      warn(
        deleting
          ? "Removal blocked. Check for an open set or changes in another tab, then refresh."
          : "Download failed. Check space and connection, then retry. Any working copy stays active.",
      );
    } finally {
      lock(false);
    }
  }
  const keep = pack ? retained(pack, saved) : [];
  const label = (p: Pack) =>
    Math.ceil(p.size / 1024) +
    " KiB (" +
    p.size +
    " bytes) · " +
    p.files.length +
    " files · v" +
    p.version;
  return (
    <section>
      <h3 className="row">
        <WifiOff size={19} />
        Offline starter
      </h3>
      <p>
        Save the app, notes, 208 core questions, company guides and challenge.
        Add subject packs below for graded sets, reviews and mixed mocks.
        Removing the starter also removes its downloads. Your progress stays
        here.
      </p>
      {canUse ? (
        <>
          <div className="packInfo" role="status">
            {saved ? (
              <>
                <strong className="row">
                  <CheckCircle2 size={16} />
                  Ready offline
                </strong>
                {label(saved)}
                {(saved.catalog === 13 || saved.catalog === 14) && (
                  <p>
                    Earlier pack · Update the starter to add Python. Your
                    subject choices carry over.
                  </p>
                )}
                {saved.catalog !== 15 &&
                  saved.catalog !== 14 &&
                  saved.catalog !== 13 && (
                    <p>
                      Earlier pack ·{" "}
                      {saved.catalog === undefined
                        ? 20
                        : saved.catalog === 12
                          ? 745
                          : saved.catalog === 11
                            ? 567
                            : saved.catalog === 10
                              ? 389
                              : saved.catalog === 9
                                ? 208
                                : saved.catalog === 8
                                  ? 184
                                  : saved.catalog === 7
                                    ? 160
                                    : saved.catalog === 6
                                      ? 112
                                      : saved.catalog === 5
                                        ? 96
                                        : 48}{" "}
                      questions. Update before using the expanded library
                      offline.
                    </p>
                  )}
              </>
            ) : broken ? (
              "Offline copy incomplete. Download again to repair. If the index is unreadable, repair includes all six subjects."
            ) : busy ? (
              "Checking files…"
            ) : (
              "No offline copy"
            )}
            {pack && pack.version !== saved?.version && (
              <p>
                {saved ? "Update available" : "Download"} · {label(pack)}
                {keep.length > 0 && (
                  <>
                    {" "}
                    plus {keep.map((s) => s.name).join(", ")} ·{" "}
                    {keep.reduce((n, s) => n + s.size, 0)} bytes
                  </>
                )}
              </p>
            )}
            {busy && progress > 0 && (
              <p>
                Checking file {progress} of{" "}
                {target?.files.length ??
                  (pack?.files.length ?? 0) +
                    keep.reduce((n, s) => n + s.files.length, 0)}
              </p>
            )}
            {error && !target && <p>{error}</p>}
          </div>
          <div className="row">
            {pack && (
              <button
                className="cta"
                disabled={busy}
                onClick={() => change(false)}
              >
                {error && !target
                  ? "Retry download"
                  : saved
                    ? "Update pack"
                    : "Download pack"}
              </button>
            )}
            <button className="quiet" disabled={busy} onClick={inspect}>
              {pack ? "Check for updates" : "Retry check"}
            </button>
            {(saved || broken) && (
              <button
                disabled={busy || unfinished}
                onClick={() => change(true)}
              >
                Remove pack
              </button>
            )}
          </div>
          {(saved?.subjects ?? pack?.subjects) && (
            <div className="subjectDownloads">
              <h4>Subject packs</h4>
              <p>
                {saved?.subjects
                  ? "Choose the sets you need before disconnecting."
                  : "Download or update the starter first."}
              </p>
              {(saved?.subjects ?? pack?.subjects)?.map((s) => {
                const has = !!saved?.active?.[s.name],
                  active = target?.name === s.name;
                const total = items.filter(
                  (q) => q.difficulty && skills[q.topic].subject === s.name,
                );
                return (
                  <div key={s.name} className="subjectDownload">
                    <div>
                      <strong>{s.name}</strong>
                      <span role="status">
                        {has ? "Saved offline" : "Online only"}
                      </span>
                    </div>
                    <small>
                      {total.filter((q) => q.role === "practice").length}{" "}
                      practice ·{" "}
                      {total.filter((q) => q.role === "followup").length}{" "}
                      reviews · {s.size.toLocaleString("en-US")} bytes
                    </small>
                    <small>Version {s.version}</small>
                    <div className="row">
                      <button
                        className={has ? "quiet" : "cta"}
                        disabled={busy || !saved?.subjects}
                        onClick={() => change(false, s)}
                      >
                        {busy && active
                          ? "Working…"
                          : has
                            ? "Update " + s.name
                            : "Download " + s.name}
                      </button>
                      {has && (
                        <button
                          className="quiet"
                          disabled={busy || unfinished}
                          onClick={() => change(true, s)}
                        >
                          Remove {s.name}
                        </button>
                      )}
                    </div>
                    {active && error && <p role="alert">{error}</p>}
                  </div>
                );
              })}
            </div>
          )}
          {unfinished && (saved || broken) && (
            <p>
              Finish or discard your open set before removing offline files. You
              can still repair or update the pack.
            </p>
          )}
        </>
      ) : (
        <p>
          Offline downloads require a static build on HTTPS or localhost, with
          service workers, gzip decompression, cache storage and browser locks
          enabled.
        </p>
      )}
    </section>
  );
}
function Backups({ study }: { study: StudyControls }) {
  const { state, status, rollback, busy, session, stale } = study;
  const input = useRef<HTMLInputElement>(null);
  const [incoming, preview] = useState<{ source: State; merged: State } | null>(
    null,
  );
  const [message, tell] = useState("");
  const [reading, read] = useState(false);
  async function select(file: File) {
    read(true);
    preview(null);
    tell("");
    try {
      if (file.size > maxBytes) throw Error("File exceeds 500 KiB.");
      const source = parseBackup(await file.text());
      const merged = mergeProgress(state, source);
      if (JSON.stringify(merged) === JSON.stringify(state))
        tell("This progress is already saved.");
      else preview({ source, merged });
    } catch (e) {
      tell(
        (e instanceof Error && e.message.startsWith("Conflicting")
          ? "Conflicting attempts."
          : file.size > maxBytes
            ? "File exceeds 500 KiB."
            : "Invalid or incompatible backup.") + " No changes made.",
      );
    } finally {
      read(false);
    }
  }
  return (
    <section>
      <h3 className="row">
        <Archive size={19} />
        Private backup
      </h3>
      <p>
        Save your target, last 500 attempts, review queue and opened questions.
        Open sets, mock reports and offline files stay on this device. JSON is
        readable by anyone with the file. Keep it private.
      </p>
      <div className="row">
        <Export state={state} />
        <input
          type="file"
          aria-label="Choose backup"
          hidden
          ref={input}
          accept=".json,application/json"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file) void select(file);
          }}
        />
        <button
          className="quiet row"
          disabled={
            busy ||
            reading ||
            !!session ||
            !!study.draft ||
            stale ||
            status !== "local"
          }
          onClick={() => input.current?.click()}
        >
          <Upload size={16} />
          Import JSON
        </button>
        {rollback && (
          <button
            disabled={busy || stale}
            onClick={async () => {
              if (
                confirm(
                  "Undo the last restore? All previously opened checks will stay marked as seen.",
                ) &&
                (await study.undo())
              ) {
                preview(null);
                tell("Restore undone.");
              }
            }}
          >
            Undo restore
          </button>
        )}
      </div>
      {(session || study.draft) && (
        <p>Finish or discard the saved set before importing.</p>
      )}
      {incoming && (
        <div className="packInfo">
          <strong>Restore preview</strong>
          {study.mock && (
            <p>
              Restoring removes your latest mock report. Undo restores progress
              only. Print the report first if you need a copy.
            </p>
          )}
          <p>
            Merge {incoming.source.attempts.length} incoming{" "}
            {incoming.source.attempts.length === 1 ? "attempt" : "attempts"}{" "}
            with {state.attempts.length} saved here. Keep the latest 500 unique
            attempts and all opened checks. Use the backup target.
          </p>
          <p>
            After restore · {incoming.merged.track} ·{" "}
            {incoming.merged.attempts.length}{" "}
            {incoming.merged.attempts.length === 1 ? "attempt" : "attempts"} ·{" "}
            {xp(incoming.merged.attempts)} XP · {incoming.merged.pending.length}{" "}
            {incoming.merged.pending.length === 1 ? "review" : "reviews"}
          </p>
          <p>
            Undo is available until you start a set, change target, restore
            again or reset.
          </p>
          <div className="row">
            <button
              className="cta"
              disabled={stale || busy}
              onClick={async () => {
                if (await study.restore(incoming.source)) {
                  preview(null);
                  tell("Progress restored.");
                } else tell("Restore failed. Refresh and check your storage.");
              }}
            >
              Confirm restore
            </button>
            <button
              disabled={busy}
              onClick={() => {
                preview(null);
                tell("Restore cancelled.");
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      <p role="status">{reading ? "Validating backup…" : message}</p>
    </section>
  );
}
export function Device({ study }: { study: StudyControls }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [opened, show] = useState(false);
  return (
    <>
      <button
        className="deviceButton row"
        onClick={() => {
          show(true);
          modal.current?.showModal();
        }}
      >
        <HardDrive size={16} />
        Offline & backup
      </button>
      <dialog
        className="deviceModal"
        aria-labelledby="device-title"
        ref={modal}
        onClose={() => show(false)}
      >
        <div className="between">
          <h2 id="device-title">On this device</h2>
          <button
            aria-label="Close device settings"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </div>
        <p>
          Clearing site data or private browsing can erase progress. Back up
          before switching devices.
        </p>
        {study.stale && (
          <p role="alert">
            Another tab changed your progress. Close this panel and refresh
            progress.
          </p>
        )}
        {opened && (
          <>
            <Starter
              unfinished={!!study.session || !!study.draft || study.stale}
            />
            <Backups study={study} />
          </>
        )}
      </dialog>
    </>
  );
}
