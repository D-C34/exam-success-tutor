import { describe, expect, it } from "vitest";
import { extractMark, shouldLog, visibleText } from "@/lib/marking";

describe("weak-spot logging rule", () => {
  it("logs a question scored below full marks", () => {
    expect(shouldLog({ scored: 2, total: 3, mistakes: [], question: "" })).toBe(true);
  });
  it("does not log a question with full marks", () => {
    expect(shouldLog({ scored: 3, total: 3, mistakes: [], question: "" })).toBe(false);
  });
});

describe("mark trailer", () => {
  const reply =
    'M1 awarded. A0: unit missing.\n\n[[MARK {"scored":2,"total":3,"mistakes":["Missing or wrong unit"],"question":"Find v"}]]';

  it("reads the marks and hides the trailer from the student", () => {
    const { clean, mark } = extractMark(reply);
    expect(clean).toBe("M1 awarded. A0: unit missing.");
    expect(mark).toEqual({
      scored: 2,
      total: 3,
      mistakes: ["Missing or wrong unit"],
      question: "Find v",
    });
  });
  it("hides a half-streamed trailer", () => {
    expect(visibleText('Good.\n\n[[MARK {"scored":2,')).toBe("Good.");
    expect(visibleText("Good.\n\n[[MA")).toBe("Good.");
  });
  it("returns no mark for an ordinary reply", () => {
    expect(extractMark("Just teaching.").mark).toBeNull();
  });
});
