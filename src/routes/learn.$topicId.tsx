import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ChevronDown, ChevronLeft } from "lucide-react";
import { useCallback } from "react";
import { z } from "zod";
import { MathText } from "@/components/tex";
import { TutorChat } from "@/components/tutor-chat";
import { Checkbox } from "@/components/ui/checkbox";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { findTopic, type Topic } from "@/data/spec";
import { getState, toggleConfident, useStudy, type TutorMode } from "@/lib/store";

const searchSchema = z.object({
  mode: z.string().optional(),
  start: z.string().optional(),
});

export const Route = createFileRoute("/learn/$topicId")({
  validateSearch: searchSchema,
  loader: ({ params }) => {
    const topic = findTopic(params.topicId);
    if (!topic) throw notFound();
    return { id: topic.id, title: topic.title };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.id} ${loaderData.title} — Lambda physics tutor`
      : "Topic — Lambda physics tutor";
    const description = loaderData
      ? `Learn OCR Physics A ${loaderData.id} ${loaderData.title} with an AI tutor that teaches, hints and marks like an examiner.`
      : "Learn an OCR Physics A topic with an AI tutor.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: LearnPage,
  notFoundComponent: () => (
    <main className="mx-auto max-w-md flex-1 px-4 py-20 text-center">
      <h1 className="text-2xl font-semibold">That topic isn't in the specification</h1>
      <Link to="/" className="mt-4 inline-block text-sm font-medium text-primary underline">
        Back to all topics
      </Link>
    </main>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <main className="mx-auto max-w-md flex-1 px-4 py-20 text-center">
      <h1 className="text-2xl font-semibold">This lesson didn't load</h1>
      <p className="mt-2 text-sm text-muted-foreground">{error instanceof Error ? error.message : "Try reloading the page."}</p>
    </main>
  ),
});

function drillPrompt(topic: Topic): string {
  const errors = getState().errors.filter((e) => e.topicId === topic.id);
  const types = [...new Set(errors.flatMap((e) => e.mistakes))];
  const questions = errors
    .slice(0, 5)
    .map((e) => e.question)
    .filter((q) => q !== "");
  return [
    `Drill my weaknesses in ${topic.id} ${topic.title}.`,
    types.length > 0 ? `The mistakes I keep making: ${types.join("; ")}.` : "",
    questions.length > 0 ? `Questions I dropped marks on: ${questions.join(" | ")}.` : "",
    "Give me one new exam question at a time that targets these, and mark each answer strictly.",
  ]
    .filter((line) => line !== "")
    .join("\n");
}

function OutcomeList({ topic }: { topic: Topic }) {
  const study = useStudy();
  return (
    <ul className="space-y-3">
      {topic.outcomes.map((outcome, i) => {
        const key = `${topic.id}:${i}`;
        const id = `outcome-${i}`;
        return (
          <li key={key} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
            <Checkbox
              id={id}
              checked={study.confident[key] === true}
              onCheckedChange={() => toggleConfident(key)}
              className="mt-0.5"
            />
            <label htmlFor={id} className="min-w-0 cursor-pointer text-sm leading-relaxed">
              <span className="mr-1 font-mono text-xs text-muted-foreground">
                ({String.fromCharCode(97 + i)})
              </span>
              <MathText text={outcome} />
            </label>
          </li>
        );
      })}
    </ul>
  );
}

function LearnPage() {
  const { topicId } = Route.useParams();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const topic = findTopic(topicId);

  const mode: TutorMode =
    search.mode === "hints" || search.mode === "examiner" ? search.mode : "teach";

  const setMode = useCallback(
    (next: TutorMode) => {
      void navigate({ to: ".", search: (prev) => ({ ...prev, mode: next }), replace: true });
    },
    [navigate],
  );
  const clearStart = useCallback(() => {
    void navigate({
      to: ".",
      search: (prev) => (prev.mode ? { mode: prev.mode } : {}),
      replace: true,
    });
  }, [navigate]);

  if (!topic) return null;

  const outcomesHeading = (
    <>
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
        {topic.sectionTitle}
      </p>
      <h1 className="mt-1 text-xl font-semibold">
        {topic.id} {topic.title}
      </h1>
    </>
  );

  return (
    <main className="flex h-[calc(100dvh-3.5rem)] min-h-0 flex-col lg:flex-row">
      <aside className="hidden w-88 shrink-0 overflow-y-auto border-r border-border bg-card p-5 lg:block">
        <Link
          to="/"
          className="mb-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="size-3" /> All topics
        </Link>
        {outcomesHeading}
        <p className="mb-4 mt-4 text-xs text-muted-foreground">
          What the specification says you must know. Tick each one when you could answer an exam
          question on it.
        </p>
        <OutcomeList topic={topic} />
        {topic.note && (
          <p className="mt-4 rounded-md bg-marker px-3 py-2 text-xs text-marker-foreground">
            {topic.note}
          </p>
        )}
      </aside>

      <Collapsible className="border-b border-border bg-card lg:hidden">
        <CollapsibleTrigger className="group grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 text-left">
          <span className="min-w-0">
            <span className="block truncate font-display text-base font-semibold">
              {topic.id} {topic.title}
            </span>
            <span className="text-xs text-muted-foreground">What you need to know</span>
          </span>
          <ChevronDown className="size-4 shrink-0 transition-transform group-data-[state=open]:rotate-180" />
        </CollapsibleTrigger>
        <CollapsibleContent className="max-h-[45dvh] overflow-y-auto px-4 pb-4">
          <OutcomeList topic={topic} />
        </CollapsibleContent>
      </Collapsible>

      <TutorChat
        key={topic.id}
        topic={topic}
        mode={mode}
        onModeChange={setMode}
        autoSend={search.start === "drill" ? drillPrompt(topic) : null}
        onAutoSent={clearStart}
      />
    </main>
  );
}
