---
layout: post
title: Autocompact at 400k Feels About Right
date: 2026-12-05 00:00:00
description: >
  This morning after updating Claude Code I was offered an option to set the default autocompact to 400k,
  despite the fact that some models support a 1M context window.
  This tells me that Anthropic recognizes that past a certain point you enter the dumb zone.
tags:
  - ai
  - software-engineering
header: /assets/images/Plimsoll_mark.jpg
---

![A Plimsoll mark painted in white on a ship's hull where the blue topside meets the red-brown bottom paint:
a circle crossed by a horizontal line, flanked by the letters B and V,
beside a ladder of load lines labelled TF, F, T, S, and W.](
    /assets/images/Plimsoll_mark.jpg)
*Plimsoll mark, Niels Johannes, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), via [Wikimedia Commons](
    https://commons.wikimedia.org/wiki/File:Plimsoll_mark.jpg).*

*A Plimsoll mark, or load line, is painted on a ship's hull
to show how deep the ship can safely sit in the water once it is loaded.
The hull continues well above the line,
but a ship loaded past it is overloaded.*

This morning after updating Claude Code I was offered an option to set the default autocompact to 400k,
despite the fact that some models support a 1M context window.

Since long before this,
I've tried to stay away from contexts that go over even 200k
(the previous model limit),
both with Claude Code and other agentic coding tools.
Even now that 1M context windows exist I regularly try to stay under 200k,
and the 400k autocompact will serve as a good guardrail,
because really
[you don't ever want to autocompact](https://www.reddit.com/r/ClaudeCode/comments/1ybbufb/psa_autocompaction_is_a_huge_source_of_claude/).

I previously wrote about this in [Shedding Dead Context](https://www.spletzer.com/2026/03/shedding-dead-context/)
(which I posted right around the time Anthropic released 1M context windows),
where I outlined strategies to keep your context trimmed and avoid compaction
within the tight 200k windows of the time.
I expressed a desire for "something like 300K" as a modest buffer on top of 200k,
which felt cramped at times
(especially if you did not carefully tend to your skills/MCP garden).
This suggested 400k autocompact feels about right as a threshold given prior experience—but again,
you don't want to hit it.

Beyond the cost benefit
(you stop resending a very long context on every turn),
this tells me that Anthropic recognizes that past a certain point
you enter the "[dumb zone](https://newsletter.pragmaticengineer.com/p/context-engineering-with-dex-horthy),"
so this should be a win-win from both a cost standpoint
and a model effectiveness standpoint.

I'm far
[from the first to notice this new 400k autocompact suggestion/feature](https://www.reddit.com/r/ClaudeCode/comments/1yapctf/why_keep_a_1m_context_window_if_claude_code_now/).
And it raises the question of why one would keep a 1M context window at all
if Claude Code is going to autocompact at 400k anyway;
the way I think of it, the 1M window is headroom and the 400k threshold is your reasonable budget.
That headroom is for the occasional giant log file or investigation that legitimately runs long,
but you shouldn't plan on living in that zone most of the time.

I'm seeing a growing sense amongst colleagues in day-to-day work
that [small batches](https://www.spletzer.com/2026/11/rediscovering-small-batch-flow/)
are good for agents too, not just for humans,
much like how we break down epics into user stories and user stories into tasks.
So beyond the occasional large log file,
ask yourself (and your agent) whether a coding task, or any other large task, can be broken down
and divvied up among subagents as a series of smaller-context jobs,
perhaps even with smaller models to further save on cost and gain speed.
