---
name: share-post
description: >
  Write the blurbs Ryan posts when he shares a blog post: one each for LinkedIn, Bluesky, and Mastodon,
  each checked against its length limit, plus alt text for the header image.
  Use when asked for a blurb, social post, share text, or announcement for a post in `_posts/`.
argument-hint: "[path-or-slug] [linkedin|bluesky|mastodon]"
---

# Share a post

Ryan shares each new post on LinkedIn, Bluesky, and Mastodon, and he pastes the text in by hand.
Your output is three blurbs he can copy as they are, in his voice: one for each platform.
Each one is a tease: a few sentences that make a reader want the post, not a summary of it.
The LinkedIn and Mastodon blurbs are the same text with different endings, and the Bluesky one is shorter.
You do not post anything.

## Find the post

Take the post from the argument if there is one, as a path or as any part of the filename.
With no argument, use the newest file in `_posts/` by its filename date, and say which one you picked.
If the argument names a platform, write only that platform's blurb.

Read the whole post, and read `STYLE.md`.
The blurb has to carry the post's argument, and the `description` in the frontmatter is only a starting point for that.

Build the link from the filename `YYYY-MM-DD-slug.md`:

```text
https://www.spletzer.com/YYYY/MM/slug/
```

Check that the link answers before handing over the blurbs:

```bash
curl -s -o /dev/null -w '%{http_code}\n' <url>
```

Anything but `200` means the post is not live yet,
which happens when the pull request is unmerged or the deploy is still running.
Write the blurbs anyway and tell Ryan the link is not up, so he does not share a 404.

## What a blurb says

A blurb is a tease.
It gives a reader the post's hook and enough of the claim to want the rest, and it leaves the reasoning to the post.

- Open with the post's hook, in Ryan's own words where the post has a good line.
  A sentence lifted or lightly trimmed from the post is better than a paraphrase of it.
- Put each sentence in its own paragraph, with a blank line between them.
  Attention spans are short on social media, and a block of text loses a reader in a feed.
  Keep each sentence short enough to read as a single line of thought.
- Tease with something real from the post: its claim, a concrete detail, or the story it tells.
  Do not tease with "you won't believe" or "here's why," and do not summarise the whole argument.
- After the tease, say in one short sentence that the post is where the rest is,
  such as "I dive into this in my latest post."
  Vary the wording from post to post so the blurbs do not all end the same way.
- Write in the first person, in complete sentences, under every rule in `STYLE.md`.
  The patterns that read as machine-written matter most here, because social feeds are full of them.
- Leave out emoji, "excited to share," "thrilled," rhetorical questions as openers,
  and a closing question asking for engagement ("What do you think?").
- Do not claim more than the post does, and do not add facts, numbers, or names that are not in it.
- Leave the title out, because the link card shows it.
- Write plain text with no Markdown, hashtags, or `@` mentions.
- When cutting to fit, drop a whole clause or sentence.
  Do not abbreviate, drop articles, or swap "and" for "&," because that stops sounding like Ryan.

## The three blurbs

### LinkedIn

- Write two or three sentences of tease, then the sentence that points to the post,
  then the line "Link in the comments!" as the last one.
  Each of these is its own paragraph.

  ```text
  <hook, in Ryan's words>

  <second sentence of the tease>

  I dive into this in my latest post.

  Link in the comments!
  ```

  Ryan puts the link in the first comment himself, so the blurb carries no link.
- The feed cuts a post off behind "see more" after roughly the first 200 characters,
  so the first sentence has to hook on its own.
  The script reports the opening's length against that fold; treat it as a guide, not a limit.
- LinkedIn's own limit is 3,000 characters, but the same sentences have to fit Mastodon,
  so Mastodon's limit is the one that binds.

### Mastodon

- Use exactly the LinkedIn sentences.
  The only difference is the ending: the link on its own line in place of "Link in the comments!"
- The limit is 500 characters unless Ryan says his instance allows more, and every link counts as 23.
  If the text is over, shorten the LinkedIn sentences too, so the two stay identical.

### Bluesky

- The limit is 300 graphemes, including the link.
- Write the single sharpest sentence of the tease, then the sentence that points to the post,
  each as its own paragraph, and then the link on its own line.
- The Bluesky app shortens how a long link is displayed, so the real count comes out a little lower than the script's.
  Fit to the script's number anyway.

## Image alt text

Ryan attaches the post's header image when he shares it, and the platforms ask for alt text.
When the post has a header image, write the alt text for him to paste:

- Start with the alt text of the image at the top of the post, word for word.
- Follow it with the image's caption from the post as plain text, with the Markdown emphasis and link syntax removed.
- If the caption links to the image's source or licence, end with that URL written out.
- Put all of it on one line, with single spaces where the post's source has line breaks.
  Alt text fields keep line breaks, so wrapped text pastes in broken.

For example:

```text
Joseph Wright of Derby's 18th-century painting A Philosopher Lecturing on the Orrery: a grey-haired lecturer in a red robe stands over a clockwork model of the solar system in a darkened room, while two children and several adults gather around it, their faces lit by the lamp that stands in for the sun. A Philosopher Lecturing on the Orrery, Joseph Wright of Derby, public domain, via Wikimedia Commons. https://commons.wikimedia.org/wiki/File:Wright_of_Derby,_The_Orrery.jpg
```

The same alt text serves all three platforms.
Leave it out, and say so, when the post has no header image.

## Check the lengths

Do not count by eye.
Write the blurbs to a scratch file outside the repo, each under its own heading
(`## LinkedIn`, `## Bluesky`, `## Mastodon`),
with nothing in a section but the text to paste, and run:

```bash
bun scripts/check-blurbs.ts <scratch-file>
```

Pass `--mastodon-limit <n>` if Ryan has given a different limit.
The script exits non-zero when a blurb is over.
Rewrite and rerun until it passes; never hand over a blurb that is over its limit.

## Hand over

Give each blurb once, in its own fenced `text` block, so it copies cleanly, under its platform's name,
followed by one line with its count against the limit as the script reported it.
After the blurbs, give the image alt text in its own fenced `text` block, on one line.
Say so if the link did not return `200`.
Do not add commentary on the blurbs or offer alternatives unless Ryan asks for them.

If Ryan rewrites a blurb in a way that would apply to future posts, such as a phrase he never uses on LinkedIn,
offer to add the rule to this file or to `STYLE.md`, and add it only if he agrees.

Leave nothing in the repo: the blurbs are not committed.
