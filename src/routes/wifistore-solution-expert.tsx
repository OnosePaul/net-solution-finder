import { createFileRoute, Link, ClientOnly } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, isToolUIPart } from "ai";
import { Camera, Wifi, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Crumbs, pageHead } from "@/components/page-bits";
import { WaButton } from "@/components/wa-button";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import {
  Tool,
  ToolHeader,
  ToolContent,
  ToolInput,
  ToolOutput,
} from "@/components/ai-elements/tool";
import { Reasoning, ReasoningTrigger, ReasoningContent } from "@/components/ai-elements/reasoning";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { useCountry } from "@/lib/country";
import logo from "@/assets/wifistore-logo.png.asset.json";
import { AdviserRecommendations } from "@/components/adviser-recommendations";
import { adviserHandoff, readRecommendations } from "@/lib/ai/recommendations";

export const Route = createFileRoute("/wifistore-solution-expert")({
  head: () =>
    pageHead(
      "AI Solution Experts — WiFi, Security & Power | WiFi Store",
      "Ask WiFi Store AI advisers about internet, CCTV and backup power, with catalogue-based recommendations and staff follow-up.",
      "/wifistore-solution-expert",
    ),
  component: () => (
    <div className="container-page py-8">
      <Crumbs items={[{ label: "AI solution experts" }]} />
      <ClientOnly fallback={<p className="py-12 text-center">Opening WiFi Store advisers…</p>}>
        <Adviser />
      </ClientOnly>
    </div>
  ),
});

function Adviser() {
  const { country } = useCountry();
  const [adviser, setAdviser] = useState("internet");
  const [budget, setBudget] = useState("");
  const [input, setInput] = useState("");
  const [credentials, setCredentials] = useState<{
    conversationId: string;
    accessToken: string;
  } | null>(null);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const context = useRef({
    adviser,
    country: country.code,
    budget: budget ? Number(budget) : null,
    ...credentials,
  });
  context.current = {
    adviser,
    country: country.code,
    budget: budget ? Number(budget) : null,
    ...credentials,
  };
  useEffect(() => {
    setCredentials({
      conversationId: crypto.randomUUID(),
      accessToken: crypto.randomUUID() + crypto.randomUUID(),
    });
    textarea.current?.focus();
  }, []);
  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/solution-chat",
        body: () => context.current,
        fetch: async (url, init) => {
          const response = await fetch(url, init);
          if (!response.ok) {
            const body = await response
              .json()
              .catch(() => ({ error: "The adviser could not answer." }));
            throw new Error(body.error ?? "The adviser could not answer.");
          }
          return response;
        },
      }),
    [],
  );
  const { messages, sendMessage, status, error, stop } = useChat({
    transport,
    onFinish: () => textarea.current?.focus(),
  });
  const busy = status === "submitted" || status === "streaming";
  const send = (text: string) => {
    if (!text.trim() || busy || !credentials) return;
    if (budget && (!Number.isFinite(Number(budget)) || Number(budget) <= 0)) return;
    void sendMessage({ text });
    setInput("");
    textarea.current?.focus();
  };
  const prompts =
    adviser === "security"
      ? [
          "What do I need for CCTV in a small shop?",
          "Can I use a solar camera without WiFi?",
          "How much recording storage do I need?",
        ]
      : adviser === "power"
        ? [
            "Keep my router running during outages",
            "Which backup power suits Starlink?",
            "Help me size backup power for CCTV",
          ]
        : [
            "Improve WiFi upstairs in my house",
            "Find a MiFi under ₦100,000",
            "Set up reliable internet for a small office",
          ];
  const transcript = messages
    .map(
      (m) =>
        `${m.role}: ${m.parts
          .filter((p) => p.type === "text")
          .map((p) => p.text)
          .join("\n")}`,
    )
    .join("\n");
  const recommended =
    [...messages]
      .reverse()
      .flatMap((m) =>
        m.parts.flatMap((part) =>
          isToolUIPart(part) &&
          part.state === "output-available" &&
          (part.type === "tool-recommendProducts" ||
            (part.type === "dynamic-tool" && part.toolName === "recommendProducts"))
            ? [readRecommendations(part.output)]
            : [],
        ),
      )[0] ?? [];
  const handoffContext = { adviser, country: country.name, budget, transcript };
  return (
    <div className="mx-auto max-w-4xl">
      <header className="mt-7 text-center">
        <img src={logo.url} width="44" height="44" className="mx-auto size-11" alt="WiFi Store" />
        <p className="eyebrow mt-3 text-primary">WiFi Store · AI solution experts</p>
        <h1 className="mt-2 font-display text-3xl font-bold md:text-4xl">
          Find the right solution
        </h1>
        <p className="mt-3 text-muted-foreground">
          Internet, security and backup power for your home or business.
        </p>
      </header>
      <div className="mt-7 grid gap-2 sm:grid-cols-3">
        {[
          { id: "internet", name: "Internet & WiFi", Icon: Wifi },
          { id: "security", name: "Security & CCTV", Icon: Camera },
          { id: "power", name: "Solar & backup power", Icon: Zap },
        ].map(({ id, name, Icon }) => (
          <Button
            key={id}
            variant={adviser === id ? "default" : "outline"}
            aria-pressed={adviser === id}
            disabled={busy}
            className="h-12 whitespace-normal"
            onClick={() => setAdviser(id)}
          >
            <Icon />
            {name}
          </Button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span className="text-sm text-muted-foreground">{country.name}</span>
        <label htmlFor="ai-budget" className="text-sm">
          Budget (optional)
        </label>
        <Input
          id="ai-budget"
          type="number"
          min="1"
          inputMode="numeric"
          className="w-44"
          placeholder="Amount in naira"
          value={budget}
          disabled={busy}
          onChange={(e) => setBudget(e.target.value)}
        />
        <Button asChild variant="link" size="sm">
          <Link to="/budget-shopper">Budget shopper</Link>
        </Button>
      </div>
      {messages.length > 0 && (
        <Conversation className="relative mt-6 h-[560px] max-h-[65vh] border-y">
          <ConversationContent>
            {messages.map((m) => (
              <Message key={m.id} from={m.role}>
                <MessageContent
                  className={
                    m.role === "user" ? "bg-primary text-primary-foreground" : "bg-transparent"
                  }
                >
                  {m.parts.map((part, i) => {
                    if (part.type === "text")
                      return <MessageResponse key={i}>{part.text}</MessageResponse>;
                    if (part.type === "reasoning")
                      return (
                        <Reasoning
                          key={i}
                          defaultOpen={false}
                          isStreaming={part.state === "streaming"}
                        >
                          <ReasoningTrigger />
                          <ReasoningContent>{part.text}</ReasoningContent>
                        </Reasoning>
                      );
                    if (isToolUIPart(part)) {
                      const recommending =
                        part.type === "tool-recommendProducts" ||
                        (part.type === "dynamic-tool" && part.toolName === "recommendProducts");
                      return (
                        <div key={i}>
                          <Tool key={i} defaultOpen={false}>
                            {part.type === "dynamic-tool" ? (
                              <ToolHeader
                                type="dynamic-tool"
                                toolName={part.toolName}
                                state={part.state}
                                title={
                                  recommending
                                    ? "Choose relevant products"
                                    : "Search WiFi Store catalogue"
                                }
                              />
                            ) : (
                              <ToolHeader
                                type={part.type}
                                state={part.state}
                                title={
                                  recommending
                                    ? "Choose relevant products"
                                    : "Search WiFi Store catalogue"
                                }
                              />
                            )}
                            <ToolContent>
                              <ToolInput input={part.input} />
                              <ToolOutput
                                output={"output" in part ? part.output : undefined}
                                errorText={"errorText" in part ? part.errorText : undefined}
                              />
                            </ToolContent>
                          </Tool>
                          {recommending && part.state === "output-available" && (
                            <AdviserRecommendations products={readRecommendations(part.output)} />
                          )}
                        </div>
                      );
                    }
                    return null;
                  })}
                </MessageContent>
              </Message>
            ))}
            {busy && <Shimmer>Checking your solution…</Shimmer>}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>
      )}
      <div className="mt-6">
        <PromptInput onSubmit={({ text }) => send(text)}>
          <PromptInputTextarea
            ref={textarea}
            aria-label="Ask a solution expert"
            placeholder="I have a two-storey house and ₦250,000. How can I improve my WiFi?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="min-h-24 text-base"
          />
          <PromptInputFooter className="justify-start sm:justify-end">
            <PromptInputSubmit
              status={status}
              onStop={stop}
              disabled={!credentials || (!busy && !input.trim())}
              className="size-10"
            />
          </PromptInputFooter>
        </PromptInput>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {error.message}
        </p>
      )}
      {!messages.length && (
        <section className="mt-7 border-y py-6">
          <h2 className="text-sm font-semibold">Ask about your project</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {prompts.map((p) => (
              <Button
                key={p}
                variant="outline"
                className="h-auto whitespace-normal py-2 text-left"
                disabled={!credentials || busy}
                onClick={() => send(p)}
              >
                {p}
              </Button>
            ))}
          </div>
        </section>
      )}
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        AI advice is preliminary. Confirm specifications, compatibility, stock and total costs with
        our team before payment. Questions and answers are saved privately for WiFi Store staff
        review; don’t share passwords or payment details.
      </p>
      <section className="mt-6 border-t pt-5">
        <h2 className="font-semibold">
          {messages.length ? "Not satisfied with the advice?" : "Prefer to speak with someone?"}
        </h2>
        <div className="mt-3 flex flex-wrap gap-3">
          <WaButton
            place="ai_human_support"
            className="h-auto whitespace-normal py-3"
            message={adviserHandoff("support", handoffContext, recommended)}
          >
            Speak to human support
          </WaButton>
          <WaButton
            place="ai_site_assessment"
            className="h-auto whitespace-normal py-3"
            message={adviserHandoff("assessment", handoffContext, recommended)}
          >
            Request a technician site assessment
          </WaButton>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Our team will confirm service coverage, assessment fees and appointment availability on
          WhatsApp. A technician is not booked until confirmed.
        </p>
      </section>
    </div>
  );
}
