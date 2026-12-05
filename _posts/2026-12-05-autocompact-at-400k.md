---
layout: post
title: Autocompact at 400k
date: 2026-12-05 00:00:00
description: >
  This morning after updating Claude Code I was offered an option to set the default autocompact to 400k,
  despite the fact that some models support a 1M context window.
  This tells me that Anthropic recognizes that past a certain point you enter the dumb zone.
tags:
  - ai
  - software-engineering
header: /assets/images/small-batch-flow.jpg
---

![Dunce hat?](
    /assets/images/small-batch-flow.jpg)
*The sign in our laundry room.*

This morning after updating Claude Code I was offered an option to set the default autocompact to 400k,
despite the fact that some models support a 1M context window.

Long before this I've tried to stay away from contexts that even go over 200k
(the previous model limits).

Even with the introduction of 1M context windows I regularly try to stay under 200k,
and with the introduction of 400k autocompact it will serve as a good guardrail to stay even under that,
because really
[you don't ever want to autocompact](https://www.reddit.com/r/ClaudeCode/comments/1ybbufb/psa_autocompaction_is_a_huge_source_of_claude/).

I previously wrote about in [shedding dead context](https://www.spletzer.com/2026/03/shedding-dead-context/)
(which I posted right around the time Anthropic released 1M context windows),
where I outlined approaches and strategies to keep your context trimmed to avoid compaction
with the tight prior 200k windows.
I expressed a desire to have "something like 300K" to have a modest buffer on top of 200k,
which felt crammed at times
(especially if you did not carefully tend to your skills/MCP garden).
The introduction of this suggested 400k autocompact feels about right as a threshold given prior experience—but again,
you don't want to hit this.

Supposed cost benefits aside
(continuing to send long contexts out over multiple turns),
this tells me that Anthropic recognizes that past a certain point
you enter the "[dumb zone](https://newsletter.pragmaticengineer.com/p/context-engineering-with-dex-horthy),"
so this should be a "win-win" from a cost and effectiveness standpoint
as well as from a model effectiveness standpoint.

I'm far
[from the first to notice this](https://www.reddit.com/r/ClaudeCode/comments/1yapctf/why_keep_a_1m_context_window_if_claude_code_now/).
That thread asks why you would keep a 1M context window at all
if Claude Code is going to compact at 400k anyway,
and I think it's a fair question.

My answer is that the 1M window is headroom and the 400k threshold is the budget.
This is analogous to the RAM comparison I made in the earlier post:
you want more memory installed than you plan to use day to day,
so that the one time a task has to read a giant log file or a sprawling diff,
it doesn't fall over in the middle of a turn.
With the old 200k windows that kind of surprise forced a compaction at the worst possible moment,
right in the middle of the work.
With 1M of room sitting behind a 400k threshold,
the session has room to finish what it was doing.

That headroom is for the occasional surprise, though,
and I don't plan on living in it.
The habits that kept me under 200k are the same ones that will keep me under 400k:

- I keep each session to one task and run `/clear` before starting the next one.
  A session is a batch,
  and I [recently wrote](https://www.spletzer.com/2026/11/rediscovering-small-batch-flow/)
  about why those should stay small.
- When a task is too long for one session,
  I have Claude write the current state of the work to a file,
  and then I start a fresh session that reads that file.
  That is a handoff where I can see and edit what carries over,
  whereas with autocompaction I get whatever summary it decides to give me.
- I push exploration out to subagents.
  They do their reading in their own context windows and return only the conclusion,
  so the fifty files they opened never land in my main session.
- If I really do have to compact,
  I run `/compact` myself at a natural stopping point,
  with instructions on what to keep.

The 400k default doesn't change any of that.
It just puts a guardrail at about the place where I would have wanted one anyway,
and it's a tacit admission from Anthropic that a 1M window is not a 1M budget.
If autocompact ever does fire on me at 400k,
I'm going to treat it the same way I treat a mountain of laundry,
which is as evidence that I let the batch get too big.
