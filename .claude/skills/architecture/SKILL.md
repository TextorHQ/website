---
name: architecture
description: Keep this repo's LikeC4 architecture model in step with the code. Use when a change adds, removes, renames or rewires a part (a service, package, build step, store, generated output, deploy target or outside service), changes what this repo uses or publishes, or when asked to update the architecture, model or diagram.
---

# Keep the architecture model current

Textor describes how its projects fit together in LikeC4. The shared landscape lives in TextorHQ/architecture. Each repo describes its own parts in `architecture/`. The explorer at https://textorhq.com/architecture/ and the LikeC4 MCP server read both, so a stale model gives people and agents wrong answers.

## When to update

Update the model in the same pull request as the code when the change:

- adds, removes or renames a part: a service, app, package, build script, generated output, data store or docs site
- changes what a part uses, builds or publishes, inside this repo or across repos
- adds or drops an outside service (a host, an API, a registry)
- changes a licence, or moves something between open and closed

Skip it for changes inside one part that keep its role and its links, such as a bug fix, a refactor or copy edits.

## Steps

1. Fetch the shared spec and landscape into `.textor/` (git-ignored):

   ```sh
   curl -fsSL https://raw.githubusercontent.com/TextorHQ/architecture/main/scripts/fetch.sh | bash
   ```

   It also writes the pinned likec4 version. Set it once: `V=$(cat .textor/likec4-version)`.

2. Edit `architecture/<repo>.c4`.
   - Use only the element kinds, relationship kinds and tags in `.textor/spec/spec.c4`. Need a new one? Propose it in TextorHQ/architecture first.
   - Import only from `textor`: `import { textor, github-pages } from 'textor'`. Never import from another repo's project.
   - Give every element a `description` of one plain line, and `technology` where it helps.
   - Keep element and view ids stable. Others link to them. A rename is a breaking change: mark the commit with `!`.
   - Draw links from this repo's parts outward. A link from a landscape element into this repo shows a warning and is hidden on the other side.
3. If the change alters how this repo relates to another repo or a seam, also open a pull request to TextorHQ/architecture that updates `landscape/textor.c4` or `landscape/seams.c4`. Links between repos live there.
4. Validate and redraw the diagram:

   ```sh
   npx --yes likec4@$V validate .
   npx --yes likec4@$V export markdown --project <repo> --force .
   ```

   Commit `architecture/README.md` with the model. CI runs the same check and fails when the README is stale.
5. Say in the pull request what changed in the model, in one line.

## In TextorHQ/architecture itself

Edit `spec/` and `landscape/` directly, run `npm run validate`, then `scripts/workspace.sh` and `npm run explore` to see every repo together. A spec change can break other repos' checks: check them with `scripts/workspace.sh` and `npx likec4 validate .likec4/workspace` before you merge.

## DSL help

The LikeC4 docs for agents are at https://likec4.dev/llms.txt. The `likec4` npm package also ships a full DSL skill at `node_modules/likec4/skills/likec4-dsl/SKILL.md`.
