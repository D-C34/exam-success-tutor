// Turns the saved study data into the numbers shown on the statistics page.
import { ALL_TOPICS, MODULES } from "@/data/spec";
import type { Attempt, StudyState } from "./store";

/** The student's mock exam result, the starting line every score is compared with. */
export const MOCK_BASELINE = 50;

export function percentOf(scored: number, total: number): number | null {
  return total > 0 ? Math.round((scored / total) * 100) : null;
}

export function dayKey(ts: number): string {
  const d = new Date(ts);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

function shiftDays(ts: number, days: number): number {
  const d = new Date(ts);
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d.getTime();
}

function tally(attempts: Attempt[]) {
  const scored = attempts.reduce((n, a) => n + a.scored, 0);
  const total = attempts.reduce((n, a) => n + a.total, 0);
  return { questions: attempts.length, scored, total, percent: percentOf(scored, total) };
}

/** Days in a row with at least one marked question, ending today or yesterday. */
export function currentStreak(days: Set<string>, now: number): number {
  let cursor = days.has(dayKey(now)) ? now : shiftDays(now, -1);
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor = shiftDays(cursor, -1);
  }
  return streak;
}

const SIZES = [
  { label: "1–2 mark questions", min: 1, max: 2 },
  { label: "3–4 mark questions", min: 3, max: 4 },
  { label: "5+ mark questions", min: 5, max: Number.POSITIVE_INFINITY },
];

export function computeStats(state: StudyState, now: number) {
  const attempts = [...state.attempts].sort((a, b) => a.at - b.at);
  const overall = tally(attempts);
  const fullMarks = attempts.filter((a) => a.scored >= a.total).length;

  const topics = ALL_TOPICS.map((topic) => {
    const mine = attempts.filter((a) => a.topicId === topic.id);
    const last = mine[mine.length - 1];
    return {
      id: topic.id,
      title: topic.title,
      moduleId: topic.moduleId,
      ...tally(mine),
      weakSpots: state.errors.filter((e) => e.topicId === topic.id).length,
      ticked: topic.outcomes.filter((_, i) => state.confident[`${topic.id}:${i}`]).length,
      points: topic.outcomes.length,
      started: (state.threads[topic.id]?.length ?? 0) > 0,
      lastAt: last ? last.at : null,
    };
  });

  const modules = MODULES.map((module) => {
    const mine = topics.filter((t) => t.moduleId === module.id);
    const scored = mine.reduce((n, t) => n + t.scored, 0);
    const total = mine.reduce((n, t) => n + t.total, 0);
    return {
      id: module.id,
      title: module.title,
      questions: mine.reduce((n, t) => n + t.questions, 0),
      scored,
      total,
      percent: percentOf(scored, total),
      ticked: mine.reduce((n, t) => n + t.ticked, 0),
      points: mine.reduce((n, t) => n + t.points, 0),
      topicsStarted: mine.filter((t) => t.started || t.questions > 0).length,
      topicCount: mine.length,
    };
  });

  const marked = topics.filter((t) => t.percent !== null);
  // Lowest score first; with equal scores, the topic with more questions is the clearer signal.
  const weakest = [...marked].sort(
    (a, b) => (a.percent ?? 0) - (b.percent ?? 0) || b.questions - a.questions,
  );
  const strongest = [...marked].sort(
    (a, b) => (b.percent ?? 0) - (a.percent ?? 0) || b.questions - a.questions,
  );

  const mistakeCounts = new Map<string, number>();
  for (const e of state.errors) {
    for (const m of e.mistakes) mistakeCounts.set(m, (mistakeCounts.get(m) ?? 0) + 1);
  }
  const mistakes = [...mistakeCounts.entries()]
    .map(([type, count]) => ({ type, count }))
    .sort((a, b) => b.count - a.count);

  let runScored = 0;
  let runTotal = 0;
  const timeline = attempts.map((a, i) => {
    runScored += a.scored;
    runTotal += a.total;
    return {
      n: i + 1,
      at: a.at,
      percent: percentOf(a.scored, a.total) ?? 0,
      running: percentOf(runScored, runTotal) ?? 0,
    };
  });

  const days = new Set(attempts.map((a) => dayKey(a.at)));
  const last14 = Array.from({ length: 14 }, (_, i) => {
    const ts = shiftDays(now, i - 13);
    const key = dayKey(ts);
    const mine = attempts.filter((a) => dayKey(a.at) === key);
    return { key, at: ts, ...tally(mine) };
  });

  const recent = tally(attempts.slice(-5));
  const earlier = tally(attempts.slice(0, -5));

  const bySize = SIZES.map((size) => ({
    label: size.label,
    ...tally(attempts.filter((a) => a.total >= size.min && a.total <= size.max)),
  }));

  return {
    overall,
    fullMarks,
    fullMarkRate: percentOf(fullMarks, attempts.length),
    vsMocks: overall.percent === null ? null : overall.percent - MOCK_BASELINE,
    recentPercent: recent.percent,
    earlierPercent: earlier.percent,
    topics,
    modules,
    weakest,
    strongest,
    mistakes,
    timeline,
    last14,
    bySize,
    streak: currentStreak(days, now),
    activeDays: days.size,
    weakSpots: state.errors.length,
    topicsStarted: topics.filter((t) => t.started || t.questions > 0).length,
    topicCount: topics.length,
    pointsTicked: topics.reduce((n, t) => n + t.ticked, 0),
    totalPoints: topics.reduce((n, t) => n + t.points, 0),
    questionsAsked: Object.values(state.threads).reduce(
      (n, thread) => n + thread.filter((m) => m.role === "user").length,
      0,
    ),
  };
}

export type Stats = ReturnType<typeof computeStats>;
