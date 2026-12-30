import { decode, legacyKey, storageKey } from "./storage.ts";
import { initial, type State } from "./practice.ts";
import { validateSession, type Study } from "./session.ts";

import { validateMock, type Mock } from "./mock.ts";
export type Profile = Study & {
  version: 3 | 4;
  mock: Mock | null;
  token: string;
  rollback: State | null;
};
export const blank: Profile = {
  version: 3,
  mock: null,
  token: "",
  state: initial,
  session: null,
  rollback: null,
};
const dbName = "prepverse-study",
  table = "profiles",
  key = "guest";
export class Conflict extends Error {
  constructor() {
    super(
      "Progress changed in another tab. Refresh progress to continue with the latest saved set.",
    );
  }
}
function connect(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(dbName, 1);
    let blocked = false;
    req.onblocked = () => {
      blocked = true;
      reject(Error("Upgrade blocked. Close other Prepverse tabs and retry."));
    };
    req.onupgradeneeded = () => {
      if (blocked) {
        req.transaction?.abort();
        return;
      }
      req.result.createObjectStore(table);
    };
    req.onerror = () => reject(req.error);
    req.onsuccess = () => {
      const db = req.result;
      if (blocked) {
        db.close();
        return;
      }
      db.onversionchange = () => db.close();
      resolve(db);
    };
  });
}
function migrate(): Profile {
  const v2 = localStorage.getItem(storageKey);
  const v1 = v2 === null ? localStorage.getItem(legacyKey) : null;
  const state =
    v2 !== null ? decode(v2) : v1 !== null ? decode(v1, true) : initial;
  return { ...blank, state };
}
export function readProfile(raw: unknown): Profile {
  if (typeof raw !== "string" || raw.length > 420000)
    throw Error("Unreadable or oversized study data.");
  const record = JSON.parse(raw);
  if (
    !record ||
    (record.version !== 3 && record.version !== 4) ||
    typeof record.token !== "string" ||
    !record.token ||
    !("session" in record) ||
    (record.session !== null && typeof record.session !== "object")
  )
    throw Error(
      "Unknown study version. Open a compatible build to recover your data.",
    );
  const state = decode(JSON.stringify(record.state));
  const rollback =
    record.rollback === null ? null : decode(JSON.stringify(record.rollback));
  const mock = record.version === 4 ? record.mock : null;
  if (mock !== null) {
    validateMock(mock, state);
    if (!mock.submitted && (record.session || rollback))
      throw Error("Conflicting saved sets.");
  }
  return {
    version: record.version,
    mock,
    token: record.token,
    state,
    rollback,
    session: record.session,
  };
}

// Compare, mutate and verify under one exclusive transaction. A new token also
// invalidates delayed writes from tabs that were asleep during reset or restore.
// Downloads never block grading. Only deletion takes the exclusive draft guard.
export const draftGuard = "prepverse-draft-guard";
export async function transaction(
  expected?: string,
  change?: (profile: Profile) => Profile,
): Promise<Profile> {
  if (change && globalThis.navigator?.locks)
    return navigator.locks.request(draftGuard, { mode: "shared" }, () =>
      commit(expected, change),
    );
  return commit(expected, change);
}
async function commit(
  expected?: string,
  change?: (profile: Profile) => Profile,
): Promise<Profile> {
  const db = await connect();
  try {
    return await new Promise<Profile>((resolve, reject) => {
      const tx = db.transaction(table, "readwrite");
      const store = tx.objectStore(table);
      const get = store.get(key);
      let result: Profile;
      let cause: unknown;
      tx.oncomplete = () => resolve(result);
      tx.onabort = () =>
        reject(cause ?? tx.error ?? Error("Study transaction interrupted."));
      get.onsuccess = () => {
        try {
          const current =
            get.result === undefined ? undefined : readProfile(get.result);
          if (change && (!current || current.token !== expected))
            throw new Conflict();
          if (!change && current) {
            result = current;
            return;
          }
          const candidate = change && current ? change(current) : migrate();
          if (candidate.session)
            validateSession(candidate.session, candidate.state);
          const raw = JSON.stringify({
            ...candidate,
            token: crypto.randomUUID(),
          });
          result = readProfile(raw);
          store.put(raw, key);
          const verify = store.get(key);
          verify.onsuccess = () => {
            if (verify.result !== raw) {
              cause = Error("Write verification failed.");
              tx.abort();
            }
          };
        } catch (error) {
          cause = error;
          tx.abort();
        }
      };
    });
  } finally {
    db.close();
  }
}
export function storageError(e: unknown) {
  if (e instanceof DOMException) {
    switch (e.name) {
      case "VersionError":
        return "A newer database exists. Use the newer app.";
      case "QuotaExceededError":
        return "Storage is full. Free some space and retry.";
      default:
        return "Browser storage is unavailable. Check permissions and retry.";
    }
  }
  if (e instanceof SyntaxError)
    return "Unreadable study data. The original is preserved.";
  return e instanceof Error ? e.message : "Could not save. Please retry.";
}
