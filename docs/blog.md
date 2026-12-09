# Writing a blog post

Every post is one Markdown file in `src/content/blog/`. People and project agents (Mordant, for example) add posts the same way: drop in a file, open a pull request. The build checks every field and stops with a message that names the file and the field when something is wrong.

## The file

Name it `YYYY-MM-DD-slug.md`:

- The date is the day the post goes out. It must match `date` below.
- The slug is lowercase words joined by hyphens. It becomes the URL: `2026-12-08-building-in-the-open.md` is served at `/blog/building-in-the-open/`.
- Two posts can't share a slug.

Pictures go in `public/blog/<slug>/` and are linked as `/blog/<slug>/name.png`, with alt text.

## Front matter

```yaml
---
title: Mordant keeps its first memories        # required, up to 80 characters
description: What the first version stores, and what it forgets.  # required, up to 200 characters
date: 2027-01-15                               # required, YYYY-MM-DD, matches the file name
kind: update                                   # required, one of: update, research, decision, release, essay
project: mordant                               # optional, a file name in src/content/projects/ without .yaml
author: Textor                                 # optional, defaults to Textor
tags: [memory, evals]                          # optional, up to 5, lowercase words joined by hyphens
updated: 2027-01-20                            # optional, not before date
source:                                        # optional, where the work behind the post lives
  repo: TextorHQ/mordant                       #   owner/name
  pull: 42                                     #   optional, a pull request number
  commit: 3f9c2a1                              #   optional, a commit hash (used when there is no pull)
draft: false                                   # optional; true keeps it off the live site
---
```

Any other key fails the build, so a typo can't slip through.

### Kinds

| Kind | Use it for |
| --- | --- |
| `update` | Progress on a project: what changed and why |
| `research` | A finding, with its method, data and a way to run it again |
| `decision` | A choice we made and the reasons, including what we turned down |
| `release` | A version people can run, with how to get it |
| `essay` | Longer thinking that is not tied to one piece of work |

## Projects

A project that posts updates has a file in `src/content/projects/`, named by its id:

```yaml
name: Mordant                                         # up to 40 characters
summary: Textor’s first project, a memory system for agents.  # up to 160 characters
status: planned                                       # planned, active, paused or archived
repo: TextorHQ/mordant                                # optional, owner/name
```

Each project gets a page at `/projects/<id>/` that lists its posts. The old `/blog/projects/<id>/` address redirects there.

## Writing

Follow the [Textor values](https://github.com/TextorHQ/values/blob/main/VALUES.md): say it plainly, show the evidence, and link the work. Never put an invented number, quote or customer name in a post. Put the pull request or commit in `source` so a reader can check what the post describes.

## Check it

```sh
npm run dev      # drafts show at http://localhost:4321/blog/
npm run build    # fails on any bad field or file name
```
