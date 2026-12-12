# Style guide

How Ryan's blog posts are written, for anyone (human or AI) drafting or editing them.
Every rule here came from a specific correction Ryan made to an edit,
so each one carries the example that prompted it.

## Voice

The voice is plain, specific, and discursive, and it is warm and conversational rather than journalistic.
Ryan thinks out loud in complete sentences and follows a thought through its qualifications.

Word choices that look formal or unusual are usually deliberate.
"Analogous" stays "analogous," not "like."
"Undesirable UI paradigm" stays as written, not "a problem."
If a phrase came from Ryan, leave it alone unless it stops a reader from understanding the sentence,
and when flagging one, say that it is a matter of taste.

These published posts show the voice in its three usual modes:

- Essay: `_posts/2026-06-27-its-the-devops-handbook-all-over-again.md`
  and `_posts/2026-11-24-rediscovering-small-batch-flow.md`
- Story: `_posts/2026-04-04-the-time-i-accidentally-dropped-a-database.md`
- How-to guide: `_posts/2026-04-11-a-no-nonsense-guide-to-gpg-commit-signing-with-a-yubikey.md`

## Sentences

Write complete, grammatical sentences.
Sentence fragments are out, including the deliberate staccato kind.

- "No warning. No confirmation prompt. Just... gone." became
  "There was no warning, and no confirmation prompt; it was just... gone."
- "Summarizing a Jira ticket. Drafting a quick email. Wiring up some glue code."
  became one sentence with a colon-led list.

When joining fragments, join two independent clauses with a semicolon, not a comma.

## Patterns that read as machine-written

Ryan catches these quickly and rejects them.

- Stock vocabulary: "hard-won," and "quietly" as a stealth adverb ("has quietly become").
  Use "implicitly" where it is the precise word, or recast the sentence.
- Glib filler, such as "isn't even adding up to much."
- Tidy aphoristic closers and negative parallelisms,
  such as "wasn't only a tax. It was an implicit feedback loop."
- Vague pointers, such as "the thing that used to catch you" or "these lessons."
  Name the thing with a concrete noun.
- Signposting, such as "I'll come back to why."
  Connect the ideas logically instead of announcing the structure.

When unsure whether a word belongs on this list, choose the plainer alternative.

## People

Introduce a person by full name once, then use the first name.
Write "Gergely Orosz" and afterwards "Gergely's line," never "Orosz's line."

## Em dashes

In running prose an em dash takes no surrounding spaces: `time—until`.
Where an em dash separates a link from its description, as on the linkfarm page, it keeps its spaces:
`* [Title](url) — description`.
Titles of external works are quoted verbatim, whatever their punctuation.

## Adjacent topics

When a post touches a neighbouring topic, give the reader the minimum useful commands or facts inline.
Do not end with "but that's a separate post."
Point to another post only when that post exists, is linked, and adds something substantial.

## Conclusions

Repetition in a conclusion is cadence.
A thesis restated several times and a running metaphor landed twice are both intentional.
An editor may point out a multi-beat ending once,
should not press to cut it,
and must never remove the final callback to a running metaphor.
Tightening throat-clearing and dead phrasing in a conclusion is still welcome.

## Site and page descriptions

Site-level and page-level metadata describes the blog broadly:
"Ryan Spletzer's blog on software engineering and technology."
It does not list topics.
Each post's own `description` stays specific to that post.

## Mechanics

- One sentence per line in the Markdown source, with extra breaks after long clauses where that helps the diff.
  The breaks must not change the rendered output.
- Prose wraps at 120 characters and must pass `bunx markdownlint-cli2`.
- Frontmatter follows the contract in `AGENTS.md` and must pass `bun run check:frontmatter`.
- Tags are lowercase kebab-case.
