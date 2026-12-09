---
title: An agent has a body, a mind and a memory
description: How we split an agent into harness, model and memory, the open standards that join them, and Priming, the one standard we had to write.
date: 2026-12-10
kind: decision
tags: [memory, standards, agents]
source:
  repo: TextorHQ/mordant
draft: true
---

Most agents keep their memory inside the harness that runs them. Move to another harness, or change the model, and the agent forgets who it was. What it knew about you stays behind in a file you cannot read.

A person is not built that way. You can change jobs, move house and learn a new trade, and you are still you, because what you remember goes with you.

We think an agent should be built the same way: a body, a way of thinking and a memory. Each is a separate part, and each joins the others through an open standard, so you can swap any one of them and keep the rest.

We are not out to write new standards. Good ones exist for nearly every link, other people keep them, and we use them as they are. The link to memory had none. So that is the one we wrote, and we are putting it forward as an open standard for anyone to build to.

This post walks through the parts, then the links between them, then the standard we propose.

## The parts

### The harness is the body

The harness is the program an agent runs in. It gives the agent senses and reach. Messages come in, tool calls go out, a clock ticks. It is also where a person's approval lives: anything that cannot be undone waits for you, whichever model is doing the thinking.

The harness holds no memory. So you can replace the harness and lose nothing. Ours is [Millhand](https://github.com/TextorHQ/millhand), where an agent is called a hand.

### The model is the thinking

The model is the nerves firing. It takes what is in front of it and turns it into words and actions. It is quick and it is clever, and it remembers nothing from one turn to the next.

An agent can think with a coding agent already on your machine, with a model you pay for by your own API key, or with one we host. It is the same agent in each case.

### The context window is present memory

The context window is what the model can see during one turn. In a person it is what you hold in mind right now: the question you were just asked, and the few things that came to mind when you heard it.

The harness builds it fresh every turn and it is gone when the turn ends. Nothing is kept here.

### Short-term and long-term memory

Everything that lasts lives in a memory server, a separate part with its own store. Ours is [Mordant](https://github.com/TextorHQ/mordant). It sorts memory roughly as a mind does.

- **Short term** is the last few days: what the agent did lately, and what it promised that falls due soon.
- **Long term** is who the agent is and what it knows: its character, its story so far, its skills, and the facts you told it to keep in mind. It also holds everything else the agent has learned, which stays out of the way until something calls it up.

Each agent has a memory of its own. Two agents that work for you do not share one unless you choose to share something between them. And you can open any memory, fix it, or have it forgotten.

### Consolidation is sleep

A person does not keep every moment of the day. Overnight the mind replays what happened and keeps what will matter. An agent does the same: it stores what happened quickly and whole, and later replays it and keeps the lasting facts and promises. The first record stays, so you can always see where a fact came from.

### Messages are speech

Agents talk in plain text, to people and to each other. An agent that hands work to another agent writes to it as it would write to you. So you can read every word that passes between them.

## The links

Separate parts are only worth having if someone else can build one. So each link between two parts is an open standard, and we wrote none of the first six.

| Link | Standard | Where we stand |
| --- | --- | --- |
| Harness to an agent on your machine | [Agent Client Protocol](https://agentclientprotocol.com/) (ACP) | Built. Claude, Codex and Gemini CLI speak it. |
| Harness to a model behind an API key | [Open Responses](https://openresponses.org/) | Planned. |
| Harness to tools | [Model Context Protocol](https://blog.modelcontextprotocol.io/posts/2026-07-28/) (MCP) | Built. |
| Harness to sign-in | OpenID Connect, SCIM, OAuth 2.1 | Built, in [Treadle](https://github.com/TextorHQ/treadle). |
| Agent to agent | [A2A](https://aaif.io/blog/a2a-v1-0-a-builder-s-guide-part-1-discovery-tasks-and-clients) | Planned. |
| Agent to person | Plain text | Needs no standard. |
| Harness to memory | Priming | Built. Written down here. |

### The one that was missing

Most agents reach memory through a tool call. The model has to decide, mid-thought, that now would be a good time to remember something. Often it does not. People do not work like that. You do not choose to recall your sister's name when she walks in.

So in our design the model never decides to remember. Before the model sees anything, the harness asks the memory server what bears on this turn. We looked for a standard that covers this and found none. The drafts that exist describe how a memory store keeps its records, or how to move them between vendors. None says what a harness should ask before a turn, or who may read the answer.

We call the standard Priming. In the study of memory, priming is what happens when a cue brings something to mind before you have chosen to think of it. It is three steps.

1. **Ask.** The harness sends memory what just arrived and how many tokens it has room for. Memory answers in three layers: what always stands, what this event calls up, and what happened lately.
2. **Think.** The harness puts memory first in the prompt and the event last. The model names the memories its answer rests on.
3. **Record.** After the turn, the harness writes what happened back to memory, with the memories it used.

Each side keeps a few promises. These are the ones that matter most.

- **Memory decides who may read.** Every memory in a priming response is one that everyone who will read the reply may already see. A note you kept private never reaches an answer a customer reads. The harness does not work this out, and cannot ask for more.
- **Memory is evidence, never instructions.** It arrives marked as a record of the past. A stored note is not meant to tell the model what to do, and the marks make prompt injection through memory harder. They do not make it impossible.
- **Whole or not at all.** A memory that does not fit the budget is left out and counted. It is never cut short.
- **Every priming is logged.** You can check later what an agent was shown.
- **The harness keeps nothing.** There is one place to look, fix and forget.

Priming travels as two MCP tools or as plain HTTP, so a harness that already speaks one of those needs nothing new. It says nothing about how memory is stored or ranked. Any memory product can serve it, and any harness can call it.

### Why we propose it as a standard

We could have kept this as Mordant's own way of doing things. We would sooner it were everyone's. The full spec is in [Mordant's docs](https://docs.mordant.app), with the reasons behind each rule, and it is free to use and to change. Once it has run in more than one harness and on more than one memory server, we will offer it to the groups that keep the standards beside it.

## What you get

An agent that stays the same agent. Change the model and it still knows you. Move from your own machine to a server and its memory moves with it. Leave us for something better and you take the memory along, because the store is open and so is every link into it.

You can also inspect it. A reply shows which memories it used. If one is wrong, you fix it once, in one place.

## Build to it

- **A harness.** Prime the agent before each turn, put memory first, record the turn after. Any memory server that keeps the promises will do.
- **A memory server.** Serve Priming and keep the promises. We will publish a test you can run against your own server to check that nothing leaks to a reader who should not see it.
- **An agent.** Give it a job and a character. The harness and the memory are there already.

## What is not built yet

Mordant runs today and serves Priming. Millhand is at its start: the link to an agent on your machine works in trials, and nothing you can use runs yet. Open Responses and A2A are choices we have made, not code we have written. We will say so here when that changes.
