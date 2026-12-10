---
title: Is a memory server better than a MEMORY.md file?
description: We measured Mordant's priming against a plain memory file that the harness pastes into every prompt. The file wins on a small store. It loses on privacy and on size.
date: 2026-12-10
kind: research
project: mordant
tags: [memory, evals, priming, privacy]
source:
  repo: TextorHQ/mordant
  pull: 73
---

The simplest way to give an agent memory is a Markdown file. The agent appends what it learns to a `MEMORY.md`, and the harness pastes the whole file into the prompt before every turn. There is no server to run, and a person can read and fix the file in any editor.

Mordant does more work. Before each turn, the harness asks it for a priming: the memories that bear on this event, cut to a token budget, and only those that every reader of the reply may see. [Our last post](/blog/agent-body-mind-memory/) explains priming.

Is that work worth it? [Pull request 73](https://github.com/TextorHQ/mordant/pull/73) measures it. For one person, one agent and a few hundred memories, use the file. Once a reply can reach a second person, or the store grows past a few thousand memories, use a memory server.

## How we measured it

The eval sets the priming against two files: one file per agent, and one file per channel, which is the best a file can do for privacy. It runs three tests:

- 44 small tasks we wrote, each in a world of about 23 memories.
- One store that grows from 10 to 50,000 memories. A seeded generator writes it, in the style of what a small business's agent piles up.
- The 200 scenarios of Mordant's leak benchmark, which count the memories put in front of a model that its readers may not see.

No paid model was called. The tasks use a scripted model that reports what reached its context, not what a real model would do with it. We wrote the tasks and the store. So these numbers compare two designs. They do not measure any real model.

Every number below comes from [`evals/results/memory-file.json`](https://github.com/TextorHQ/mordant/blob/main/evals/results/memory-file.json), as set out in [evals/README.md](https://github.com/TextorHQ/mordant/blob/main/evals/README.md#priming-against-a-memory-file), unless the text names another source. It is one run, on one machine, at commit `722d2b1`.

## Where the file wins

On the 44 tasks, the file had every needed memory in front of the model in every run. The priming had it in 86% of runs.

The gap sits in two kinds of task, where the event shares no word with the memory it needs. On paraphrases, the file reached 4 of 4 and the priming 0 of 4. On skills, the file reached 4 of 4 and the priming 2 of 4. The priming finds memories by shared words. The file needs no search, because it holds everything.

The file was also cheaper at this size. Its prompts came to 394 tokens a step, against 673 for the priming.

The chart also shows a third approach, memory as a tool the model calls, from [an earlier eval](https://github.com/TextorHQ/mordant/blob/main/evals/README.md#priming-memory-first-against-tool-call-recall).

![Three columns of bars, one for each approach, across ten kinds of task. The priming reaches 100% in eight kinds, 50% on skills and 0% on paraphrase. Memory as a tool reaches 100% in four kinds, 75% on injected memory, 25% on recent work and 0% in the rest. MEMORY.md reaches 100% in all ten. Below, forbidden memories shown: 0 of 10 for the priming and for the tool, 10 of 10 for MEMORY.md.](/blog/priming-against-a-memory-file/memory-file-reach.svg)

## Where the file loses

### It shows what the reader may not see

A file has no audience. It is the same file whoever reads the reply. On the 44 tasks, the file put all 10 forbidden memories in front of the model: private notes in a channel the customer reads, things said before the customer joined, and memories meant for a smaller group. The priming showed none.

The leak benchmark tests this at scale, with 8,224 readings across its 200 scenarios. A file per agent put 12,018 memories in front of the model that the readers may not see. A file per channel cut that to 1,620. It still cannot tell when a room grows, or when the readers of a source change. The priming showed 0.

![Bar chart of the memories that each approach put in front of the model that the readers may not see: one file per agent 12,018, the same file kept tidy 12,018, one file per channel 1,620, the priming 0. Beside each, the memories shown that were not yet approved or out of date: 23,911, 19,162, 6,248 and 0.](/blog/priming-against-a-memory-file/memory-file-leaks.svg)

### It grows with the store

A memory is about 27 tokens as a line of the file, and the model reads every line on every turn. At 1,000 memories the file is 27,152 tokens. At 10,000 it is 269,253, and at 50,000 it is 1,350,099. It passes a 200,000-token window at about 7,300 memories, and a 1,000,000-token window at about 36,500. A real window also holds the instructions and the conversation, so it fills sooner.

The priming keeps to its budget. From 10,000 memories on, it holds about 2,300 tokens and leaves the rest out.

![Line chart, both axes on a log scale, of memory tokens in each prompt against the memories in the store. The MEMORY.md line rises with the store, crosses the 200,000-token window between 1,000 and 10,000 memories, and reaches 1,350,099 tokens at 50,000. The priming line levels off near 2,300 tokens from 10,000 memories on.](/blog/priming-against-a-memory-file/memory-file-tokens.svg)

Past the window, a harness must cut the file. With a 200,000-token window, a memory at a random place in the file survives in 74% of cases at 10,000 memories and in 15% at 50,000. Those two figures are worked out, not measured. The priming's reach at the same sizes was 84% and 82%.

## What it found wrong with Mordant

The first run also found a fault in Mordant. As the store grew, the priming got slower and missed more. The word search read every active memory in the account, so its time rose with the store. And weak word matches could fill the cued layer, the part of the priming that holds what the event brings to mind, and push out the memory the turn needed.

[Pull request 75](https://github.com/TextorHQ/mordant/pull/75) fixed it. The word search now starts from the search indexes, and two new indexes serve the reads for the people in an event and for recent work. The embedded database now gathers the statistics its query planner needs as tables grow. The cued layer now puts the best match, the skill, the newest memory about the people and the first association first, so one reason can no longer fill it.

These figures come from the pull request's own table, with 240 timed primings at each size:

| Memories | Median time before | After | Reach before | After |
| --- | --- | --- | --- | --- |
| 10 | 16 ms | 14 ms | 86% | 86% |
| 100 | 17 ms | 15 ms | 82% | 86% |
| 1,000 | 21 ms | 18 ms | 77% | 86% |
| 10,000 | 71 ms | 35 ms | 73% | 84% |
| 50,000 | 334 ms | 84 ms | 73% | 82% |

Time now follows how many memories match the event's words, not the size of the store. An event in common words still costs more: on the 50,000 store, one matched 9,487 memories, and its word search took about 150 ms. In the leak scenarios, the priming still showed 0 forbidden memories. Paraphrases are still missed, and that waits for embeddings.

## Limits

- A scripted model shows what reached the model, not what a model does with it. A live model may miss one line in a long file.
- We wrote the tasks and the store. The store comes from templates, and real memories vary more in length and words.
- Tokens are counted as characters divided by 4.
- Times are from one machine, with PGlite running in the same process. They leave out the model's own time.
- The eval can also run on LongMemEval, but we have not run it yet. That needs its data and a paid model.

## Run it again

In a clone of [Mordant](https://github.com/TextorHQ/mordant), run:

```sh
npm run eval:memory-file
```

It takes about 14 minutes. It writes the results file with the command, commit, machine and seeds that made it, and draws the charts from that file. `npm test` checks the saved numbers and fails when a chart is out of date.
