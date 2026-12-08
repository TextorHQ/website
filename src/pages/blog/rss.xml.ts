import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { posts } from "../../blog";

export async function GET(context: APIContext) {
  return rss({
    title: "Textor blog",
    description: "Notes from Textor on building in the open.",
    site: context.site!,
    items: (await posts()).map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/blog/${p.slug}/`,
      categories: [p.data.kind, ...p.data.tags],
    })),
  });
}
