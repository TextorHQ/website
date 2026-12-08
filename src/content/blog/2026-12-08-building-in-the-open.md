---
title: Why Textor builds in the open
description: Open is our default. Here is what that means, what we keep closed and why, and how the work gets paid for.
date: 2026-12-08
kind: essay
tags: [open-source, values]
source:
  repo: TextorHQ/values
---

Textor studies how AI agents remember. That work is only worth trusting if others can read it, run it and prove it wrong. So open is our default: code, research and the reasons behind our decisions are public unless we write down a reason to close them.

## What open means here

Open is more than the code. When we publish research, we publish the method, the data and the code with it, and we include the results that did not work. Issues, plans and design notes live in public where they can.

A claim without a way to check it is only a claim. Every result we share should come with what you need to run it again.

## What stays closed, and why

Some things stay closed. When they do, we say what is closed and why, in the place a reader would look. Good reasons are narrow: the thing holds customer data, secrets or security details, or it is the running setup of our hosted service. "It might help a competitor" is not a reason on its own.

Today that looks like this:

- [Our values](https://github.com/TextorHQ/values) are public, under CC BY 4.0.
- [This website](https://github.com/TextorHQ/website) is public, down to the copy you are reading.
- Our infrastructure code is private. It holds how our accounts, state and deploys are set up, which is the kind of detail that should stay closed.

## Run it anywhere

Everything we ship can run three ways: on your own machines, inside your company, or hosted by us. You choose, and you can always leave with your data.

Running it yourself is free. Companies that want it inside their own network pay for a licence and our help. People who want us to run it pay a subscription. That money pays for the open work.

## What comes next

Our first project is a memory system for agents. Like everything here, it starts open. We will write about it on this blog as it takes shape: what we decided, what we tried and what we found.

The full text of our values, with how we check our work against them, is in [VALUES.md](https://github.com/TextorHQ/values/blob/main/VALUES.md).
