import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Textor's projects. One YAML file each in src/content/projects/; the file name is the id. See docs/blog.md.
const projects = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/projects" }),
  schema: z
    .object({
      name: z.string().min(1).max(40),
      summary: z.string().min(1).max(160),
      status: z.enum(["planned", "active", "paused", "archived"]),
      // A service runs three ways (yours, your company's, ours). A library is built into other code. A map is read.
      kind: z.enum(["service", "library", "map"]),
      license: z.string().min(1).max(40),
      repo: z
        .string()
        .regex(/^[\w.-]+\/[\w.-]+$/, "owner/name, such as TextorHQ/mordant")
        .optional(),
      site: z.string().url().startsWith("https://").optional(),
    })
    .strict(),
});

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "lowercase words joined by hyphens");

// Blog posts: one Markdown file each in src/content/blog/, named YYYY-MM-DD-slug.md.
// The date prefix must match `date`; the rest of the name is the URL. See docs/blog.md.
const blog = defineCollection({
  loader: glob({
    pattern: "*.md",
    base: "./src/content/blog",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: z
    .object({
      title: z.string().min(1).max(80),
      description: z.string().min(1).max(200),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      kind: z.enum(["update", "research", "decision", "release", "essay"]),
      author: z.string().min(1).max(60).default("Textor"),
      project: reference("projects").optional(),
      tags: z.array(slug).max(5).default([]),
      // Where the work behind the post lives, so a reader can check it (values: show the evidence).
      source: z
        .object({
          repo: z.string().regex(/^[\w.-]+\/[\w.-]+$/, "owner/name"),
          pull: z.number().int().positive().optional(),
          commit: z.string().regex(/^[0-9a-f]{7,64}$/, "a commit hash").optional(),
        })
        .strict()
        .optional(),
      draft: z.boolean().default(false),
    })
    .strict()
    .refine((d) => !d.updated || d.updated >= d.date, { message: "updated must not be before date", path: ["updated"] }),
});

export const collections = { blog, projects };
