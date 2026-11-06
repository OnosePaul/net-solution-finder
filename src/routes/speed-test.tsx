import { createFileRoute } from "@tanstack/react-router";
import { SpeedTest } from "@/components/speed-test";
import { speedHead } from "@/lib/speed-head";

export const Route = createFileRoute("/speed-test")({
  head: speedHead,
  component: SpeedTest,
});
