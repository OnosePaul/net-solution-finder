import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/components/page-bits";
import { MessageResponse } from "@/components/ai-elements/message";
import type { UIMessage } from "ai";

export const Route = createFileRoute("/admin/ai-conversations")({
  head: () => ({
    ...pageHead(
      "AI Conversations | WiFi Store staff",
      "Private customer AI adviser conversations for WiFi Store staff.",
      "/admin/ai-conversations",
    ),
    meta: [
      ...pageHead(
        "AI Conversations | WiFi Store staff",
        "Private customer AI adviser conversations for WiFi Store staff.",
        "/admin/ai-conversations",
      ).meta,
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AIConversations,
});
function AIConversations() {
  const [selected, setSelected] = useState<string | null>(null);
  const query = useQuery({
    queryKey: ["admin", "ai-conversations"],
    queryFn: async () => {
      const r = await supabase
        .from("ai_solution_conversations")
        .select("id,adviser,country,budget,messages,status,error,created_at,updated_at")
        .order("updated_at", { ascending: false })
        .limit(100);
      if (r.error) throw new Error(r.error.message);
      return r.data;
    },
  });
  const conversation = query.data?.find((c) => c.id === selected);
  const messages = Array.isArray(conversation?.messages)
    ? (conversation.messages as unknown as UIMessage[])
    : [];
  return (
    <div>
      <div className="flex flex-wrap justify-between gap-3">
        <h1 className="font-display text-2xl font-bold">AI conversations</h1>
        <Button variant="outline" onClick={() => void query.refetch()}>
          Refresh
        </Button>
      </div>
      {query.isLoading && <p className="mt-6">Loading conversations…</p>}
      {query.error && (
        <p role="alert" className="mt-6 text-destructive">
          Conversations could not be loaded.
        </p>
      )}
      <div className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="space-y-2">
          {query.data?.map((c) => (
            <Button
              key={c.id}
              variant={selected === c.id ? "secondary" : "outline"}
              className="h-auto w-full flex-col items-start whitespace-normal py-3 text-left"
              onClick={() => setSelected(c.id)}
            >
              <span>
                {c.adviser} · {c.country} · {c.status}
              </span>
              <span className="text-xs text-muted-foreground">
                {new Date(c.created_at).toLocaleString()}
              </span>
            </Button>
          ))}
          {query.data?.length === 0 && (
            <p className="text-sm text-muted-foreground">No conversations yet.</p>
          )}
        </div>
        <section className="min-w-0">
          {conversation ? (
            <>
              <h2 className="font-semibold">
                {conversation.adviser} advice · Budget:{" "}
                {conversation.budget ? `₦${conversation.budget.toLocaleString()}` : "Not provided"}
              </h2>
              {conversation.error && <p className="mt-2 text-destructive">{conversation.error}</p>}
              <div className="mt-4 space-y-6">
                {messages.map((m) => (
                  <div key={m.id} className="border-b pb-4">
                    <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">
                      {m.role === "user" ? "Customer" : "AI adviser"}
                    </p>
                    {m.parts
                      .filter((p) => p.type === "text")
                      .map(
                        (p, i) =>
                          p.type === "text" && <MessageResponse key={i}>{p.text}</MessageResponse>,
                      )}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="text-muted-foreground">
              Select a conversation to review questions and answers.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
