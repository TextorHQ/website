import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog"> & { slug: string };

const day = (d: Date) => d.toISOString().slice(0, 10);

// Published posts, newest first. Drafts show only in `npm run dev`.
// The file name is YYYY-MM-DD-slug; the build stops if its date and `date` disagree.
export async function posts(): Promise<Post[]> {
  const all = await getCollection("blog", (p) => import.meta.env.DEV || !p.data.draft);
  return all
    .map((p) => {
      if (!/^\d{4}-\d{2}-\d{2}-[a-z0-9]+(-[a-z0-9]+)*$/.test(p.id)) {
        throw new Error(`src/content/blog/${p.id}.md: name posts YYYY-MM-DD-slug.md, the slug in lowercase words joined by hyphens`);
      }
      const prefix = p.id.slice(0, 10);
      if (prefix !== day(p.data.date)) {
        throw new Error(`src/content/blog/${p.id}.md: the file name starts ${prefix} but date is ${day(p.data.date)}`);
      }
      return { ...p, slug: p.id.slice(11) };
    })
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.slug.localeCompare(b.slug));
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export const kinds: Record<CollectionEntry<"blog">["data"]["kind"], string> = {
  update: "Update",
  research: "Research",
  decision: "Decision",
  release: "Release",
  essay: "Essay",
};
