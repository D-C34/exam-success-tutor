import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CircleCheck } from "lucide-react";
import { ALL_TOPICS, MODULES, topicSlug } from "@/data/spec";
import { useStudy } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lambda — your OCR Physics A tutor, topic by topic" },
      {
        name: "description",
        content:
          "Pick any topic from the OCR Physics A AS Level specification and get taught, hinted and strictly marked by an AI tutor.",
      },
      { property: "og:title", content: "Lambda — your OCR Physics A tutor, topic by topic" },
      {
        property: "og:description",
        content:
          "Pick any topic from the OCR Physics A AS Level specification and get taught, hinted and strictly marked by an AI tutor.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg border border-border bg-card px-4 py-3">
      <p className="font-display text-3xl font-semibold text-primary">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

function Index() {
  const study = useStudy();
  const started = ALL_TOPICS.filter((t) => (study.threads[t.id]?.length ?? 0) > 0).length;
  const totalPoints = ALL_TOPICS.reduce((n, t) => n + t.outcomes.length, 0);
  const ticked = ALL_TOPICS.reduce(
    (n, t) => n + t.outcomes.filter((_, i) => study.confident[`${t.id}:${i}`]).length,
    0,
  );
  const scored = study.attempts.reduce((n, a) => n + a.scored, 0);
  const available = study.attempts.reduce((n, a) => n + a.total, 0);

  return (
    <main className="graph-paper flex-1">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          OCR Physics A · AS Level · H156
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
          From 50% in the mocks to <span className="text-brand">the top grade</span>.
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Every topic below comes straight from your specification. Open one and Lambda will teach
          it, guide you through questions, or mark your answers the way an OCR examiner would.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Stat value={`${started} / ${ALL_TOPICS.length}`} label="topics started" />
          <Stat value={`${ticked} / ${totalPoints}`} label="specification points ticked off" />
          <Stat
            value={available > 0 ? `${Math.round((scored / available) * 100)}%` : "—"}
            label={
              available > 0
                ? `of marks earned (${scored} of ${available})`
                : "of marks earned, once you've been marked"
            }
          />
          <Stat value={String(study.errors.length)} label="weak spots logged" />
        </div>

        <Link
          to="/stats"
          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          See your full statistics <ArrowRight className="size-4" />
        </Link>

        <div className="mt-12 space-y-12">
          {MODULES.map((module) => (
            <section key={module.id} aria-labelledby={`module-${module.id}`}>
              <div className="flex items-baseline gap-3 border-b-2 border-foreground pb-2">
                <span className="font-mono text-sm text-muted-foreground">Module {module.id}</span>
                <h2 id={`module-${module.id}`} className="text-2xl font-semibold">
                  {module.title}
                </h2>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{module.summary}</p>

              <div className="mt-5 grid gap-6 md:grid-cols-2">
                {module.sections.map((section) => (
                  <div key={section.id}>
                    <h3 className="font-sans text-sm font-semibold">
                      <span className="mr-2 font-mono font-normal text-muted-foreground">
                        {section.id}
                      </span>
                      {section.title}
                    </h3>
                    <ul className="mt-2 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
                      {section.topics.map((topic) => {
                        const count = study.threads[topic.id]?.length ?? 0;
                        const done = topic.outcomes.filter(
                          (_, i) => study.confident[`${topic.id}:${i}`],
                        ).length;
                        const weak = study.errors.filter((e) => e.topicId === topic.id).length;
                        const complete = done === topic.outcomes.length;
                        return (
                          <li key={topic.id}>
                            <Link
                              to="/learn/$topicId"
                              params={{ topicId: topicSlug(topic.id) }}
                              className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-3 py-3 transition-colors hover:bg-accent"
                            >
                              <span className="font-mono text-xs text-muted-foreground">
                                {topic.id}
                              </span>
                              <span className="min-w-0">
                                <span className="block truncate text-sm font-medium">
                                  {topic.title}
                                </span>
                                <span className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground">
                                  <span className="inline-flex items-center gap-1">
                                    {complete && <CircleCheck className="size-3 text-success" />}
                                    {done} of {topic.outcomes.length} points ticked
                                  </span>
                                  {count > 0 && <span>lesson in progress</span>}
                                  {weak > 0 && (
                                    <span className="rounded-sm bg-marker px-1 text-marker-foreground">
                                      {weak} weak {weak === 1 ? "spot" : "spots"}
                                    </span>
                                  )}
                                </span>
                              </span>
                              <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-12 text-xs text-muted-foreground">
          Your lessons, ticks and weak spots are saved in this browser only. Lambda writes its own
          OCR-style questions; it doesn't have real past papers or official mark schemes.
        </p>
      </div>
    </main>
  );
}
