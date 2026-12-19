import { createFileRoute, Link } from "@tanstack/react-router";
import { ALL_TOPICS, topicSlug } from "@/data/spec";
import { computeStats, MOCK_BASELINE } from "@/lib/stats";
import { useStudy } from "@/lib/store";

const title = "Statistics — Lambda physics tutor";
const description =
  "Your marks, progress through the OCR Physics A specification, practice streak and the mistakes that cost you most.";

export const Route = createFileRoute("/stats")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: StatsPage,
});

const pct = (value: number | null) => (value === null ? "—" : `${value}%`);
const shortDate = (ts: number) =>
  new Date(ts).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

function Tile({ value, label, hint }: { value: string; label: string; hint?: string }) {
  return (
    <div className="rounded-lg border border-border bg-card px-4 py-3">
      <p className="font-display text-3xl font-semibold text-primary">{value}</p>
      <p className="mt-1 text-xs font-medium">{label}</p>
      {hint && <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function Bar({ value, className }: { value: number; className: string }) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-muted">
      <div
        className={`h-full rounded-full ${className}`}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}

function Panel({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-border bg-card p-5">
      <h2 className="font-sans text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        {heading}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function StatsPage() {
  const study = useStudy();
  const stats = computeStats(study, Date.now());
  const { overall } = stats;
  const active = stats.topics.filter((t) => t.questions > 0 || t.ticked > 0 || t.started);
  const busiest = Math.max(1, ...stats.last14.map((d) => d.questions));
  const mostMistakes = Math.max(1, ...stats.mistakes.map((m) => m.count));

  return (
    <main className="graph-paper flex-1">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-semibold sm:text-4xl">
          Your <span className="text-brand">statistics</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Everything Lambda has marked, compared with the {MOCK_BASELINE}% you scored in your mocks.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Tile
            value={pct(overall.percent)}
            label="Overall score"
            hint={
              stats.vsMocks === null
                ? "Answer an Examiner question to start"
                : `${stats.vsMocks >= 0 ? "+" : ""}${stats.vsMocks} points against your mocks`
            }
          />
          <Tile
            value={String(overall.questions)}
            label="Questions marked"
            hint={`${overall.scored} of ${overall.total} marks earned`}
          />
          <Tile
            value={pct(stats.fullMarkRate)}
            label="Full-mark answers"
            hint={`${stats.fullMarks} with every mark`}
          />
          <Tile
            value={pct(stats.recentPercent)}
            label="Last 5 questions"
            hint={stats.earlierPercent === null ? "" : `${stats.earlierPercent}% before that`}
          />
          <Tile
            value={`${stats.streak}`}
            label={stats.streak === 1 ? "Day streak" : "Days streak"}
            hint={`${stats.activeDays} days practised in total`}
          />
          <Tile value={`${stats.topicsStarted} / ${stats.topicCount}`} label="Topics started" />
          <Tile
            value={`${stats.pointsTicked} / ${stats.totalPoints}`}
            label="Specification points ticked"
          />
          <Tile
            value={String(stats.weakSpots)}
            label="Weak spots open"
            hint={`${stats.questionsAsked} messages sent to Lambda`}
          />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Panel heading="Score by module">
            <ul className="space-y-4">
              {stats.modules.map((m) => (
                <li key={m.id}>
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 text-sm">
                    <span className="min-w-0 truncate">
                      <span className="mr-2 font-mono text-xs text-muted-foreground">
                        Module {m.id}
                      </span>
                      {m.title}
                    </span>
                    <span className="font-mono">{pct(m.percent)}</span>
                  </div>
                  <div className="mt-2">
                    <Bar value={m.percent ?? 0} className="bg-brand" />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {m.questions} questions · {m.ticked} of {m.points} points ticked ·{" "}
                    {m.topicsStarted} of {m.topicCount} topics started
                  </p>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel heading="Last 14 days">
            <div className="flex h-40 items-end gap-1.5">
              {stats.last14.map((d) => (
                <div key={d.key} className="flex h-full min-w-0 flex-1 flex-col justify-end">
                  <div
                    title={`${shortDate(d.at)}: ${d.questions} questions${d.percent === null ? "" : `, ${d.percent}%`}`}
                    className={d.questions > 0 ? "rounded-t-sm bg-chart-1" : "rounded-t-sm bg-muted"}
                    style={{ height: `${d.questions > 0 ? (d.questions / busiest) * 100 : 3}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-between font-mono text-xs text-muted-foreground">
              <span>{stats.last14[0] ? shortDate(stats.last14[0].at) : ""}</span>
              <span>Questions marked each day</span>
              <span>Today</span>
            </div>
          </Panel>

          <Panel heading="How you lose marks">
            {stats.mistakes.length === 0 ? (
              <p className="text-sm text-muted-foreground">No mistakes logged yet.</p>
            ) : (
              <ul className="space-y-3">
                {stats.mistakes.map((m) => (
                  <li key={m.type}>
                    <div className="flex justify-between gap-3 text-sm">
                      <span className="min-w-0 truncate">{m.type}</span>
                      <span className="font-mono text-muted-foreground">×{m.count}</span>
                    </div>
                    <div className="mt-1.5">
                      <Bar value={(m.count / mostMistakes) * 100} className="bg-marker" />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <Panel heading="Score by question size">
            <ul className="space-y-4">
              {stats.bySize.map((s) => (
                <li key={s.label}>
                  <div className="flex justify-between gap-3 text-sm">
                    <span>{s.label}</span>
                    <span className="font-mono">
                      {pct(s.percent)}
                      <span className="ml-2 text-xs text-muted-foreground">
                        {s.questions} answered
                      </span>
                    </span>
                  </div>
                  <div className="mt-1.5">
                    <Bar value={s.percent ?? 0} className="bg-chart-4" />
                  </div>
                </li>
              ))}
            </ul>
            {stats.weakest[0] && stats.strongest[0] && (
              <p className="mt-5 text-sm text-muted-foreground">
                Strongest topic: <span className="text-success">{stats.strongest[0].id}</span> (
                {stats.strongest[0].percent}%). Weakest:{" "}
                <span className="text-marker">{stats.weakest[0].id}</span> (
                {stats.weakest[0].percent}%).
              </p>
            )}
          </Panel>
        </div>

        <div className="mt-6">
          <Panel heading="Topic by topic, weakest first">
            {active.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Nothing yet. <Link to="/" className="text-primary underline">Choose a topic</Link>{" "}
                and answer a question in Examiner mode.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-xl text-left text-sm">
                  <thead className="text-xs text-muted-foreground">
                    <tr>
                      <th className="pb-2 font-medium">Topic</th>
                      <th className="pb-2 font-medium">Score</th>
                      <th className="pb-2 font-medium">Marks</th>
                      <th className="pb-2 font-medium">Questions</th>
                      <th className="pb-2 font-medium">Weak spots</th>
                      <th className="pb-2 font-medium">Ticked</th>
                      <th className="pb-2 font-medium">Last marked</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {[...active]
                      .sort((a, b) => (a.percent ?? 101) - (b.percent ?? 101))
                      .map((t) => (
                        <tr key={t.id}>
                          <td className="py-2 pr-3">
                            <Link
                              to="/learn/$topicId"
                              params={{ topicId: topicSlug(t.id) }}
                              className="hover:text-primary hover:underline"
                            >
                              <span className="mr-2 font-mono text-xs text-muted-foreground">
                                {t.id}
                              </span>
                              {t.title}
                            </Link>
                          </td>
                          <td className="py-2 pr-3 font-mono">{pct(t.percent)}</td>
                          <td className="py-2 pr-3 font-mono">
                            {t.scored}/{t.total}
                          </td>
                          <td className="py-2 pr-3 font-mono">{t.questions}</td>
                          <td className="py-2 pr-3 font-mono">{t.weakSpots}</td>
                          <td className="py-2 pr-3 font-mono">
                            {t.ticked}/{t.points}
                          </td>
                          <td className="py-2 text-muted-foreground">
                            {t.lastAt === null ? "—" : shortDate(t.lastAt)}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
            <p className="mt-4 text-xs text-muted-foreground">
              {ALL_TOPICS.length - active.length} topics not started yet.
            </p>
          </Panel>
        </div>
      </div>
    </main>
  );
}
