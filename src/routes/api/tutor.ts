import { createFileRoute } from "@tanstack/react-router";

// Called by the tutor chat screen. Streams the tutor's reply.
export const Route = createFileRoute("/api/tutor")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return new Response(JSON.stringify({ error: "That message couldn't be read." }), {
            status: 400,
            headers: { "content-type": "application/json" },
          });
        }
        const { streamTutor } = await import("@/lib/tutor.server");
        return streamTutor(body, request.signal);
      },
    },
  },
});
