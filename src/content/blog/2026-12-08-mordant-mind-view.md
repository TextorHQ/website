---
title: Mordant starts with a mind you can read
description: Mordant's code is now public. The first thing we added is the mind view, which shows a person every memory they may see, in any state.
date: 2026-12-08
kind: update
project: mordant
tags: [memory, mind-view, authorization]
source:
  repo: TextorHQ/mordant
  pull: 2
---

Mordant, our memory service for agents, now has a public home at [TextorHQ/mordant](https://github.com/TextorHQ/mordant). Two changes landed today: the starting code, and the first new feature on top of it.

## Where it starts

Mordant begins from version 0.1 of a memory service we had already built under another name. [Pull request 1](https://github.com/TextorHQ/mordant/pull/1) brings it in, renamed. It is early, and the API will change before 1.0.

The service rests on one rule, checked inside the database query: an agent may recall a memory only if every person who will see its answer could already see that memory, and the agent's grant covers it. Agents reach it over MCP or HTTP. Every change is written to a hash-chained ledger. You can run it yourself with Docker.

## The mind view

Recall is for agents. It returns only current memories, in one channel. That leaves a gap: a person had no way to see everything an agent holds about them, including what it no longer uses.

[Pull request 2](https://github.com/TextorHQ/mordant/pull/2) closes that gap with the mind view. It has two routes:

- `GET /v1/mind` lists every memory the signed-in person may see, in any state: active, candidate, faded or superseded.
- `GET /v1/mind/:id` returns one memory with its whole story: the versions before and after it, what it was built from, what was built from it, and every ledger event that touched it.

Two choices shaped it.

**Nothing is hidden from the person a memory belongs to.** A memory that was replaced is still there, marked `archived`, with a link to what replaced it. People do not delete what they once believed; a newer belief takes its place. Mordant works the same way, so correcting a memory supersedes it and does not remove it.

**Seeing more does not mean a weaker check.** The mind view applies the recall rule with one viewer. The person must have been in the memory's audience and must still be able to read every source it came from. The filter runs inside the query, as it does for recall. The routes take a person's session and refuse an agent's token.

## Check it

The rule and the routes are described in [docs/architecture.md](https://github.com/TextorHQ/mordant/blob/main/docs/architecture.md). The tests are in [test/mind.test.ts](https://github.com/TextorHQ/mordant/blob/main/test/mind.test.ts), and `npm test` runs them with the leak tests.

## What comes next

Next is Ramble: a mode where you ramble loose thoughts and Mordant keeps them as memories. After that come a web front-end and native apps for iOS and Android, all built on the mind view. The [roadmap](https://github.com/TextorHQ/mordant/blob/main/ROADMAP.md) has the longer plan.
