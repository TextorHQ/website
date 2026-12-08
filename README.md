# Textor website

The public site for Textor: what we research, what we publish, and the three ways to run it.

Built with [Astro](https://astro.build) and plain CSS. The look follows the Textor brand guide in [TextorHQ/brand](https://github.com/TextorHQ/brand): the Walnut palette, Inter, and the Field notebook mark.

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
| `src/pages/index.astro` | The home page and its copy. The three-ways table is the `ways` list at the top |
| `src/content/blog/` | Blog posts, one Markdown file each. [docs/blog.md](docs/blog.md) has the fields |
| `src/content/projects/` | Projects that post to the blog |
| `src/content.config.ts` | The blog's front matter schema. The build fails on any bad field |
| `src/layouts/Base.astro` | The head, nav and footer every page shares |
| `src/styles/site.css` | The page styles, with the Hallmark design stamp at the top |
| `src/styles/tokens.css` | Colours, faces, spacing and type sizes |
| `src/styles/base.css` | Base rules shared by every page |
| `public/brand/` | Logo files, copied from TextorHQ/brand. Update them there first |

## Design checks

The site was designed with the Hallmark, taste and gridlines skills from [odonckers/dev](https://github.com/odonckers/dev/tree/main/.claude/skills). With `npm run preview` running, run these before a design change ships:

```sh
node <skills>/hallmark/scripts/sloplint.mjs src/styles/*.css --genre modern-minimal --url http://localhost:4321/
npm run build && node <skills>/taste-skill/scripts/copy-lint.mjs dist/index.html --kind service
node <skills>/gridlines/audit.mjs http://localhost:4321/ .gridlines 1440
node <skills>/gridlines/audit.mjs http://localhost:4321/ .gridlines 390
```

## Copy

Plain and exact, per the brand voice. Never put an invented number, quote or customer name on the page.

## Dependencies

Every version is pinned: exact versions in `package.json` (`.npmrc` sets `save-exact`), and actions by commit SHA with the tag in a comment. Dependabot checks each Monday. Minor and patch updates merge on their own once the build passes, then the site redeploys. Major updates stay open for review.
