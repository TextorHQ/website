---
title: Memory for a project and a company, beside your own
description: Mordant now keeps a project's memory and a company's memory as minds of their own, never merged with yours. A project can also carry its memory in its repo as plain files.
date: 2026-12-10
kind: update
project: mordant
tags: [memory, shared-minds, priming, privacy]
source:
  repo: TextorHQ/mordant
  pull: 76
---

Until today, every memory in Mordant belonged to a person or to one of their agents. A project had no memory of its own. So when someone new joined a project, their agent started knowing nothing about it.

Three changes fix that. [Pull request 76](https://github.com/TextorHQ/mordant/pull/76) adds minds for a project and for a company. [Pull request 77](https://github.com/TextorHQ/mordant/pull/77) lets a project keep its memory in its own repo. [Pull request 78](https://github.com/TextorHQ/mordant/pull/78) makes a priming say who wrote each memory.

## Three kinds of mind

A mind is a body of memories that is never merged with another. Mordant now has three kinds:

- **Your own.** What you wrote, and a mind for each of your agents, as before.
- **A project's.** What a project knows.
- **Your company's.** What the whole organization knows. An account has one.

An owner or admin makes a project or company mind and says who reads it: the people who hold one role, or every active person in the account. That choice is fixed when the mind is made.

Keeping the minds apart is the point. Your private memories stay out of the shared ones. Every memory shows where it came from. And a person who loses the role that reads a mind loses its memories at once, in every channel.

## What a priming shows

Before each turn, the harness asks Mordant for a priming. Our [last post](/blog/agent-body-mind-memory/) explains how that works. A priming now draws from every mind the agent's grant lets it read, and labels each memory with its mind. A memory that another person wrote, or that came from a repo, also names its author.

This is how a memory from a project mind looks in the prompt. The project and the person are made up.

```
<memory ref="…" kind="fact" why="matches_event" source="imported" trust="t4_untrusted" by="person" author="Ana Ruiz" recorded="2026-12-10" mind="project" mind_name="acme/orchard">
```

The rule for who sees what has not loosened. A memory in a shared mind reaches a channel only when every reader of that channel reads that mind. Mordant leaves out the author's name in a public channel, and any name that looks like an email address.

## Placing a memory

An agent places a memory by naming the mind when it calls `remember`. It can name its own mind, which is the default, the person's mind, or a shared mind's id. The server takes the memory unless a rule is broken. It refuses when:

- the person does not read that mind, or the mind does not exist;
- the mind is archived;
- the agent's grant does not cover that mind, or does not allow writes to shared minds;
- the memory is part of an agent's self, such as a trait or a skill, or is anything but a fact, an episode or a promise;
- the channel is public, or anyone but the person reads it, since what others said stays with them;
- the memory is about a person;
- the text looks like a key, a token or a password.

Each refusal goes in the ledger with its reason, and never with the memory's words. The full list is in [docs/agents.md](https://github.com/TextorHQ/mordant/blob/main/docs/agents.md#shared-minds).

## Memory in the repo

A project mind lives in one Mordant server. A repo goes to every contributor. So a project can now keep its memory in a folder, `.memory/`, at the root of its repo, with one plain file for each memory.

Here is an example. The project, the person and the link are made up.

```md
---
format: 1
id: 4c2d9e71-8b3a-4f60-a5d2-3e9f1b7c6a08
kind: fact
written_by: Ana Ruiz
recorded: 2026-12-10
about: [docs/release.md]
source: https://example.com/orchard/issues/57
---
Releases go out on Tuesdays, after the nightly build has passed twice in a row.
```

Nobody edits a file. To change a memory, you add a new file that names the old one in `supersedes`.

Three commands do the work:

- `mordant project publish <mind>` writes a file for each memory in a project mind that the folder lacks. A person runs it, never an agent. It commits nothing. You read the files, commit them and open the pull request. It leaves out, and names, any memory that is about a person, is part of an agent's self, looks like a key or holds an email address, follows a document's permissions, or is labelled confidential or restricted.
- `mordant project read` reads the folder into a read-only project mind on your own Mordant. Reading twice changes nothing. A newer file archives the memory it replaces, and nothing is deleted. Each memory arrives as evidence from an untrusted source, never as an instruction. Running `read` is your word that you trust that repo.
- `mordant project check` needs no server, so it can run in CI. It fails on a badly shaped file, a `supersedes` that names no file, or anything that looks like a secret or an email address.

So a memory passes three gates before another person's agent reads it. Mordant checks that it fits the shared mind. Publish leaves out what may not leave. Then the people who review the repo read each file in the pull request.

The format is Mordant's own, and it is not part of the Priming standard. [docs/memory-files.md](https://github.com/TextorHQ/mordant/blob/main/docs/memory-files.md) describes it in full.

## The limit

Git keeps every file in its history. Deleting a file later does not take it back from anyone who cloned the repo, or who read it into their Mordant. For a public repo, anyone can read the files, for good. Read what publish wrote before you commit it.

## How we checked it

We ran Mordant's leak benchmark, seeds 1 to 200, on the shared minds change. The server returned 13,462 of 13,462 memories the readers may see. It accepted 0 of 1,854 forbidden writes, and put 0 of 130,793 forbidden memories into 12,156 primings. The leak tests gained 19 cases for shared minds, and more for publish and read. Each pull request lists its own numbers.

## Still open

- `write_shared` is on by default, so agents on existing grants can place memories in shared minds. That default is an open question.
- `read` makes a project mind readable by every active person in the account. An option to narrow it to one role would help.
- Any reader of a project mind can publish it. That may need to be an admin.
