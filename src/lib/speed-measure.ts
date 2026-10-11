// Time-bounded speed measurement: each phase runs for a fixed time and counts
// the bytes actually moved, so slow connections give a (slow) result instead
// of timing out on a fixed-size transfer.

const nonce = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

export const mbps = (bytes: number, ms: number) => (ms > 0 ? (bytes * 8) / (ms * 1000) : 0);

/** Median round-trip time of tiny requests, in ms. Skips individual failures. */
export async function measureLatency(api: string, count = 6): Promise<number> {
  const times: number[] = [];
  for (let i = 0; i < count; i++) {
    const t = performance.now();
    try {
      const r = await fetch(`${api}/measure?bytes=0&nonce=${nonce()}`, { cache: "no-store", signal: AbortSignal.timeout(6000) });
      await r.arrayBuffer();
      if (r.ok && i > 0) times.push(performance.now() - t); // first request warms the connection
    } catch { /* try the next one */ }
  }
  if (!times.length) throw Error("We couldn't reach the test server. Check that you're online and try again.");
  times.sort((a, b) => a - b);
  return times[Math.floor(times.length / 2)]!;
}

/** Downloads for up to `budgetMs`, counting bytes as they stream in. */
export async function measureDownload(api: string, budgetMs = 8000, onProgress?: (mbps: number) => void): Promise<number> {
  const start = performance.now();
  let total = 0;
  let size = 262144;
  while (performance.now() - start < budgetMs) {
    const remaining = budgetMs - (performance.now() - start);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), remaining);
    try {
      const r = await fetch(`${api}/measure?bytes=${size}&nonce=${nonce()}`, { cache: "no-store", signal: ctrl.signal });
      if (!r.ok || !r.body) throw Error("bad response");
      const reader = r.body.getReader();
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        total += value.length;
        onProgress?.(mbps(total, performance.now() - start));
      }
    } catch {
      // Time budget reached mid-transfer (or a network blip) — keep the bytes counted so far.
      if (performance.now() - start < budgetMs && total === 0) { clearTimeout(timer); break; }
    } finally { clearTimeout(timer); }
    size = Math.min(size * 4, 8388608);
  }
  const elapsed = performance.now() - start;
  if (total === 0) throw Error("Download didn't start. Your connection may be very weak — move closer to the router or window and try again.");
  return mbps(total, elapsed);
}

function uploadChunk(url: string, body: Uint8Array, timeoutMs: number, onBytes: (sent: number) => void): Promise<number> {
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest();
    let sent = 0;
    xhr.open("POST", url);
    xhr.timeout = Math.max(1, Math.round(timeoutMs));
    xhr.upload.onprogress = (e) => { sent = e.loaded; onBytes(sent); };
    const done = () => resolve(sent);
    xhr.onload = () => { if (xhr.status >= 200 && xhr.status < 300) sent = body.length; onBytes(sent); done(); };
    xhr.onerror = done;
    xhr.ontimeout = done;
    xhr.onabort = done;
    xhr.send(new Blob([body as BlobPart]));
  });
}

/** Uploads for up to `budgetMs`, counting bytes sent (including a partial last chunk). */
export async function measureUpload(api: string, budgetMs = 8000, onProgress?: (mbps: number) => void): Promise<number> {
  const max = 2 * 1024 * 1024;
  const pool = new Uint8Array(max);
  for (let i = 0; i < max; i += 65536) crypto.getRandomValues(pool.subarray(i, i + 65536));
  const start = performance.now();
  let total = 0;
  let size = 131072;
  while (performance.now() - start < budgetMs) {
    const remaining = budgetMs - (performance.now() - start);
    const before = total;
    const sent = await uploadChunk(`${api}/measure?nonce=${nonce()}`, pool.subarray(0, size), remaining, (s) => onProgress?.(mbps(before + s, performance.now() - start)));
    total += sent;
    if (sent === 0) break;
    size = Math.min(size * 2, max);
  }
  const elapsed = performance.now() - start;
  if (total === 0) throw Error("Upload didn't start. Your connection may be very weak — try again in a moment.");
  return mbps(total, elapsed);
}
