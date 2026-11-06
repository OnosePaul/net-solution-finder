type SummarySource = { benefit: string; specs?: { label: string; value: string }[]; summary?: string };
/** Restate useful recorded facts only; never infer SIM/battery/outdoor status from a category. */
export function productCardSummary(p: SummarySource): string {
  if (p.summary) return p.summary;
  const useful = (p.specs ?? []).filter(s => /^(cellular|network|wifi|wi-fi|ethernet|lan|ports?|battery|power|resolution|capacity|interface|rating|length)$/i.test(s.label) && s.value.trim() && !/confirm|await|not specified|—/i.test(s.value));
  const facts = useful.slice(0, 3).map(s => `${s.label}: ${s.value}`).join(' · ');
  return facts || p.benefit;
}