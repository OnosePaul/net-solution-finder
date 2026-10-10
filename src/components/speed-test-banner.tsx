import { Gauge, ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const SPEED_TEST_URL = "https://fast.wifistore.ng";

/**
 * Cross-promo banner for the WiFi Store speed test at fast.wifistore.ng.
 * variant="band"  — full-width strip for between page sections (home, departments).
 * variant="card"  — compact card for product pages and sidebars.
 */
export function SpeedTestBanner({ variant = "band" }: { variant?: "band" | "card" }) {
  if (variant === "card") {
    return (
      <a
        href={SPEED_TEST_URL}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackEvent("speed_test_banner_click", { variant: "card" })}
        className="group flex items-center gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-foreground"
      >
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-signal/20">
          <Gauge className="size-5" strokeWidth={1.75} />
        </span>
        <span className="min-w-0">
          <span className="block font-display text-sm font-bold">How fast is your internet right now?</span>
          <span className="block text-xs text-muted-foreground">Free speed test for MTN, Airtel, Glo, Starlink and more.</span>
        </span>
        <ArrowRight className="ml-auto size-4 shrink-0 transition-transform group-hover:translate-x-1" />
      </a>
    );
  }
  return (
    <section className="rounded-2xl surface-ink p-6 md:p-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-signal/25">
            <Gauge className="size-6 text-signal" strokeWidth={1.75} />
          </span>
          <div>
            <p className="eyebrow text-signal">Free tool</p>
            <h2 className="mt-1 font-display text-2xl font-bold md:text-3xl">Test your internet speed</h2>
            <p className="mt-2 max-w-xl text-sm text-ink-muted">
              Check your download, upload and response time in seconds — works with MTN, Airtel, Glo, 9mobile, Starlink and every Nigerian provider. Compare results in your area.
            </p>
          </div>
        </div>
        <a
          href={SPEED_TEST_URL}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackEvent("speed_test_banner_click", { variant: "band" })}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-signal px-6 py-3 font-display text-sm font-bold text-signal-foreground transition-colors hover:bg-signal/90"
        >
          Test your speed <ArrowRight className="size-4" />
        </a>
      </div>
    </section>
  );
}
