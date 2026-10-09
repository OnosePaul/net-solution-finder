import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

export const listArticles = createServerFn({ method: "GET" }).handler(async () => {
  const { data } = await publicClient().from("articles").select("slug, title, summary, published_at").eq("status", "published").order("published_at", { ascending: false });
  return data ?? [];
});

export const getArticle = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ slug: z.string().max(100) }).parse(d))
  .handler(async ({ data }) => {
    const { data: a } = await publicClient().from("articles").select("slug, title, summary, body, published_at, updated_at").eq("status", "published").eq("slug", data.slug).maybeSingle();
    return a;
  });
