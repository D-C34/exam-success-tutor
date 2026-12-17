import { createMathPlugin } from "@streamdown/math";
import { ImagePlus, RotateCcw, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputButton,
  PromptInputFooter,
  PromptInputHeader,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
  usePromptInputAttachments,
  type PromptInputMessage,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Topic } from "@/data/spec";
import { extractMark, visibleText, type MarkResult } from "@/lib/marking";
import {
  appendMessage,
  clearThread,
  getState,
  messageText,
  recordMark,
  useStudy,
  type ChatMessage,
  type TutorMode,
} from "@/lib/store";
import { cn } from "@/lib/utils";
import { LambdaMark } from "./logo";

const mathPlugins = { math: createMathPlugin({ singleDollarTextMath: true }) };

const MODES: { value: TutorMode; label: string; blurb: string }[] = [
  { value: "teach", label: "Teach me", blurb: "Explains each point, then checks you understood." },
  { value: "hints", label: "Hints only", blurb: "Guides you step by step without giving the answer." },
  { value: "examiner", label: "Examiner", blurb: "Sets questions and marks strictly, mark by mark." },
];

const QUICK_PROMPTS: Record<TutorMode, string[]> = {
  teach: [
    "Teach me this topic from the start",
    "What are the definitions I must know word for word?",
    "Where do students usually lose marks here?",
  ],
  hints: [
    "Give me a question and guide me through it",
    "I'm stuck. Give me the first hint",
    "Which equation should I start with?",
  ],
  examiner: [
    "Give me an exam question",
    "Give me a 6-mark explain question",
    "Give me a practical skills question",
  ],
};

type Status = "ready" | "submitted" | "streaming" | "error";

async function shrinkImage(dataUrl: string): Promise<string> {
  const img = new Image();
  img.src = dataUrl;
  await img.decode();
  const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return dataUrl;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.85);
}

function AttachmentStrip() {
  const attachments = usePromptInputAttachments();
  if (attachments.files.length === 0) return null;
  return (
    <PromptInputHeader>
      <div className="flex flex-wrap gap-2 p-1">
        {attachments.files.map((file) => (
          <div key={file.id} className="relative">
            <img
              src={file.url}
              alt={file.filename ?? "Attached photo"}
              className="size-16 rounded-md border border-border object-cover"
            />
            <button
              type="button"
              onClick={() => attachments.remove(file.id)}
              aria-label="Remove photo"
              className="absolute -right-1.5 -top-1.5 rounded-full bg-foreground p-0.5 text-background"
            >
              <X className="size-3" />
            </button>
          </div>
        ))}
      </div>
    </PromptInputHeader>
  );
}

function AddPhotoButton() {
  const attachments = usePromptInputAttachments();
  return (
    <PromptInputButton onClick={() => attachments.openFileDialog()} aria-label="Add a photo of your working">
      <ImagePlus />
      <span className="hidden sm:inline">Photo of working</span>
    </PromptInputButton>
  );
}

function MarkBadge({ mark }: { mark: MarkResult }) {
  const full = mark.scored >= mark.total;
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <span
        className={cn(
          "rounded-md px-2 py-1 font-mono font-medium",
          full ? "bg-success text-success-foreground" : "bg-marker text-marker-foreground",
        )}
      >
        {mark.scored} / {mark.total} marks
      </span>
      {mark.mistakes.map((m) => (
        <span key={m} className="rounded-md border border-border px-2 py-1 text-muted-foreground">
          {m}
        </span>
      ))}
      {!full && <span className="text-muted-foreground">Saved to weak spots</span>}
    </div>
  );
}

export function TutorChat({
  topic,
  mode,
  onModeChange,
  autoSend,
  onAutoSent,
}: {
  topic: Topic;
  mode: TutorMode;
  onModeChange: (mode: TutorMode) => void;
  autoSend: string | null;
  onAutoSent: () => void;
}) {
  const study = useStudy();
  const messages = study.threads[topic.id] ?? [];
  const [status, setStatus] = useState<Status>("ready");
  const [streamed, setStreamed] = useState("");
  const [failure, setFailure] = useState<string | null>(null);
  const images = useRef(new Map<string, string[]>());
  const abort = useRef<AbortController | null>(null);
  const composer = useRef<HTMLDivElement>(null);
  const busy = status === "submitted" || status === "streaming";

  const focusComposer = useCallback(() => {
    composer.current?.querySelector("textarea")?.focus();
  }, []);

  useEffect(() => {
    focusComposer();
  }, [focusComposer, topic.id]);

  const send = useCallback(
    async (text: string, photos: string[] = []) => {
      const trimmed = text.trim();
      if ((trimmed === "" && photos.length === 0) || abort.current) return;

      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        parts: [
          { type: "text", text: trimmed },
          ...photos.map(() => ({ type: "image" as const })),
        ],
      };
      if (photos.length > 0) images.current.set(userMessage.id, photos);
      appendMessage(topic.id, userMessage);

      const history = (getState().threads[topic.id] ?? []).slice(-30).map((m) => ({
        role: m.role,
        text: messageText(m),
        images: images.current.get(m.id) ?? [],
      }));

      const controller = new AbortController();
      abort.current = controller;
      setFailure(null);
      setStreamed("");
      setStatus("submitted");

      let full = "";
      let problem: string | null = null;
      try {
        const response = await fetch("/api/tutor", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ topicId: topic.id, mode, messages: history }),
          signal: controller.signal,
        });
        if (!response.ok || !response.body) {
          const data = (await response.json().catch(() => null)) as { error?: string } | null;
          problem = data?.error ?? "The tutor couldn't reply this time. Try sending it again.";
        } else {
          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let buffer = "";
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() ?? "";
            for (const raw of lines) {
              if (raw.trim() === "") continue;
              const event = JSON.parse(raw) as { t: string; text?: string; message?: string };
              if (event.t === "delta" && event.text) {
                full += event.text;
                setStreamed(full);
                setStatus("streaming");
              } else if (event.t === "error") {
                problem = event.message ?? "The tutor's reply was cut off.";
              }
            }
          }
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error);
          problem = "The connection dropped before the tutor finished. Try sending it again.";
        }
      }

      abort.current = null;
      const { clean, mark } = extractMark(full);
      if (clean !== "") {
        appendMessage(topic.id, {
          id: crypto.randomUUID(),
          role: "assistant",
          parts: [{ type: "text", text: clean }],
          ...(mark ? { mark } : {}),
        });
        if (mark && recordMark(topic.id, mark)) {
          toast(`${mark.scored} / ${mark.total} — saved to your weak spots`);
        }
      }
      setStreamed("");
      setFailure(problem);
      setStatus(problem ? "error" : "ready");
      focusComposer();
    },
    [focusComposer, mode, topic.id],
  );

  // A drill link arrives with a first message to send (see the learn route).
  const autoSent = useRef(false);
  useEffect(() => {
    if (!autoSend || autoSent.current) return;
    autoSent.current = true;
    void send(autoSend);
    onAutoSent();
  }, [autoSend, onAutoSent, send]);

  const handleSubmit = async (message: PromptInputMessage) => {
    const photos = await Promise.all(
      message.files
        .filter((f) => f.mediaType.startsWith("image/") && f.url.startsWith("data:"))
        .map((f) => shrinkImage(f.url)),
    );
    void send(message.text, photos);
  };

  const live = visibleText(streamed);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border px-4 py-2">
        <ToggleGroup
          type="single"
          value={mode}
          onValueChange={(value) => {
            if (value === "teach" || value === "hints" || value === "examiner") onModeChange(value);
          }}
          variant="outline"
          size="sm"
          aria-label="Tutor mode"
        >
          {MODES.map((m) => (
            <ToggleGroupItem
              key={m.value}
              value={m.value}
              className="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
            >
              {m.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <p className="min-w-0 flex-1 text-xs text-muted-foreground">
          {MODES.find((m) => m.value === mode)?.blurb}
        </p>
        {messages.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            disabled={busy}
            onClick={() => {
              clearThread(topic.id);
              images.current.clear();
              setFailure(null);
              setStatus("ready");
              focusComposer();
            }}
          >
            <RotateCcw />
            Start again
          </Button>
        )}
      </div>

      <Conversation className="min-h-0">
        <ConversationContent className="mx-auto w-full max-w-3xl gap-6 px-4 py-6">
          {messages.length === 0 && !busy && (
            <div className="flex flex-col items-start gap-3 py-6">
              <LambdaMark className="size-12" />
              <h2 className="text-2xl font-semibold">
                {topic.id} {topic.title}
              </h2>
              <p className="max-w-prose text-sm text-muted-foreground">
                I'm Lambda. I'll teach this topic the way OCR examines it, then test you on it. Pick a
                starting point below, ask your own question, or send a photo of your working to be
                marked.
              </p>
            </div>
          )}

          {messages.map((message) => (
            <Message key={message.id} from={message.role}>
              <MessageContent className="text-[0.95rem] leading-relaxed group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground">
                {message.parts.map((part, i) => {
                  if (part.type === "text") {
                    if (part.text === "") return null;
                    return message.role === "assistant" ? (
                      <MessageResponse key={i} plugins={mathPlugins}>
                        {part.text}
                      </MessageResponse>
                    ) : (
                      <p key={i} className="whitespace-pre-wrap">
                        {part.text}
                      </p>
                    );
                  }
                  const index = message.parts.slice(0, i).filter((p) => p.type === "image").length;
                  const url = images.current.get(message.id)?.[index];
                  return url ? (
                    <img
                      key={i}
                      src={url}
                      alt="Your working"
                      className="max-h-64 rounded-md object-contain"
                    />
                  ) : (
                    <p key={i} className="text-xs italic opacity-80">
                      Photo of working (photos aren't kept after the page reloads)
                    </p>
                  );
                })}
              </MessageContent>
              {message.mark && <MarkBadge mark={message.mark} />}
            </Message>
          ))}

          {status === "submitted" && (
            <Message from="assistant">
              <MessageContent>
                <Shimmer>{mode === "examiner" ? "Marking…" : "Thinking…"}</Shimmer>
              </MessageContent>
            </Message>
          )}
          {status === "streaming" && (
            <Message from="assistant">
              <MessageContent className="text-[0.95rem] leading-relaxed">
                {live === "" ? (
                  <Shimmer>Totting up the marks…</Shimmer>
                ) : (
                  <MessageResponse plugins={mathPlugins}>{live}</MessageResponse>
                )}
              </MessageContent>
            </Message>
          )}
          {failure && (
            <p role="alert" className="rounded-md border border-destructive/40 px-3 py-2 text-sm text-destructive">
              {failure}
            </p>
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <div ref={composer} className="mx-auto w-full max-w-3xl px-4 pb-4">
        <div className="mb-2 flex gap-2 overflow-x-auto pb-1">
          {QUICK_PROMPTS[mode].map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={busy}
              onClick={() => void send(prompt)}
              className="shrink-0 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>
        <PromptInput
          onSubmit={handleSubmit}
          accept="image/*"
          multiple
          maxFiles={3}
          maxFileSize={12 * 1024 * 1024}
          onError={(err) =>
            toast.error(
              err.code === "max_files"
                ? "You can attach up to 3 photos at a time."
                : err.code === "max_file_size"
                  ? "That photo is too large. Try one under 12 MB."
                  : "Only photos can be attached.",
            )
          }
          className="bg-card"
        >
          <AttachmentStrip />
          <PromptInputTextarea
            autoFocus
            placeholder={
              mode === "examiner"
                ? "Type your answer, or ask for a question…"
                : "Ask anything about this topic…"
            }
          />
          <PromptInputFooter>
            <PromptInputTools>
              <AddPhotoButton />
            </PromptInputTools>
            <PromptInputSubmit
              status={busy ? status : "ready"}
              onStop={() => abort.current?.abort()}
              aria-label={busy ? "Stop" : "Send"}
            />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </div>
  );
}
