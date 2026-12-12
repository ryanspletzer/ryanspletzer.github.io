---
name: share-post
description: >
  Write the blurbs Ryan posts when he shares a blog post: one short blurb for both LinkedIn and Bluesky,
  and one for Mastodon, each checked against its length limit.
  Use when asked for a blurb, social post, share text, or announcement for a post in `_posts/`.
argument-hint: "[path-or-slug] [short|mastodon]"
---

# Share a post

Ryan shares each new post on LinkedIn, Bluesky, and Mastodon, and he pastes the text in by hand.
He posts the same text to LinkedIn and Bluesky, so your output is two blurbs he can copy as they are, in his voice:
a short one for LinkedIn and Bluesky, and one for Mastodon.
Do not write a separate, longer LinkedIn version.
You do not post anything.

## Find the post

Take the post from the argument if there is one, as a path or as any part of the filename.
With no argument, use the newest file in `_posts/` by its filename date, and say which one you picked.
If the argument is `short` or `mastodon`, or names a platform, write only the blurb that covers it.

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

A blurb gives a reader the post's claim and a reason to click, in that order.

- Open with the post's hook, in Ryan's own words where the post has a good line.
  A sentence lifted or lightly trimmed from the post is better than a paraphrase of it.
- State the argument plainly.
  The reader should know what the post claims before they click, so do not tease with "you won't believe" or "here's why."
- Write in the first person, in complete sentences, under every rule in `STYLE.md`.
  The patterns that read as machine-written matter most here, because social feeds are full of them.
- Leave out emoji, "excited to share," "thrilled," rhetorical questions as openers,
  and a closing question asking for engagement ("What do you think?").
- Do not claim more than the post does, and do not add facts, numbers, or names that are not in it.
- Put the link on its own line.

## The two blurbs

### LinkedIn and Bluesky

- One blurb serves both, so it is sized to the tighter limit: Bluesky's 300 graphemes, including the link.
- Write one or two sentences and then the link.
  Pick the single sharpest claim; there is no room for the post's recommendation as well as its problem.
- Leave the title out when space is short, because the link card shows it on both platforms.
- Write plain text with no Markdown, hashtags, or `@` mentions, since each platform handles those differently.
- When cutting to fit, drop a whole clause or sentence.
  Do not abbreviate, drop articles, or swap "and" for "&," because that stops sounding like Ryan.
- The Bluesky app shortens how a long link is displayed, so the real count comes out a little lower than the script's.
  Fit to the script's number anyway.

### Mastodon

- The limit is 500 characters unless Ryan says his instance allows more, and every link counts as 23.
- Write two short paragraphs, then the title, then the link.
- Hashtags are how posts get found on Mastodon, so end with two or three in `#PascalCase`,
  which screen readers pronounce correctly.
  Choose them from the post's own `tags` and its subject.

## Check the lengths

Do not count by eye.
Write the blurbs to a scratch file outside the repo, the shared one under a `## Bluesky` heading
and the other under `## Mastodon`,
with nothing in a section but the text to paste, and run:

```bash
bun scripts/check-blurbs.ts <scratch-file>
```

Pass `--mastodon-limit <n>` if Ryan has given a different limit.
The script exits non-zero when a blurb is over.
Rewrite and rerun until it passes; never hand over a blurb that is over its limit.

## Hand over

Give each blurb once, in its own fenced `text` block, so it copies cleanly:
the shared one under "LinkedIn and Bluesky" and the other under "Mastodon,"
followed by one line with its count against the limit as the script reported it.
Say so if the link did not return `200`.
Do not add commentary on the blurbs or offer alternatives unless Ryan asks for them.

If Ryan rewrites a blurb in a way that would apply to future posts, such as a phrase he never uses on LinkedIn,
offer to add the rule to this file or to `STYLE.md`, and add it only if he agrees.

Leave nothing in the repo: the blurbs are not committed.
