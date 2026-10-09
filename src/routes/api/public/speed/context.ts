import { createFileRoute } from "@tanstack/react-router";
import { inferProvider } from "@/lib/speed-provider";

export const Route = createFileRoute("/api/public/speed/context")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { resolveNetwork } = await import("@/lib/speed-network.server");
        const n = await resolveNetwork(request);
        return Response.json(
          { ...n, provider: inferProvider(n.organization), server: { name: "WiFi Store · Cloudflare", host: new URL(request.url).hostname, colo: n.colo } },
          { headers: { "Cache-Control": "no-store" } },
        );
      },
    },
  },
});
