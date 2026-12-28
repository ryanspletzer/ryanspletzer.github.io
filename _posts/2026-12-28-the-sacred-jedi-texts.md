---
layout: post
title: The Sacred Jedi Texts
date: 2026-12-28 00:00:00
description: >
  The foundational software engineering books matter more now that agents write the code,
  because the person driving still has to supply the principles.
  Read them, and allow yourself to skim.
tags:
  - ai
  - software-engineering
---

In *The Last Jedi*, Luke Skywalker walks up to the ancient tree on Ahch-To with a torch,
intending to burn it down along with the founding books of the Jedi Order that are kept inside it.
He hesitates,
and the ghost of Yoda shows up and calls down a bolt of lightning to burn the tree himself.
Luke protests on behalf of "the sacred Jedi texts," and Yoda is unbothered:

> "Oh, read them, have you? Page-turners they were not."
>
> \- *Yoda, Star Wars: The Last Jedi*

Luke doesn't give much of an answer to that question.

I think a lot of us treat our software engineering books the way Luke treated that library:
we hold them in reverence, we keep them on a shelf or in a list of things to get to someday,
and we haven't read them.
Meanwhile there's a growing sentiment that it's fine to let the tree burn,
because the agents write the code now.

My advice is to read your software engineering books.

<!-- Policy -->

Read your books.
By "your books" I mean the foundational ones for whatever kind of work you do:
the ones whose ideas were already old when the current tools arrived,
like [*The DevOps Handbook*](https://itrevolution.com/book/the-devops-handbook/)
and [*Domain-Driven Design*](https://www.amazon.com/dp/0321125215),
along with the newer ones that carry those ideas forward,
like [*Vibe Coding*](https://itrevolution.com/product/vibe-coding-book/).
I keep a running list of mine on the [Linkfarm](/linkfarm/) page.
I would hold to this most firmly at the moment it seems least necessary,
which is when an agent can produce the code for you in minutes.

<!-- Operations -->

Allow yourself to skim.
I think what stops a lot of folks is the idea
that a technical book only counts if you read every page of it in order.
Yoda was right that page-turners they are not.[^dns-and-bind]
Some books make their point in the first few chapters and spend the rest on case studies,
and some are references where reading the entirety was never necessary.
A skim still leaves you knowing what the book covers and where it covers it,
so that when the problem shows up in your work,
you know which chapter to go back to and read properly.

Skimming does have a way of going wrong, and I've done it.
When I [first flipped through *Vibe Coding*](/2026/06/its-the-devops-handbook-all-over-again/),
I decided that I already knew what was in it, and I put it down for months.
I was wrong about that,
so I'd say to skim in order to find out what a book has in it,
and to be suspicious of a skim that concludes you have nothing to learn from it.

Reading as a team helps as well.
Back in 2018 my manager took our team through *The DevOps Handbook*,
which put the same practices in front of everyone on the team at once.

<!-- Diagnosis -->

The reason I'm pressing on this now is that I see a lot of people driving without principles.
I mean driving in the sense I used in that same post:
agents let you move at 100 miles per hour,
and anyone can get behind the wheel now, engineer and non-engineer alike.
An agent will build whatever you ask for at that speed.
What it won't reliably do is stop you when the release has grown too big,
when nothing is testing the output,
or when the architecture is backing you into a corner.

The models have read every one of these books, for what it's worth,
and probably more closely than any of us have.
But in my experience an agent applies the principles you ask it to apply,
and you can only ask for the ones you know about.
Without them, people end up learning the principles the expensive way, by crashing the car,
or they don't learn them at all and conclude that the tools don't work.
It's how you get [twenty guesses in one release](/2026/11/rediscovering-small-batch-flow/),
and it's a good part of why individuals feel faster while their teams ship about the same amount as before.

<!-- Refine -->

What I keep finding is that projects improve with better input.
With an agent, the input is everything you bring to it:
how you break the work down,
what you ask for,
what you tell it to check,
and what you've written in the instruction files it reads at the start of every session.
Each of those is a place where something out of a book ends up.
Small batch flow becomes a rule to keep pull requests small;
fast feedback becomes tests and linting that run before the agent calls the work done;
and bounded contexts become the module boundaries
that let more than one agent work in a codebase without colliding.
The rule I floated [last week](/2026/12/determinism-is-cool-and-fun-and-very-hip/),
"Prefer determinism where possible,"
is the same move:
a principle written down where the agent will read it.

<!-- TODO(Ryan): a concrete project of yours where better input visibly improved the result would go here. -->

The weeks where I've moved fastest on my own projects
were the ones where the tests and CI were already in place,
and I knew to put them in place because I had read about why they matter
long before there was an agent to hand them to.

<!-- Exploration -->

The evidence from others points the same way.
Gene Kim and Steve Yegge wrote *Vibe Coding* for the AI era,
and it spends much of its length restating the fast flow and fast feedback of *The DevOps Handbook*.
Gergely Orosz
[observed](https://newsletter.pragmaticengineer.com/p/slow-down-to-speed-up)
that individual productivity is up while team productivity is flat.
The [2024 DORA report](https://dora.dev/research/2024/dora-report/2024-dora-accelerate-state-of-devops-report.pdf)
wondered whether AI "may have caused the field to forget one of DORA's most basic principles—the
importance of small batch sizes,"
and the [2025 report](https://dora.dev/research/2025/dora-report/)
lists working in small batches among the capabilities that AI's benefits depend on.
The engineers behind [Pomona](https://arxiv.org/html/2606.06752v3)
built an agent that opens deliberately tiny pull requests
and arrived at small batch flow by way of Kaizen,
without citing any of the books that had already written it down.
In each case the principle was sitting in a book before anyone needed it for agents.

<!-- TODO(Ryan): the above reuses sources from your earlier posts; add any other evidence you had in mind. -->

Yoda has one more thing to say while the tree burns:

> "Wisdom they held, but that library contained nothing that the girl Rey does not already possess."
>
> \- *Yoda, Star Wars: The Last Jedi*

It's easy to hear that line as permission to skip the reading.
But near the end of the film there's a shot of a drawer on the Millennium Falcon,
and the books are in it.
Rey possessed everything in that library because she had taken the books with her before she left.

So read your books.
Skim them if you have to, since page-turners they are not,
and keep them within reach the way Rey did.

## Footnotes

[^dns-and-bind]: I say this with love as someone who read all of *DNS and BIND*,
    which was a long slog.
