"use client";
import { prepare } from "../lib/subjectBank";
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

import {
  startMock,
  preview,
  transition,
  due,
  type Setup,
  type Action,
} from "../lib/mock";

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
  const { state, session, rollback, mock } = profile;
  const [showMock, displayMock] = useState(false);
  const draft = mock && !mock.submitted ? mock : null;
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
    displayMock(false);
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

  async function write(change: (p: Profile) => Profile, load?: () => string[]) {
    if (pending.current || stale || status === "loading") return false;
    pending.current = true;
    lock(true);
    tell("");
    try {
      // Never await network inside IndexedDB. The token guards this preflight.
      if (load) await prepare(load());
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
  async function beginMock(setup: Setup) {
    if (status !== "local") return;
    const ok = await write(
      (p) => {
        if (p.session || (p.mock && !p.mock.submitted))
          throw Error("Resume or discard your saved set first.");
        return {
          ...p,
          version: 4,
          rollback: null,
          ...startMock(p.state, setup, crypto.randomUUID(), Date.now()),
        };
      },
      () => preview(state, setup).selected.map((q) => q.id),
    );
    if (ok) {
      finish(null);
      activate(false);
      displayMock(true);
    }
  }
  async function mockStep(action: Action) {
    let submitted = false;
    const ok = await write(
      (p) => {
        const next = transition(p, action, Date.now());
        submitted = !!next.mock?.submitted;
        return { ...p, ...next };
      },
      action.type === "resume"
        ? () => draft?.plan.map((q) => q.id) ?? []
        : undefined,
    );
    if (ok)
      displayMock(
        submitted || (action.type !== "leave" && action.type !== "discard"),
      );
    return ok;
  }
  // Reconcile on wake and return as well as during a visible round. A failed
  // transaction waits for explicit retry instead of looping on storage errors.
  useEffect(() => {
    if (
      !draft ||
      !draft.deadline ||
      stale ||
      busy ||
      message ||
      status !== "local"
    )
      return;
    function reconcile() {
      if (draft && due(draft, Date.now())) void mockStep({ type: "expire" });
    }
    reconcile();
    const timer = setInterval(reconcile, 500);
    document.addEventListener("visibilitychange", reconcile);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", reconcile);
    };
  }, [draft, stale, busy, message, status, profile.token]);

  async function begin(title: string, requests: Request[], seconds: number) {
    if (session || draft) {
      tell("Resume or discard your saved set first.");
      window.scrollTo(0, 0);
      return;
    }
    const started = await write(
      (p) => {
        const set = startSet(
          p.state,
          title,
          requests,
          seconds,
          crypto.randomUUID(),
          Date.now(),
        );
        if (status !== "local" && set.session.opening.kind === "fresh")
          throw Error(
            "A fresh check needs working storage. Choose public practice instead.",
          );
        return { ...p, ...set, rollback: null };
      },
      () =>
        startSet(
          state,
          title,
          requests,
          seconds,
          "preview",
          Date.now(),
        ).session.plan.map((q) => q.itemId),
    );
    if (started) {
      finish(null);
      displayMock(false);
      activate(true);
    }
  }
  async function step(action: Step) {
    const now = Date.now();
    const ok = await write(
      (p) => ({
        ...p,
        ...advance(p, action, now, crypto.randomUUID()),
      }),
      action.type === "resume"
        ? () => session?.plan.map((q) => q.itemId) ?? []
        : undefined,
    );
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
      if (p.session || (p.mock && !p.mock.submitted))
        throw Error("Finish or discard your saved set first.");
      const merged = mergeProgress(p.state, incoming);
      if (JSON.stringify(merged) === JSON.stringify(p.state))
        throw Error("This progress is already saved.");
      return { ...p, state: merged, mock: null, rollback: p.state };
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
    draft,
    mock,
    showMock,
    displayMock,
    beginMock,
    mockStep,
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
