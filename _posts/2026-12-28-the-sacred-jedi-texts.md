---
layout: post
title: The Sacred Jedi Texts
date: 2026-12-28 00:00:00
description: >
  AI amplifies what the person driving already knows,
  so the foundational software engineering books matter more now that agents write the code.
  Read them, and allow yourself to skim.
tags:
  - ai
  - software-engineering
header: /assets/images/Berruguete_ordeal.jpg
---

![Pedro Berruguete's 15th-century painting Saint Dominic and the Albigensians:
in a stone hall, a man feeds books into a fire with a long iron while another kneels with a book raised over his head,
and one gilt-bound book floats in the air above the flames, unburned,
as Saint Dominic points to it and a crowd in brocade robes looks up.](
    /assets/images/Berruguete_ordeal.jpg)
*Saint Dominic and the Albigensians, Pedro Berruguete, public domain, via [Wikimedia Commons](
    https://commons.wikimedia.org/wiki/File:Berruguete_ordeal.jpg).*

In *The Last Jedi*, Luke Skywalker walks up to the ancient tree on Ahch-To with a torch,
intending to burn it down along with the founding books of the Jedi Order kept inside it.
He hesitates,
and the ghost of Yoda calls down a bolt of lightning and burns the tree himself.
Luke protests on behalf of "the sacred Jedi texts," and Yoda is unbothered:

> "Oh, read them, have you? Page-turners they were not."
>
> \- *Yoda, [Star Wars: The Last Jedi](https://www.youtube.com/watch?v=8lJj_zgMOrI&t=63s)*

Luke gets as far as "Well, I…"

I think a lot of us treat our software engineering books the way Luke treated that library:
we revere them, we keep them on a shelf, and we haven't read them.
Now that agents write the code, it's tempting to let the tree burn.

I implore you: Read your books.
I mean the foundational ones for whatever kind of work you do,
whose ideas were already old when the current tools arrived,
like [*The DevOps Handbook*](https://itrevolution.com/book/the-devops-handbook/)
and [*Domain-Driven Design*](https://www.amazon.com/dp/0321125215),
along with the newer ones that carry those ideas forward,
like [*Vibe Coding*](https://itrevolution.com/product/vibe-coding-book/).
I keep a running list of mine on the [Linkfarm](/linkfarm/) page.

Allow yourself to skim.
A technical book still counts if you haven't read every page of it in order,
and Yoda was right that page-turners they are not.[^dns-and-bind]
I got that permission from Will Larson—in
a book of all things!—whose
*Crafting Engineering Strategy* has a chapter on [exploring](https://lethain.com/exploring-for-strategy/)
that says, "I highly encourage getting comfortable with skimming books."
Mortimer Adler's [*How to Read a Book*](https://en.wikipedia.org/wiki/How_to_Read_a_Book)
treats systematic skimming as a level of reading in its own right:
you go through a book in a limited amount of time to learn what it is about and how it is laid out.
A skim leaves you knowing what the book covers and where,
so that when the problem shows up in your work
you know which chapter to go back to and read properly.

Skimming can go wrong, and I've gotten it wrong myself.
When I [first flipped through *Vibe Coding*](/2026/06/its-the-devops-handbook-all-over-again/),
I decided that I already knew what was in it, and I put it down for months.
Be suspicious of a skim that concludes you have nothing to learn.

Reading as a team helps too.
In 2018 my manager took our team through *The DevOps Handbook*,
which put the same practices in front of all of us at once.

I'm pressing on this now because I see a lot of people driving without principles.
Agents let you move at 100 miles per hour,
and anyone can get behind the wheel, engineer and non-engineer alike.
An agent will build whatever you ask for at that speed.
What it won't reliably do is stop you when the release has grown too big,
when nothing is testing the output,
or when the architecture is backing you into a corner.

The models have read every one of these books, and more closely than any of us have.
That doesn't help much,
because the agent works from what you ask for,
and you can only ask for the principles you know about.
Without them you get [twenty guesses in one release](/2026/11/rediscovering-small-batch-flow/),
and you learn the principles the expensive way, by crashing the car.

Projects improve with better input.
With an agent, the input is everything you bring to it:
how you break the work down,
what you ask for,
what you tell it to check,
and what you've written in the instruction files it reads at the start of every session.
Each of those is a place where a principle out of a book ends up.
Small batch flow becomes a rule to keep pull requests small;
fast feedback becomes tests and linting that run before the agent calls the work done;
and bounded contexts become the module boundaries
that let more than one agent work in a codebase without colliding.

Better input is not the same as more input.
A [study of `AGENTS.md` files](https://arxiv.org/abs/2602.11988) found that agents do follow the instructions in them,
but that adding these files did not generally improve task success and raised inference cost by over 20%,
with repository overviews being the least helpful part.
A specific rule like ["Prefer determinism where possible"](/2026/12/determinism-is-cool-and-fun-and-very-hip/)
earns its place in the file, and knowing which rules are worth writing down comes from the books.

A few years ago, before any of these tools existed, I built an event-sourced system.
What steered it was a combination of the SOLID principles, *Domain-Driven Design*,
and [*Microsoft .NET - Architecting Applications for the Enterprise*](
https://www.amazon.com/Microsoft-NET-Architecting-Applications-Enterprise/dp/0735685355).
If I were starting that system fresh today, I'd want the principles from those same books steering the agent.
I think I'd make something better than what I made then,
but only because of the principles I bring and because I know what I want to see.

Other people's evidence points the same way.
Simon Willison [wrote](https://simonwillison.net/2025/Oct/7/vibe-engineering/)
that "AI tools amplify existing expertise,"
and that LLMs "actively reward existing top tier software engineering practices."
The 2025 DORA report came to the same conclusion about teams:
["AI doesn't fix a team; it amplifies what's already there."](
https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report)
Working in small batches is one of the seven capabilities it found AI's benefits depend on,
a year after the [2024 report](https://dora.dev/research/2024/dora-report/2024-dora-accelerate-state-of-devops-report.pdf)
wondered whether AI "may have caused the field to forget one of DORA's most basic principles—the
importance of small batch sizes."

Anthropic ran a [randomized trial](https://www.anthropic.com/research/AI-assistance-coding-skills)
with 52 mostly junior engineers.
The group that used AI assistance averaged 50% on a quiz about the concepts they had just used,
compared to 67% for the group that coded by hand.
The AI users who kept their understanding were the ones who asked for explanations and posed conceptual questions,
which is easier to do when a book has already told you which questions exist.

The engineers behind [Pomona](https://arxiv.org/html/2606.06752v3)
built an agent that opens deliberately tiny pull requests
and arrived at small batch flow by way of Kaizen,
without citing any of the books that had already written it down.
In each case the principle was sitting in a book before anyone needed it for agents.

Yoda has one more thing to say while the tree burns:

> "Wisdom they held, but that library contained nothing that the girl Rey does not already possess."
>
> \- *Yoda, [Star Wars: The Last Jedi](https://www.youtube.com/watch?v=8lJj_zgMOrI&t=63s)*

It's easy to hear that line as permission to skip the reading.
But near the end of the film there's a shot of a drawer on the Millennium Falcon,
and the books are in it.
Rey possessed everything in that library because she had taken the books with her.

So read your books.
Skim them if you have to, since page-turners they are not,
and keep them within reach the way Rey did.

## Footnotes

[^dns-and-bind]: I say this with love as someone who read all of *DNS and BIND*,
    which was a long slog.
