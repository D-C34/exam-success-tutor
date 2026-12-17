import {
  GatewayError,
  PaymentRequiredError,
  RateLimitError,
  streamResponse,
  type ResponsesInputItem,
} from "@lovable.dev/ai-gateway";
import { z } from "zod";
import { buildInstructions } from "./tutor-prompt";

const MAX_IMAGE_CHARS = 3_000_000;

export const tutorRequestSchema = z.object({
  topicId: z.string().min(1).max(12),
  mode: z.enum(["teach", "hints", "examiner"]),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        text: z.string().max(12_000),
        images: z
          .array(z.string().startsWith("data:image/").max(MAX_IMAGE_CHARS))
          .max(3)
          .default([]),
      }),
    )
    .min(1)
    .max(40),
});

export type TutorRequest = z.infer<typeof tutorRequestSchema>;

function safeMessage(error: unknown): string {
  if (error instanceof PaymentRequiredError) {
    return "The AI credits for this workspace have run out, so the tutor can't reply until they are topped up.";
  }
  if (error instanceof RateLimitError) {
    return "The tutor is getting too many requests right now. Wait a moment and send your message again.";
  }
  return "The tutor couldn't reply this time. Your message is still here, so try sending it again.";
}

function logError(error: unknown) {
  if (error instanceof GatewayError) {
    console.error("[tutor] gateway error", JSON.stringify(error.toJSON()));
  } else {
    console.error("[tutor] error", error);
  }
}

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

/** Streams the tutor's reply as newline-delimited JSON: {"t":"delta","text"} | {"t":"error","message"} | {"t":"done"}. */
export async function streamTutor(body: unknown, signal: AbortSignal): Promise<Response> {
  const parsed = tutorRequestSchema.safeParse(body);
  if (!parsed.success) return json(400, { error: "That message couldn't be read." });
  const { topicId, mode, messages } = parsed.data;

  const instructions = buildInstructions(topicId, mode);
  if (!instructions) return json(404, { error: "That topic isn't in the specification." });

  const input: ResponsesInputItem[] = messages
    .filter((m) => m.text.trim() !== "" || m.images.length > 0)
    .map((m): ResponsesInputItem => {
      if (m.role === "assistant") return { role: "assistant", content: m.text };
      if (m.images.length === 0) return { role: "user", content: m.text };
      return {
        role: "user",
        content: [
          { type: "input_text", text: m.text || "Here is my working. Please mark it." },
          ...m.images.map((image_url) => ({
            type: "input_image" as const,
            image_url,
            detail: "high" as const,
          })),
        ],
      };
    });

  let events: Awaited<ReturnType<typeof start>>;
  async function start() {
    return streamResponse(
      {
        model: "openai/gpt-6-astra",
        instructions,
        input,
        reasoning: { effort: mode === "examiner" ? "medium" : "low" },
      },
      { signal },
    );
  }
  try {
    events = await start();
  } catch (error) {
    logError(error);
    return json(502, { error: safeMessage(error) });
  }

  const encoder = new TextEncoder();
  const line = (value: unknown) => encoder.encode(`${JSON.stringify(value)}\n`);

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of events) {
          if (event.type === "response.output_text.delta") {
            controller.enqueue(line({ t: "delta", text: event.delta }));
          } else if (event.type === "response.refusal.delta") {
            controller.enqueue(line({ t: "delta", text: event.delta }));
          }
        }
        controller.enqueue(line({ t: "done" }));
      } catch (error) {
        if (!signal.aborted) {
          logError(error);
          controller.enqueue(line({ t: "error", message: safeMessage(error) }));
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "content-type": "application/x-ndjson; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}
