import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/solution-chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { handleSolutionChat } = await import("@/lib/ai/solution-adviser.server");
        return handleSolutionChat(request);
      },
    },
  },
});
