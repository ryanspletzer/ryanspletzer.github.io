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
as Saint Dominic points down at the fire and men in brocade robes look up at the book.](
    /assets/images/Berruguete_ordeal.jpg)
*Saint Dominic and the Albigensians, Pedro Berruguete, public domain, via [Wikimedia Commons](
    https://commons.wikimedia.org/wiki/File:Berruguete_ordeal.jpg).*

In *The Last Jedi*,[^amazing-movie] a grizzled Luke Skywalker walks up to the ancient tree on Ahch-To with a torch,
intending to burn it down along with the founding tomes of the Jedi Order stored inside of it.

He hesitates,
and at that moment the ghost of Yoda calls down a bolt of lightning and burns the tree down himself.
Luke protests this act, exclaiming about "the sacred Jedi texts," and Yoda is unfazed:

> Yoda: "Oh, read them, have you?"
>
> Luke: "Well, I mean..."
>
> Yoda: "Page-turners they were not."
>
> \- *[Star Wars: The Last Jedi](https://www.youtube.com/watch?v=8lJj_zgMOrI&t=63s)*

I think a lot of us treat our software engineering books the way the Jedi treated their texts in that last dusty library:
we revere them, we keep them on a shelf... and we haven't read them.
Now that agents write the code, it's tempting to let the proverbial tree burn,
thinking that we've all gained magical Force powers overnight.
But books matter more than ever now, because your results with AI amplify the principles you bring. (Or don't.)

The amount of reverence I have for the O'Reilly and Manning authors (to name just a couple publishers out of many)
and independent technical writers out there is deep,
and their writing has helped me out immensely in my career,
so it should come as no surprise when I implore you: Please read your books.[^meat-pudding]
I mean the foundational ones for whatever kind of work you do,
whose ideas were already old when the current tools arrived,
like [*The DevOps Handbook*](https://itrevolution.com/book/the-devops-handbook/)[^reading-as-a-team]
and [*Domain-Driven Design*](https://www.amazon.com/dp/0321125215),
along with the newer ones that carry those ideas forward,
like [*Vibe Coding*](https://itrevolution.com/product/vibe-coding-book/).
I keep a running list of mine on my [Linkfarm](/linkfarm/) page.[^linkfarm-journey]

Short of dedicated read-throughs, allow yourself to skim.
A technical book still counts if you haven't read every page of it in order,
and Yoda was right that "page-turners they are not."[^dns-and-bind]
I recently gave myself the permission to skim again, courtesy of Will Larson—in a book of all things!
His recent work
*[Crafting Engineering Strategy](https://craftingengstrategy.com/)*
has a chapter
on [exploring](https://lethain.com/exploring-for-strategy/)
that says, "I highly encourage getting comfortable with skimming books."
Mortimer Adler's [*How to Read a Book*](https://en.wikipedia.org/wiki/How_to_Read_a_Book)
treats systematic skimming as a level of reading in its own right, which he calls inspectional reading:
you go through a book in a limited amount of time to learn what it is about and how it is laid out.
After that, when a problem the book covers shows up in your work,
you know which chapter to go back to and read properly.

Skimming can go wrong, and I've gotten it wrong myself.
When I [first flipped through *Vibe Coding*](/2026/06/its-the-devops-handbook-all-over-again/),
I decided that I already knew what was in it, and I put it down for months.
Be suspicious of a skim that concludes you have nothing to learn.

I'm pressing on this now because agents let you move at 100 miles per hour,
anyone can get behind the wheel, engineer and non-engineer alike,
and I see a lot of people driving without principles.
An agent will build whatever you ask for at that speed.
What it won't reliably do is stop you when the release has grown too big,
when nothing is testing the output,
or when the architecture is backing you into a corner.

The models have likely incorporated training from every one of these books,
and more intimately than any of us have.
That doesn't always help much,
because the agent works primarily from what you ask for,
and you can only ask for the principles you know about.
An agent will explain small batch flow well if you ask it to,
but you have to know that small batch flow exists before you can ask,
and you have to know what it looks like before you can tell whether the agent stuck with it.
Without those principles in mind you might learn them the expensive way, by crashing the car.
Setting aside my flair for dramatic metaphors,
concretely what this type of careening is more likely to look like
is a [big ball of mud](https://en.wikipedia.org/wiki/Spaghetti_code#Big_ball_of_mud).

Knowing when a product is done takes principles too.
I've seen a bad tendency to keep adding things to a library, a module, a tool, or an app,
rather than understanding where the logical and sensible seams should be,
and an agent makes each addition cheap.
It will add the tenth feature as readily as the first,
and it won't tell you that the tool already does its job and the new feature belongs somewhere else.
Where those seams go is what the single responsibility principle in SOLID
and the bounded contexts in *Domain-Driven Design* are about,
and you have to know them before you can see that it's time to stop adding.

Mitchell Hashimoto gave a good example of a seam
[in a conversation with Ryan Peterman](https://www.developing.dev/p/e079-mitchell-hashimoto).
Mitchell built the Ghostty terminal,
and his new product, Rex, makes a direct network connection to a remote machine instead of going through SSH.
He said that people always ask him why he built Rex when he already had Ghostty,
and his answer was, "I think they're separate. Ghostty is a pure terminal."
Rex uses libghostty as the terminal emulator underneath it,
so the terminal stays a terminal and the remote connection work lives in a product of its own.

Projects improve with better input,
and with an agent the input is everything you bring to it:
how you break the work down,
what you ask for,
what you tell it to check,
and what you've written in the instruction files it reads at the start of every session
and the skills it lazy loads in throughout.
Each of those is a place where a principle out of a book ends up.
An understanding of Git coupled with industry practice and reading what others do
becomes a rule to keep commits and pull requests small
and following repeatable conventions,
which builds up a semantic history for yourself and your agents;
fast feedback becomes tests and linting that run before the agent calls the work done;
and bounded contexts become the module boundaries
that let more than one agent work in a codebase without colliding.
In the case of my Git practices,
I had worked enough with AI and semantic search
(and read Chip Huyen's fantastic *[AI Engineering](https://www.oreilly.com/library/view/ai-engineering/9781098166298/)*)
to see what an agent could do with enough semantically helpful history,
and I understood Git itself from reading [*Pro Git*](https://git-scm.com/book/en/v2).

Better input is not the same as more input.
A [study of `AGENTS.md` files](https://arxiv.org/abs/2602.11988) found that agents do follow the instructions in them,
but that adding the files did not generally improve task success and raised inference cost by over 20% on average.
Repository overviews, popular as they are, were not helpful.
What the authors did find the files useful for was "specifying non-standard coding practices,"
the things an agent would not do on its own.
A rule like ["Prefer determinism where possible"](/2026/12/determinism-is-cool-and-fun-and-very-hip/)
earns its place in the file for that reason,
and knowing which rules are worth writing down often is informed by the books.
You could alternatively interpret "non-standard coding practices" as
"practices that are outside of the statistical average,"
and I can pretty much guarantee you that striving for what the mean is from these models
is NOT the epitome of best practices.

A few years ago, before any of these tools existed, I built an event-sourced system.
It needed a history of the changes to its objects and of the jobs that ran over them,
and it needed to be loosely coupled, with message queues shuffling jobs out to workers.
Events in a database with change feeds helped to stitch it all together.
What steered the design was a combination of the SOLID principles, *Domain-Driven Design*,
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

Writing the code by hand used to teach you the concepts behind it as you went,
and some of that teaching goes away when an agent does the writing.
Anthropic ran a [randomized trial](https://www.anthropic.com/research/AI-assistance-coding-skills)
with 52 mostly junior engineers who were learning a library that was new to them.
The group that used AI assistance averaged 50% on a quiz about the concepts they had just used,
compared to 67% for the group that coded by hand.
The AI users who still scored well were the ones who asked for explanations and posed conceptual questions,
which is easier to do when a book has already told you which questions exist.

The engineers at Bloomberg behind [Pomona](https://arxiv.org/html/2606.06752v3),
the agent I [wrote about](/2026/11/rediscovering-small-batch-flow/) that opens deliberately tiny pull requests,
cite as the source of the idea Masaaki Imai's *Kaizen*, which came out in 1986.

Yoda has one more thing to say while the tree burns:

> "Wisdom they held, but that library contained nothing that the girl Rey does not already possess."
>
> \- *Yoda, [Star Wars: The Last Jedi](https://www.youtube.com/watch?v=8lJj_zgMOrI&t=63s)*

It's easy to hear that line as permission to skip the reading.
But near the end of the film there's a shot of a drawer on the Millennium Falcon,
and the books are in it.
Rey possessed everything in that library because she had taken the books with her.[^the-star-wars-illiterate]

If you want to go further with AI, or I would argue achieve things of durable value, read your books.
Skim them if you have to (since page-turners they are not),
and keep them within reach in your Jedi library.
*The Last Jedi* was a movie about learning from the past and growing beyond it,
and it's an apt analogy for the moment we're in now,
where we are needing to move forward as an industry
while also bringing the best of what traditional software engineering had to provide
into our present day practices.

## Footnotes

[^amazing-movie]: Which is an amazing movie, by the way. Fight me.

[^meat-pudding]:
    ["If you don't eat yer meat, you can't have any pudding!"](https://en.wikipedia.org/wiki/Another_Brick_in_the_Wall)

[^reading-as-a-team]: Reading as a team helps too.
    In 2018 my manager took our team through *The DevOps Handbook*,
    which put the same practices in front of all of us at once,
    while we were working on initiatives that depended on them.

[^linkfarm-journey]: My linkfarm book listings are just one person's journey through software engineering.
    Your journey can and should look different.
    And my journey is not done; as I write this I'm fervently reading
    *[Designing Data-Intensive Applications](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/)*,
    the second edition,
    which I've been meaning to get around to for a while since the first edition was out,
    and it is a great book.
    And I have the new edition of
    *[Observability Engineering](https://www.oreilly.com/library/view/observability-engineering-2nd/9781098179915/)*
    on-deck after that.

[^dns-and-bind]: I say this with love as someone who read all of *DNS and BIND*,
    which was a long slog.

[^the-star-wars-illiterate]: And presumably, she is going to read them,
    though there is a hilarious amount of evidence and theories out there
    that everyone in the Star Wars universe is
    [functionally illiterate](https://reactormag.com/most-citizens-of-the-star-wars-galaxy-are-probably-totally-illiterate/).
