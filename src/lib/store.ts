// All saved study data lives in this browser, read and written only through this module,
// so it can later move to a database without touching the screens.
import { useSyncExternalStore } from "react";
import { shouldLog, type MarkResult } from "./marking";

export type TutorMode = "teach" | "hints" | "examiner";

export type ChatPart = { type: "text"; text: string } | { type: "image" };

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  parts: ChatPart[];
  mark?: MarkResult;
};

export type ErrorEntry = MarkResult & { id: string; topicId: string; at: number };
export type Attempt = { topicId: string; scored: number; total: number; at: number };

export type StudyState = {
  threads: Record<string, ChatMessage[]>;
  confident: Record<string, boolean>;
  errors: ErrorEntry[];
  attempts: Attempt[];
};

const KEY = "lambda-physics-tutor-v1";
const EMPTY: StudyState = { threads: {}, confident: {}, errors: [], attempts: [] };

let state: StudyState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...EMPTY, ...(JSON.parse(raw) as Partial<StudyState>) };
  } catch {
    state = EMPTY;
  }
}

function commit(next: StudyState) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // storage full or unavailable: keep working in memory
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getState(): StudyState {
  load();
  return state;
}

export function useStudy(): StudyState {
  return useSyncExternalStore(subscribe, getState, () => EMPTY);
}

export function appendMessage(topicId: string, message: ChatMessage) {
  const s = getState();
  commit({
    ...s,
    threads: { ...s.threads, [topicId]: [...(s.threads[topicId] ?? []), message] },
  });
}

export function clearThread(topicId: string) {
  const s = getState();
  const threads = { ...s.threads };
  delete threads[topicId];
  commit({ ...s, threads });
}

export function toggleConfident(key: string) {
  const s = getState();
  commit({ ...s, confident: { ...s.confident, [key]: !s.confident[key] } });
}

/** Records a marked answer; anything below full marks is also logged as a weak spot. */
export function recordMark(topicId: string, mark: MarkResult): boolean {
  const s = getState();
  const at = Date.now();
  const logged = shouldLog(mark);
  commit({
    ...s,
    attempts: [...s.attempts, { topicId, scored: mark.scored, total: mark.total, at }],
    errors: logged
      ? [{ ...mark, id: crypto.randomUUID(), topicId, at }, ...s.errors]
      : s.errors,
  });
  return logged;
}

export function removeError(id: string) {
  const s = getState();
  commit({ ...s, errors: s.errors.filter((e) => e.id !== id) });
}

export function messageText(message: ChatMessage): string {
  return message.parts
    .map((p) => (p.type === "text" ? p.text : ""))
    .join("")
    .trim();
}
