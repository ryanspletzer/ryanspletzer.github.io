---
layout: post
title: Capacity Planning is Weird Now
date: 2026-12-12 00:00:00
description: >
  I can't estimate my way out of a paper bag these days.
  AI technology has thrown my and other people's ability to estimate way out of whack,
  and it may not be for the reasons you think.
tags:
  - ai
  - software-engineering
  - vibe-coding
header: /assets/images/The_Fortune-Teller_MET_DT36.jpg
---

![Georges de La Tour's 17th-century painting The Fortune Teller:
a richly dressed young man holds out his hand to an old woman who is telling his fortune,
while the three women standing around him quietly pick his pocket and cut the medal from his chain.](
    /assets/images/The_Fortune-Teller_MET_DT36.jpg)
*The Fortune Teller, Georges de La Tour, CC0, via [Wikimedia Commons](
    https://commons.wikimedia.org/wiki/File:The_Fortune-Teller_MET_DT36.jpg).*

I can't estimate my way out of a paper bag these days,
and I think I'm not alone.
This phenomenon is affecting engineering teams' ability to truly do capacity planning for themselves.
Things that we think will take forever are getting done more quickly than expected,
and small things that we think should take a day get stretched out beyond belief
(and not because the implementation is hard).
AI assistance has been such a paradigm shift,
and output per engineer varies so much more than it used to (and changes over time).
These aspects, along with other factors,
like the never-ending ability to explore [optionality](https://itrevolution.com/articles/the-value-of-vibe-coding-or-the-good-faafo/),
can cause release dates to change and move out further than you expect.

One might assume the estimates are off in one direction,
because everything gets done sooner now,
but what I see is that they are off in both directions,
and that the size of a piece of work no longer tells me which way we're going to be wrong.

## Worry about what to do next

I recommend that folks start considering using basic sequencing of phases of items they want to accomplish on roadmaps,
and stop stressing about exact dates and capacities,
and just worry about what to do *next*.

In practice that means a roadmap that reads as an ordered list of phases,
each one small enough to release on its own,
with no dates attached to anything past potentially the phase you are in,
with an emphasis on trying to unblock whatever is holding up this phase to stick the landing.
When someone asks when phase three will land,
the answer is that it comes after phase two,
and that you'll know more once phase one is in front of people.

Some dates are real, of course:
a conference, a contract renewal, or a compliance deadline.
When you have one of those,
my recommendation is to hold the date fixed and adjust the scope (if possible)
and limit the optionality exploration accordingly,
and decide ahead of time which phase(s) you are willing to leave on the other side of that deadline.
This also requires us to collectively decide which things are "real" deadlines
and which ones are derived simply from desires, especially arbitrary ones.

## Ask the team, and ask often

If you want to know if a given team is at capacity,
just *ask* them.
They will tell you,
at this moment,
how they are feeling and what is ahead of them.
But the days of being able to derive at a next quarter level what your
capacity is,
through exercises like moving (or splitting) unfinished epics from one quarter to the next,
is increasingly difficult to reason about.

A capacity exercise for next quarter has to assume how much each person will get done,
and that assumption is the part that is increasingly hard to predict.
The team's answer today is a measurement rather than a forecast,
and it expires quicker than the fresh loaf of bread I get from the bakery that gets moldy each week.
So the way to keep it useful is to ask again often
instead of asking once and planning a quarter around the answer.
Vibe coding (in the non-pejorative sense) begets vibe estimation.
The cadences with which we used to plan don't hold up
to the new world where we can implement things so quickly
that we can technically be "done" while simultaneously being "not done"
because we are trying out a few different further options based on stakeholder feedback,
and perhaps (to our detriment) squeezing in that *one last thing*
that someone wanted to see.[^export-to-excel]

At the beginning of the Gen AI boom
our team realized we needed to talk daily
given the highly dynamic and changing nature of what was happening,
and I think this increased frequency needs to happen in our practices around planning,
and it should be scaled to impact and scope.
Delivering an internal dashboard for your company is not the same shape of activities
as delivering a customer-facing feature in your products (or perhaps a batch of them at once).

## Sequencing holds up when dates don't

The reason I land on sequencing in phases is that an order of items holds up under the kinds of variance
that break plans with exact dates.
If the big first phase gets done in two days
and the small second phase stretches out to two weeks,
the third phase is still next,
and nobody has to redraw anything.
A plan with dates on it has to be adjusted every time one item comes in early or late,
and these days nearly every item comes in early or late.

Sequencing also goes hand in hand with the principle of [small batch flow](/2026/11/rediscovering-small-batch-flow/).
When each phase is small enough to ship by itself,
you get feedback from real usage before you commit to the next one,
and that feedback is allowed to change the order.
A small phase also touches fewer people and fewer systems,
so there are fewer stakeholders to align and fewer queues to wait in,
which are the things that now influence how long the work takes.
I would rather re-sort a list after every release
than defend a date that was set before anyone had used the latest feature(s).

## Estimates err in both directions

There are a few things going on that make the old way of estimating fall apart.
The big things finish early because what made them big was mostly the amount of code.
When I size something up as taking forever,
I am usually picturing how much there is to write,
and writing is the part that AI assistance compresses the most.
A large build with clear boundaries and few outside dependencies
can now come together in a fraction of the time I would have guessed.

The coding time that remains is also erratic and highly variable.
An estimate used to lean on a rough shared sense of how long a piece of work takes a competent engineer.
Now the same story might take an afternoon when the agent(s) get it right on the first pass,
or most of a week when it doesn't and you end up unwinding what it built,
and it is hard to tell ahead of time which one you're going to get.
It also depends a great deal on who is doing the work and how they drive their tools.
Averaging across a team used to smooth that out,
and I don't think it does anymore.

Further, the small things stretch out because what makes them long has little to do with code.
There are three causes for this, and they often emerge simultaneously.

The first is optionality.
When a working prototype of an alternative costs an hour,
you build the alternative,
and then a third one,
and now there are three working versions and a decision to make.
Building them was cheap,
but choosing between them is a conversation among people,
and that conversation takes as long as it ever did.[^photography-analogy]

The second,
and I think the largest,
is the stakeholder alignment that was adjacent to coding already.
I have watched projects where the build-out itself didn't take long at all,
and the release then sat through long bouts of stakeholder alignment before it went anywhere.
Almost every time,
the root of it was a batch that had grown too big:
the more that goes into a release,
the more people have a stake in it,
and the more of them have to agree before it can ship.
Small changes are not exempt from this.
Once upon a time, when implementation took longer,
the adjustments you could make at the end were smaller,
and even if stakeholders wanted big things changed,
they often had to accept what they had for now.
Now that big things can be changed quickly,
there is a new form of nickel and diming,
where something that is ostensibly "simple"
can be picked to death by stakeholders with rapid feedback.
That sounds nice on the surface,
but it isn't when it's a tug of war between competing viewpoints.[^connect-from-excel]

The third is integrations, which add more time on top of everything.
The moment your work has to connect to a system that another team owns,
you are waiting on their access requests, their reviews, and their release schedule,
and no amount of AI assistance on your side shortens somebody else's queue.
This is where a lot of one-day estimates go wrong,
because the change itself is a few lines
but the actual calendar time all goes to waiting on other people.

Put together,
this is why I say the estimates may not be out of whack for the reasons you think.
Our old estimates were mostly estimates of coding time,
with the alignment, the integrations, and the comms riding along as a rough multiple of it.
That worked when the amount of code and the amount of coordination tended to grow together.
Now the coding time has shrunk and gotten erratic,
and what decides how long something takes
is how many people and systems it touches,
which has very little to do with how big it looked when someone estimated it.

## We were never great at this

None of this is entirely new.
Douglas Hofstadter wrote cheekily (and recursively) in 1979 that
"it always takes longer than you expect, even when you take into account
[Hofstadter's law](https://en.wikipedia.org/wiki/Hofstadter%27s_law),"
so to be clear, we were never good at estimation to begin with.
However, Hofstadter's law only ever described being wrong in one direction,
with things taking more time than you think,
and you could pad for it.
You can't pad for variance that goes both ways.

The notion of sequencing also has prior art.
Janna Bastow's [Now-Next-Later roadmap](https://www.prodpad.com/blog/invented-now-next-later-roadmap/)
drops the timeline altogether on the grounds that "due dates are a distraction."
Basecamp's [Shape Up](https://basecamp.com/shapeup/1.2-chapter-03) gets at the fixed-date case
with what it calls an appetite:
"Estimates start with a design and end with a number.
Appetites start with a number and end with a design."

The [2025 DORA report](https://dora.dev/research/2025/dora-report/) describes AI as
"an amplifier, magnifying an organization's existing strengths and weaknesses,"
and I think that applies to planning as much as to delivery.
If your releases were already waiting on alignment and integrations,
faster code only makes that wait a bigger share of the schedule.

I've stopped trying to estimate my way out of the paper bag
(or if I do, know that I am, in fact, *lying* to you,
not in a malicious way,
but simply because someone asked *you* for an estimate and you have to provide one).
I would so much rather know what we are doing *next*,
and ask the team how *they* are doing,
and keep each batch size small enough that the answer to "when" is usually "*soon*."

## Footnotes

[^export-to-excel]: If we're being honest with ourselves,
    what Fred in Accounting wants to see
    is probably the ability to export to Excel.

[^photography-analogy]: A friend of mine whose dad is a professional photographer
    said something to me once that has always stuck with me:
    that the more shots you take,
    the more you have to review later.

[^connect-from-excel]: Should that "Export to Excel" feature that Fred in Accounting wants
    really be more of a "Connect with Excel" feature so the data is queried live?
    Dale from data engineering would prefer connecting to data over random extracts floating around;
    however, Fred and others *really* like their extracts,
    since they can work with them offline on the plane ride to the annual Accounting conference.
    You get the idea...
