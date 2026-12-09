# Textor website

The public site for Textor, the lab: its projects, how it works, what it studies, and its blog.

Built with [Astro](https://astro.build) and plain CSS. The look follows the Textor brand in [TextorHQ/brand](https://github.com/TextorHQ/brand): the needle mark, a monochrome palette with grey steps for depth, Fraunces and Hanken Grotesk, and the running stitch. The home page margin carries one stitch that spells “one thread at a time” in Morse code, one word per section.

## Run it

```sh
npm ci
npm run dev       # http://localhost:4321/
npm run build     # writes dist/
npm run preview
```

`SITE` sets the deploy origin. It defaults to `https://textorhq.com`.

## Deploy

`.github/workflows/build.yml` builds every push and pull request, and publishes `main` to GitHub Pages at [textorhq.com](https://textorhq.com). Pages, the repo and the DNS records are managed in [TextorHQ/infra](https://github.com/TextorHQ/infra).

## Blog

To post, add `src/content/blog/YYYY-MM-DD-slug.md` and open a pull request. [docs/blog.md](docs/blog.md) has the front matter, the kinds and an example. Posts are also at `/blog/rss.xml`.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/pages/index.astro` | The home page and its copy. Projects come from `src/content/projects/` |
| `src/pages/projects/` | The projects list and one page per project |
| `src/components/Section.astro` | A home page section with its margin rail and stitch word |
| `src/content/blog/` | Blog posts, one Markdown file each. [docs/blog.md](docs/blog.md) has the fields |
| `src/content/projects/` | Every Textor project, one YAML file each. [docs/blog.md](docs/blog.md#projects) has the fields |
| `src/content.config.ts` | The blog's front matter schema. The build fails on any bad field |
| `src/layouts/Base.astro` | The head, nav and footer every page shares |
| `src/styles/site.css` | The site's own layout. Colours, type, space, fonts and shared parts come from [Loom](https://loom.textorhq.com) |
| `public/brand/` | Logo files, copied from TextorHQ/brand. Update them there first |

## Design checks

Before a design change ships:

Colours, contrast floors and shared components come from [`@textorhq/loom`](https://github.com/TextorHQ/loom), pinned to a commit in `package.json`. Its tests check every colour pair against WCAG 2.2 AA. Use a Loom role or component before adding a style here; see [Loom's rules](https://loom.textorhq.com/rules/).

Alignment lines, checked with the gridlines skill from [odonckers/dev](https://github.com/odonckers/dev/tree/main/.claude/skills/gridlines) at 1440 and 390 px (captures go in `.gridlines/`, which git ignores):

- Home sections are a two-row grid (`src/components/Section.astro`). Row 1 holds the section number and its label on one baseline; row 2 starts the stitch level with the heading.
- The rail is its own column. Everything else in a section starts on the body's text line.

Then run axe (WCAG 2.2 AA rules) on each page in light and dark, at 1440 and 390 px wide, and check that every link or button outside running text is at least 24 px tall. Nothing a reader needs is set below 15 px.

## Copy

Plain and exact, per the brand voice. Never put an invented number, quote or customer name on the page.

## License

Copyright © 2026 Textor and contributors.

- **Code** (the Astro site, styles and scripts) is under the [Apache License 2.0](LICENSE).
- **Words** (pages, blog posts and project notes in `src/content/`) are under [CC BY 4.0](LICENSE-CONTENT). Share and adapt them, with credit to Textor.
- **The Textor name, logo and the marks of its projects** are Textor's trademarks. Neither license covers them.

Contributions come in under the [Developer Certificate of Origin](https://developercertificate.org). Sign off each commit with `git commit -s`. If an AI agent wrote the commit, you sign it off.
