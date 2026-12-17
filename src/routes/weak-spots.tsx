import { createFileRoute, Link } from "@tanstack/react-router";
import { Target, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ALL_TOPICS, topicSlug } from "@/data/spec";
import { removeError, useStudy } from "@/lib/store";

export const Route = createFileRoute("/weak-spots")({
  head: () => ({
    meta: [
      { title: "Weak spots — Lambda physics tutor" },
      {
        name: "description",
        content:
          "Every question you dropped marks on, grouped by OCR Physics A topic and mistake type, ready to drill.",
      },
      { property: "og:title", content: "Weak spots — Lambda physics tutor" },
      {
        property: "og:description",
        content:
          "Every question you dropped marks on, grouped by OCR Physics A topic and mistake type, ready to drill.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: WeakSpots,
});

function WeakSpots() {
  const { errors } = useStudy();

  const byTopic = ALL_TOPICS.map((topic) => ({
    topic,
    entries: errors.filter((e) => e.topicId === topic.id),
  }))
    .filter((g) => g.entries.length > 0)
    .sort((a, b) => b.entries.length - a.entries.length);

  const typeCounts = new Map<string, number>();
  for (const e of errors) for (const m of e.mistakes) typeCounts.set(m, (typeCounts.get(m) ?? 0) + 1);
  const types = [...typeCounts.entries()].sort((a, b) => b[1] - a[1]);
  const worst = byTopic[0];

  return (
    <main className="graph-paper flex-1">
      <div className="mx-auto max-w-4xl px-4 py-10">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:flex sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-3xl font-semibold sm:text-4xl">Weak spots</h1>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              Every question where Lambda marked you below full marks lands here, with the kind of
              mistake that cost you.
            </p>
          </div>
          {worst && (
            <Button asChild size="lg" className="shrink-0">
              <Link
                to="/learn/$topicId"
                params={{ topicId: topicSlug(worst.topic.id) }}
                search={{ mode: "examiner", start: "drill" }}
              >
                <Target /> Drill my weaknesses
              </Link>
            </Button>
          )}
        </div>

        {errors.length === 0 ? (
          <div className="mt-10 rounded-lg border border-dashed border-border bg-card p-8 text-center">
            <p className="font-display text-xl font-semibold">Nothing logged yet</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              Open a topic, switch to Examiner, and answer a question. Anything short of full marks
              is saved here automatically.
            </p>
            <Button asChild variant="outline" className="mt-5">
              <Link to="/">Choose a topic</Link>
            </Button>
          </div>
        ) : (
          <>
            {types.length > 0 && (
              <section className="mt-8">
                <h2 className="font-sans text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  How you lose marks
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {types.map(([type, count]) => (
                    <li
                      key={type}
                      className="rounded-md border border-border bg-card px-3 py-1.5 text-sm"
                    >
                      {type}
                      <span className="ml-2 font-mono text-xs text-muted-foreground">×{count}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="mt-8 space-y-6">
              {byTopic.map(({ topic, entries }) => (
                <section key={topic.id} className="rounded-lg border border-border bg-card">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border px-4 py-3">
                    <h2 className="min-w-0 truncate font-sans text-base font-semibold">
                      <span className="mr-2 font-mono text-sm font-normal text-muted-foreground">
                        {topic.id}
                      </span>
                      {topic.title}
                    </h2>
                    <Button asChild variant="outline" size="sm" className="shrink-0">
                      <Link
                        to="/learn/$topicId"
                        params={{ topicId: topicSlug(topic.id) }}
                        search={{ mode: "examiner", start: "drill" }}
                      >
                        Drill this topic
                      </Link>
                    </Button>
                  </div>
                  <ul className="divide-y divide-border">
                    {entries.map((entry) => (
                      <li
                        key={entry.id}
                        className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 px-4 py-3"
                      >
                        <span className="rounded-md bg-marker px-2 py-1 font-mono text-xs font-medium text-marker-foreground">
                          {entry.scored}/{entry.total}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm">{entry.question || "Marked question"}</p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {entry.mistakes.length > 0
                              ? entry.mistakes.join(" · ")
                              : "No mistake type recorded"}
                            {" · "}
                            {new Date(entry.at).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                            })}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label="Remove from weak spots"
                          onClick={() => removeError(entry.id)}
                        >
                          <Trash2 />
                        </Button>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
