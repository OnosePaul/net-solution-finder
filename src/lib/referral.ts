export function referralChannel(referrer: string): 'direct' | 'search' | 'ai' | 'social' | 'referral' {
  if (!referrer) return 'direct';
  let host: string;
  try { host = new URL(referrer).hostname.toLowerCase(); } catch { return 'direct'; }
  const matches = (domain: string) => host === domain || host.endsWith(`.${domain}`);
  if (['chatgpt.com','chat.openai.com','perplexity.ai','claude.ai','copilot.microsoft.com','gemini.google.com'].some(matches)) return 'ai';
  if (['google.com','google.com.ng','bing.com','duckduckgo.com','search.yahoo.com'].some(matches)) return 'search';
  if (['facebook.com','instagram.com','t.co','linkedin.com'].some(matches)) return 'social';
  return 'referral';
}
export function pageType(path: string): 'product' | 'category' | 'brand' | 'guide' | 'solution' | 'collection' | 'comparison' | 'other' {
  if (path.startsWith('/product/')) return 'product';
  if (path.startsWith('/brands/')) return 'brand';
  if (path.startsWith('/guides/')) return 'guide';
  if (path.startsWith('/solutions/')) return 'solution';
  if (path.startsWith('/collections/')) return 'collection';
  if (path.startsWith('/compare/')) return 'comparison';
  return 'other';
}