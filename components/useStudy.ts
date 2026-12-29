"use client";
import { useEffect, useRef, useState } from "react";
import {
  blank,
  transaction,
  Conflict,
  storageError,
  type Profile,
} from "../lib/database";
import {
  advance,
  startSet,
  type Session,
  type Step,
  validateSession,
} from "../lib/session";
import { mergeProgress, undoMerge } from "../lib/backup";
import { type State, type Request, type Track } from "../lib/practice";
import { resetStudy } from "../lib/storage";

export function useStudy() {
  const [profile, set] = useState(blank);
  const [status, storage] = useState<"loading" | "local" | "temporary">(
    "loading",
  );
  const [finished, finish] = useState<Session | null>(null);
  const [active, activate] = useState(false);
  const [busy, lock] = useState(false);
  const [message, tell] = useState("");
  const [stale, conflict] = useState(false);
  const pending = useRef(false);
  const channel = useRef<BroadcastChannel | null>(null);
  const generation = useRef(0);
  const { state, session, rollback } = profile;
  let expired = false;
  if (session)
    try {
      validateSession(session, state);
    } catch {
      expired = true;
    }
  async function refresh() {
    const turn = ++generation.current;
    storage("loading");
    activate(false);
    finish(null);
    conflict(false);
    tell("");
    try {
      const saved = await transaction();
      if (turn !== generation.current) return;
      set(saved);
      storage("local");
    } catch (error) {
      if (turn !== generation.current) return;
      set(blank);
      storage("temporary");
      tell(storageError(error));
    }
  }
  useEffect(() => {
    if (typeof BroadcastChannel !== "undefined") {
      const bus = new BroadcastChannel("prepverse-progress");
      channel.current = bus;
      bus.onmessage = () => {
        conflict(true);
      };
    }
    const restored = (e: PageTransitionEvent) => {
      if (e.persisted) conflict(true);
    };
    window.addEventListener("pageshow", restored);
    void refresh();
    return () => {
      generation.current++;
      channel.current?.close();
      channel.current = null;
      window.removeEventListener("pageshow", restored);
    };
  }, []);

  async function write(change: (p: Profile) => Profile) {
    if (pending.current || stale || status === "loading") return false;
    pending.current = true;
    lock(true);
    tell("");
    try {
      const next =
        status === "local"
          ? await transaction(profile.token, change)
          : change(profile);
      set(next);
      if (status === "local") channel.current?.postMessage("changed");
      return true;
    } catch (error) {
      if (error instanceof Conflict) conflict(true);
      tell(storageError(error));
      return false;
    } finally {
      pending.current = false;
      lock(false);
    }
  }
  async function begin(title: string, requests: Request[], seconds: number) {
    if (session) {
      tell("Resume or discard your saved set first.");
      window.scrollTo(0, 0);
      return;
    }
    const now = Date.now();
    const started = await write((p) => {
      const set = startSet(
        p.state,
        title,
        requests,
        seconds,
        crypto.randomUUID(),
        now,
      );
      if (status !== "local" && set.session.opening.kind === "fresh")
        throw Error(
          "A fresh check needs working storage. Choose public practice instead.",
        );
      return { ...p, ...set, rollback: null };
    });
    if (started) {
      finish(null);
      activate(true);
    }
  }
  async function step(action: Step) {
    const now = Date.now();
    const ok = await write((p) => ({
      ...p,
      ...advance(p, action, now, crypto.randomUUID()),
    }));
    if (
      ok &&
      action.type === "next" &&
      session &&
      session.index + 1 === session.plan.length
    )
      finish(session);
    if (ok && action.type === "resume") activate(true);
    return ok;
  }
  async function discard() {
    if (!session) {
      activate(false);
      finish(null);
      return true;
    }
    const ok = await write((p) => ({ ...p, session: null }));
    if (ok) activate(false);
    return ok;
  }
  async function reset() {
    if (status !== "local") return false;
    const ok = await write(() => blank);
    if (ok) {
      activate(false);
      try {
        resetStudy(localStorage);
      } catch {
        tell(
          "Progress reset, but old migration copies could not be removed. Check storage permissions.",
        );
      }
    }
    return ok;
  }
  function restore(incoming: State) {
    return write((p) => {
      if (p.session) throw Error("Finish or discard your saved set first.");
      const merged = mergeProgress(p.state, incoming);
      if (JSON.stringify(merged) === JSON.stringify(p.state))
        throw Error("This progress is already saved.");
      return { ...p, state: merged, rollback: p.state };
    });
  }
  function undo() {
    return write((p) => {
      if (!p.rollback || p.session) throw Error("No restore to undo.");
      return { ...p, state: undoMerge(p.state, p.rollback), rollback: null };
    });
  }
  function target(track: Track) {
    return write((p) => ({
      ...p,
      state: { ...p.state, track },
      rollback: null,
    }));
  }
  return {
    state,
    session,
    finished,
    rollback,
    status,
    busy,
    active,
    expired,
    stale,
    message,
    leave: () => activate(false),
    refresh,
    begin,
    step,
    reset,
    target,
    restore,
    undo,
    discard,
  };
}
export type StudyControls = ReturnType<typeof useStudy>;
