import { createFileRoute } from "@tanstack/react-router";

const MAX_DOWN = 8 * 1024 * 1024;
const MAX_UP = 2 * 1024 * 1024;
const noStore = { "Cache-Control": "no-store, no-cache, must-revalidate" };

// Real transfer endpoints: GET sends random bytes, POST counts received bytes.
export const Route = createFileRoute("/api/public/speed/measure")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const n = Number(new URL(request.url).searchParams.get("bytes") || 0);
        if (!Number.isInteger(n) || n < 0 || n > MAX_DOWN) return new Response("Invalid size", { status: 400 });
        const a = new Uint8Array(n);
        for (let i = 0; i < n; i += 65536) crypto.getRandomValues(a.subarray(i, Math.min(i + 65536, n)));
        return new Response(a, { headers: { ...noStore, "Content-Type": "application/octet-stream", "Content-Encoding": "identity", "Content-Length": String(n) } });
      },
      POST: async ({ request }) => {
        const reader = request.body?.getReader();
        let n = 0;
        if (reader) {
          for (;;) {
            const { value, done } = await reader.read();
            if (done) break;
            n += value.length;
            if (n > MAX_UP) { await reader.cancel(); return new Response("Too large", { status: 413 }); }
          }
        }
        return Response.json({ bytes: n }, { headers: noStore });
      },
    },
  },
});
