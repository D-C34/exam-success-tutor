import { describe, expect, it } from "vitest";
import { computeStats, currentStreak, dayKey } from "@/lib/stats";
import type { StudyState } from "@/lib/store";

const at = (day: number, hour = 12) => new Date(2026, 11, day, hour).getTime();
const now = at(19, 18);

const state: StudyState = {
  threads: {},
  confident: { "4.3.3:0": true },
  errors: [
    { id: "a", topicId: "4.3.3", at: at(18), scored: 1, total: 5, mistakes: ["Missing or wrong unit", "Calculation slip"], question: "" },
    { id: "b", topicId: "3.1.2", at: at(19), scored: 2, total: 3, mistakes: ["Missing or wrong unit"], question: "" },
  ],
  attempts: [
    { topicId: "4.3.3", scored: 1, total: 5, at: at(18) },
    { topicId: "3.1.2", scored: 2, total: 3, at: at(19, 9) },
    { topicId: "3.1.2", scored: 2, total: 2, at: at(19, 10) },
  ],
};

describe("statistics", () => {
  const stats = computeStats(state, now);

  it("scores overall as marks earned out of marks available", () => {
    expect(stats.overall).toEqual({ questions: 3, scored: 5, total: 10, percent: 50 });
    expect(stats.vsMocks).toBe(0);
    expect(stats.fullMarks).toBe(1);
  });

  it("puts the lowest-scoring topic first in the weakest list", () => {
    expect(stats.weakest.map((t) => [t.id, t.percent])).toEqual([
      ["4.3.3", 20],
      ["3.1.2", 80],
    ]);
  });

  it("counts each mistake type across weak spots, most common first", () => {
    expect(stats.mistakes).toEqual([
      { type: "Missing or wrong unit", count: 2 },
      { type: "Calculation slip", count: 1 },
    ]);
  });

  it("keeps a running score question by question", () => {
    expect(stats.timeline.map((p) => p.running)).toEqual([20, 38, 50]);
  });

  it("rolls topics up into their module", () => {
    const m4 = stats.modules.find((m) => m.id === "4");
    expect(m4?.percent).toBe(20);
    expect(m4?.ticked).toBe(1);
  });
});

describe("practice streak", () => {
  it("counts days in a row ending today", () => {
    expect(currentStreak(new Set([dayKey(at(17)), dayKey(at(18)), dayKey(at(19))]), now)).toBe(3);
  });
  it("still counts when today has no practice yet but yesterday did", () => {
    expect(currentStreak(new Set([dayKey(at(17)), dayKey(at(18))]), now)).toBe(2);
  });
  it("resets after a missed day", () => {
    expect(currentStreak(new Set([dayKey(at(16)), dayKey(at(17))]), now)).toBe(0);
  });
});
