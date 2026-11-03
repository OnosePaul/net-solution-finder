import { createFileRoute, Link } from "@tanstack/react-router";
import { Crumbs, pageHead } from "@/components/page-bits";
import { listArticles } from "@/lib/articles.functions";

export const Route = createFileRoute("/articles/")({
  loader: () => listArticles(),
  head: () => pageHead("Articles — internet, security and power news | WiFi Store", "News, tips and updates from WiFi Store on internet, CCTV and backup power in Nigeria.", "/articles"),
  component: Articles,
});

function Articles() {
  const list = Route.useLoaderData();
  return (
    <div className="container-page py-10">
      <Crumbs items={[{ label: "Articles" }]} />
      <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">Internet, security and power articles</h1>
      {list.length === 0 ? <p className="mt-6 text-muted-foreground">No articles yet.</p> : (
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => (
            <li key={a.slug}>
              <Link to="/articles/$slug" params={{ slug: a.slug }} className="block h-full rounded-lg border bg-card p-5 hover:border-foreground">
                <span className="block font-display font-semibold">{a.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{a.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
