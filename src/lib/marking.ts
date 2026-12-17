// Marks awarded by the tutor arrive as a hidden trailer on its reply:
//   [[MARK {"scored":2,"total":3,"mistakes":["Missing or wrong unit"],"question":"..."}]]

export const MISTAKE_TYPES = [
  "Missing or wrong unit",
  "Unit conversion",
  "Significant figures",
  "Missed mark scheme keyword",
  "Wrong or missing equation",
  "Rearranging or algebra slip",
  "Calculation slip",
  "Vague explanation",
  "Definition not precise",
  "Graph gradient or uncertainty",
  "Practical method detail",
  "Misread the question",
] as const;

export type MarkResult = {
  scored: number;
  total: number;
  mistakes: string[];
  question: string;
};

const MARK_RE = /\[\[MARK\s*(\{[\s\S]*?\})\s*\]\]/;

/** Text safe to show while a reply is still streaming: hides a trailer that has started. */
export function visibleText(text: string): string {
  const full = text.replace(MARK_RE, "");
  const start = full.indexOf("[[MARK");
  const cut = start === -1 ? full : full.slice(0, start);
  // hide a trailer whose opening brackets are only partly streamed
  return cut.replace(/\[{1,2}M?A?R?K?$/, "").trimEnd();
}

export function extractMark(text: string): { clean: string; mark: MarkResult | null } {
  const clean = visibleText(text);
  const match = MARK_RE.exec(text);
  if (!match || !match[1]) return { clean, mark: null };
  try {
    const raw: unknown = JSON.parse(match[1]);
    if (typeof raw !== "object" || raw === null) return { clean, mark: null };
    const rec = raw as Record<string, unknown>;
    const scored = Number(rec["scored"]);
    const total = Number(rec["total"]);
    if (!Number.isFinite(scored) || !Number.isFinite(total) || total <= 0) {
      return { clean, mark: null };
    }
    const mistakes = Array.isArray(rec["mistakes"])
      ? rec["mistakes"].filter((m): m is string => typeof m === "string").slice(0, 6)
      : [];
    const question = typeof rec["question"] === "string" ? rec["question"].slice(0, 200) : "";
    return {
      clean,
      mark: { scored: Math.max(0, Math.min(scored, total)), total, mistakes, question },
    };
  } catch {
    return { clean, mark: null };
  }
}

/** Any question scoring less than full marks goes into the weak-spots log. */
export function shouldLog(mark: MarkResult): boolean {
  return mark.scored < mark.total;
}
