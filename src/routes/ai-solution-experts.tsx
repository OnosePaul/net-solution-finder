import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/ai-solution-experts")({
  beforeLoad: () => {
    throw redirect({ to: "/wifistore-solution-expert", statusCode: 301 });
  },
});