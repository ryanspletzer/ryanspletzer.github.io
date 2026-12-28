---
name: find-image
description: >
  Find a public domain image on Wikimedia Commons for a blog post, download it into `assets/images/`,
  and add it to the post as the header image with alt text and a credit line.
  Use when asked to find, suggest, or add a header image, painting, or illustration
  for a post in `_posts/` or `_drafts/`.
argument-hint: "[path-or-slug] [search terms]"
---

# Find an image for a post

Most of Ryan's posts open with a public domain image from Wikimedia Commons,
usually an old painting, print, or photograph that stands in for the post's argument.
The Tower of Babel heads a post about a noisy Slack channel,
and a lecture on an orrery heads a post about deterministic programs.
Your job is to propose a few such images, and, once Ryan picks one,
to download it and add it to the post.
Ryan picks the image; you do not.

`scripts/find-commons-image.ts` does the searching, the licence check, and the download.
Do not search Commons, judge a licence, or download a file by hand when the script can do it.

## Find the post

Take the post from the argument if there is one, as a path or as any part of the filename.
With no argument, use the newest file in `_drafts/` or `_posts/` by modification time, and say which one you picked.
Read the whole post.
If it already has a `header` in its frontmatter, say so and ask whether Ryan wants it replaced before going on.

## Choose what to search for

If the argument gives search terms, use them.
Otherwise work out what the post could be pictured as:

- Start from the post's own metaphor, title, or closing image.
  A post that already compares its subject to something has chosen its picture.
- Prefer a specific work or a concrete scene to an abstract idea.
  "Sisyphus Titian" and "lighthouse keeper engraving" find images; "technical debt" does not.
- Think of paintings, engravings, old maps, and early photographs,
  because those are what is reliably in the public domain.
  Skip screenshots, logos, film stills, and anything recent.
- Come up with three to five different ideas, not five searches for one idea.

## Search

Run one search per idea:

```bash
bun scripts/find-commons-image.ts search "<terms>" [--limit <n>]
```

The script lists only files that Commons records as public domain or CC0,
with each file's size, author, date, and page.
Its last line is `found <n>`; `found 0` means that idea needs different terms.
Commons search is rate limited.
The script waits and retries on its own, so run the searches one after another, not in parallel,
and if one ends with `Commons API error`, wait a minute before trying again.

Pass `--any-license` only if Ryan asks for images under other licences.
Those need attribution in the credit line, and some need the licence linked.

## Propose

Offer Ryan three to five candidates across the ideas, numbered.
For each one give the title and author, the date, the size, the link to its Commons page,
and one sentence on why it fits the post.

- Leave out a candidate narrower than 1000 pixels unless nothing better exists, and say so if you include it.
- Prefer landscape to portrait.
  The header image is also the link preview on social media, which crops to a wide frame.
- Do not describe what an image looks like beyond what its title and metadata say.
  You have not seen it yet.

Then stop and wait for Ryan to choose.
If he likes none, ask what was off and search again.

## Fetch

Run a dry run on the chosen file, by its `File:` title or its Commons page URL:

```bash
bun scripts/find-commons-image.ts fetch "<File:Name.jpg or URL>"
```

Read the outcome on the last line:

| Outcome | What to do |
| --- | --- |
| `planned` | Check the licence line, then run it again with `--apply`. |
| `saved` | The image is in `assets/images/`; go on to add it to the post. |
| `exists` | A file of that name is already there. Check whether it is the same image, and reuse it if it is. |
| `refused: not public domain` | Tell Ryan what the licence is. Use `--any-license` only if he says to. |
| `not found` | The title is wrong; copy it again from the search output. |

The script scales the image to 1280 pixels wide, which is what the other header images use.
Pass `--width` only if Ryan asks for a different size.

Commons records a file as public domain when it is so in the United States and in the work's source country.
If the licence line is anything other than a plain `Public domain` or `CC0`,
or the work is from the last hundred years,
read the file's Commons page and tell Ryan what it says before using `--apply`.

## Add it to the post

The script prints the frontmatter line and the Markdown for the top of the post body.
Use them as printed, with two things filled in:

- **Alt text:** open the downloaded file with the Read tool and look at it.
  Write alt text that names the work and its author and then says what is in the picture,
  in one or two sentences, for someone who cannot see it.
  Describe what is there, not what it means for the post.
- **Credit line:** the form is `*Title, Author, public domain, via [Wikimedia Commons](url).*`
  Commons metadata is uneven, so correct the title and author by hand where the script's values
  are a filename, a museum accession number, or a paragraph.
  Fill in any `<placeholder>` the script left.

The result looks like this:

```markdown
---
header: /assets/images/Wright_of_Derby_The_Orrery.jpg
---

![Joseph Wright of Derby's 18th-century painting A Philosopher Lecturing on the Orrery:
a grey-haired lecturer in a red robe stands over a clockwork model of the solar system in a darkened room,
while two children and several adults gather around it,
their faces lit by the lamp that stands in for the sun.](
    /assets/images/Wright_of_Derby_The_Orrery.jpg)
*A Philosopher Lecturing on the Orrery, Joseph Wright of Derby, public domain, via [Wikimedia Commons](
    https://commons.wikimedia.org/wiki/File:Wright_of_Derby,_The_Orrery.jpg).*
```

Add `header` to the existing frontmatter, and put the image and credit line first in the body,
above the post's opening paragraph.
Change nothing else in the post.

## Check

```bash
bun run check:frontmatter
bunx markdownlint-cli2 <post-file>
```

The first confirms the `header` path exists on disk.
Fix what either reports.

## Hand over

Tell Ryan which image was added, its licence as Commons records it, and the alt text you wrote,
so he can correct the description against the picture.
Do not commit unless he asks.
When he does, the image and the post edit go in one `post` or `post(draft)` commit, per `/git-conventions`.
A new file in `assets/images/` makes CI run the visual tests, and they pass without new baselines.
