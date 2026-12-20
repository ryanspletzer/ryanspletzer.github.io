---
layout: post
title: Determinism is Cool and Fun and Very Hip
date: 2026-12-19 00:00:00
description: >
  Always-on agents are fun, but for a lot of scheduled work you're better off having an agent
  write a plain program that does the job the same way every time.
tags:
  - ai
  - software-engineering
header: /assets/images/Wright_of_Derby_The_Orrery.jpg
---

![Joseph Wright of Derby's 18th-century painting A Philosopher Lecturing on the Orrery:
a grey-haired lecturer in a red robe stands over a clockwork model of the solar system in a darkened room,
while two children and several adults gather around it,
their faces lit by the lamp that stands in for the sun.](
    /assets/images/Wright_of_Derby_The_Orrery.jpg)
*A Philosopher Lecturing on the Orrery, Joseph Wright of Derby, public domain, via [Wikimedia Commons](
    https://commons.wikimedia.org/wiki/File:Wright_of_Derby,_The_Orrery.jpg).*

Non-deterministic, always-on agents are fun,
but what's even more fun is using agents to make deterministic programs
that do stuff for you in the background around a schedule.

What most folks are inclined to do is ask their agent to do something on a schedule,
but it's more practical in many cases to ask your agent to build an actual program
that will run on a schedule to do what you want in a deterministic fashion.

I've been playing around with Claude Duet, and it's… okay thus far, I would say.
It's still learning me and we're still figuring each other out,
with me nudging it in incremental ways to get it to provide me more value
in the form of saved time or looking for ways to save money, etc.
I want it to triage my inbox however it seems like it's a little scared,
and I'd be better off with just asking it to generate some filters to put into my email provider
to delete junk and label certain things.
Maybe it's just too skittish right now.
We'll get there eventually.[^agent-passwords]
However, what I think is more interesting is using Claude Code to create a program to handle what I need,
thus avoiding the skittishness and me getting exactly what I want.
These agents are hesitant to do exactly what you want,[^local-ai]
and with Claude Duet and the like,
you have to step through multi-step processes to get them to do what you want,
and even then they have a lot of safeguards so that they don't wreck a bunch of things.

Prior to using things like Duet, however, I've gotten so much work done by using Claude Code interactively,
let alone with scheduled tasks now,
and especially in your personal life where there's no enterprise restrictions,
you can really do a lot for yourself with programs.
I do understand how, in some situations, you would want a scheduled task that has some "judgment" attached to it,
so that an LLM can take care of something that doesn't follow a strict rule-based system,
and can handle a little bit of ambiguity in the scheduled task.
However, I feel that there are so many types of tasks that don't require this,
and you can run them a lot more reliably in another way.

Once upon a time,
I used to run an OpenVPN server at home,
initially on a Buffalo router that was awesome, and eventually died,
and then later on a Raspberry Pi.[^wireguard-tailscale]
When I was running OpenVPN,
I had the problem of trying to always know what my home IP address was, even if the ISP changed it,
and I didn't want to pay for a dynamic DNS service
and have to set up a little routine on some machine to run the client.
So instead what I did was I set up a "Poor Man's Dynamic DNS" in what I thought was a clever kind of way.
What I did was I created a script that ran on my home tower
and once an hour it would get my Internet-facing IP address
by querying something like [What's My IP](https://www.whatsmyip.org/),[^doh-dot]
and it would turn around and simply write that IP address into a text file in my OneDrive folder
that would get sent to the cloud.
That way, whenever I wanted to know my home IP address,
I always knew what it was and it was accurate up to the hour.
And then when I wanted to connect to my home OpenVPN
I would simply go and check that IP address if the one I was using didn't work,
and that would tell me that it had changed.
So I effectively had a poor man's dynamic DNS.

Obviously, this type of thing is not for everyone.
And you have to know a little bit of what you're doing technically,
but a lot of these things are not that insane to do.
And honestly, they might even be "safer" to implement
compared to letting an agent do it who can sometimes be a little erratic.

Determinism is cool and more people need to think about it.
In this era of people being crazed about agents doing everything,
there's something to be said about humble code running and taking care of a job the same way every time.
I think there's a lot of folks out there who have this severe FOMO
that if they're not building something that has AI in it,
whether it's a chatbot or an always-on agent or an agentic workflow or whatever it might be,
that they're not "cool."
But you know what's cool?
Programming.
It always has been, and it always will be.
And now it's more accessible to more people.
And you don't need to be a whiz-bang software engineer building full-scale apps
to get a lot of value out of programming.
You can get a ton of value out of things as simple as scripts that you run when you want them to,
and then further you can take that up a level by arranging those things to run on schedules for you.
What I like about this paradigm is it's accessible to pretty much anybody who has a computer lying around.
Event-driven things, where you need to receive something over the Internet,
may be a little bit more challenging,
as it may necessitate setting up some type of machine that's Internet-facing,
perhaps with a simpler and more accessible cloud provider.
However, there are more and more services that are springing up that can do that kind of thing,
even short of getting a full-blown AWS or Azure or GCP account,
and far be it from me to suggest that someone should poke some port forwarding
in their home router to do this these days,
given the security landscape.
But the humble on-demand script and scheduled task are readily available to you inside your home network,
behind the relative safety of your Internet-facing WAN IP and NAT firewall provided by your router.[^patch-your-router]

Maybe I'm sounding like an old man,
and maybe I'm actually getting old, which actually is a relatively provable phenomenon,
and suggesting to people that they go write a scheduled task
comes across like me telling a youth to put a sticky note on the fridge to buy more eggs
instead of just adding it to the grocery list in their Notes or Reminders app.
However, I think there's a lot of people who have things they want to get done
that can be done more quickly and reliably deterministically.
I don't begrudge folks who are AI-pilled.
I am arguably one of them, to some degree.
However, I think I may have been pilled in a way where I want to use AI to get things done in the best way possible
and in the most efficient way, without burning a lot of tokens,
and to save me *time* (and secondarily, *money*—I say secondarily because I can always make more money,
but I can't buy more time).
The unsung (or sung but not sung enough?) hero of the past three years has been using AI for programming,
and while chatbots are indeed cool,
I think what's even cooler is the prospect that people, regular people,
would be able to create their own determinism, and make that easy,
and if that is easy,
I don't think they need all this other fuzzy agentic scheduling to do certain types of work.
The real issue is getting regular people to understand when something is simply a deterministic problem
versus one that is a non-deterministic problem that may require a bit of judgment from an LLM,
and ironically an LLM would be able to figure out from a user's question
whether or not what they're asking for is something that can be done deterministically
and steer them in that direction.

Maybe this is a new Claude rule for us all:
"Prefer determinism where possible."

## Footnotes

[^agent-passwords]: I'm still not sure I want to give this thing my actual passwords
    for actual websites to log into things
    if they're not using OAuth and modern constructs, with standalone revocable tokens that are lesser privileged.

[^local-ai]: I know, I know, local AI and Hermes, I get it.
    That is probably a someday thing for me.

[^wireguard-tailscale]: I don't run this anymore
    because there is the far superior WireGuard standard for VPN these days, first of all,
    but second of all, Tailscale is right there and pretty easy to use
    and in many ways more practical for creating an overlay network for your stuff.

[^doh-dot]: These days there's probably an elegant way to just query
    [DoH](https://en.wikipedia.org/wiki/DNS_over_HTTPS) or [DoT](https://en.wikipedia.org/wiki/DNS_over_TLS)
    to get this—I say DoT/DoH explicitly
    because the last thing you want is an open plaintext DNS call getting spoofed
    and suddenly you're connecting to Bad Guy IP Address.

[^patch-your-router]: Just make sure you patch your router, folks.
    And of course, patch other things too.
    It is no longer "cool" as an individual or household
    to be riding on an old unpatched version of Windows or your phone's OS
    or whatever your device may be—unless it's totally disconnected from the Internet—lest
    you want a cyber punch in the face.
