---
name: git-conventions
description: >
  This repo's additions to Ryan's global branch, commit, and pull request rules:
  which type and scope each kind of change takes, which checks to run before opening a pull request,
  how baseline and CSP changes are handled, and what merging to `main` does.
  Use before creating a branch, committing, or opening or updating a pull request in this repo.
---

# Git conventions for this repo

The global rules in the `house-rules` skill (`house-baseline` plugin) still apply in full:
`<type>/<kebab-slug>` branches, Conventional Commits, signed commits, merge commits only,
and a pull request body that says what changed, why, and how it was verified.
This file adds what is specific to the blog and makes one exception:
it adds two types to the global list, `post` and `page`, for the site's content.
Pass them to a scripted format check with `--type`, as in "Opening the pull request" below.

The fact that shapes everything else is that **merging to `main` publishes**.
The `jekyll.yml` workflow builds and deploys the site on every push to `main`,
so a merged pull request is live at <www.spletzer.com> a few minutes later.

## Types and scopes

Pick the type by what a reader of the site would notice.
The content is what the site is for, so it gets its own types:
`post` for posts and drafts, and `page` for the standalone pages.
`docs` keeps its usual meaning, documentation about the repo, which a site reader never sees.

| Change | Type and scope | Branch |
| --- | --- | --- |
| New or revised draft in `_drafts/` | `post(draft)` | `post/<post-slug>` |
| Publishing a post, or editing a published one | `post` | `post/<post-slug>` |
| About, Linkfarm, 404, or other page copy | `page(<page>)`, such as `page(about)` | `page/<slug>` |
| `AGENTS.md`, `STYLE.md`, `README.md`, skills | `docs` | `docs/<slug>` |
| Layouts, includes, or SCSS that add something visible | `feat`, with `(css)` or `(a11y)` where it fits | `feat/<slug>` |
| A rendering, CSS, or accessibility defect | `fix(css)`, `fix(a11y)`, or `fix` | `fix/<slug>` |
| Playwright specs and config | `test(e2e)` | `test/<slug>` |
| Regenerated screenshots | `chore(e2e)` | rides on the branch that caused it |
| Workflows and CI scripts | `ci` | `ci/<slug>` |
| Dependency bumps | `chore(deps)` or `chore(deps-dev)` | Dependabot's own |

A post's branch slug is the post's filename slug without the date, such as `post/capacity-planning-is-weird-now`,
and the same branch carries the post from first draft to publication.
A page's branch slug says what is changing, such as `page/add-ai-engineering-to-linkfarm`.
Older history uses `docs(posts)`, `docs(drafts)`, `feat(posts)`, and `draft/` for posts,
and `feat/` and `docs(pages)` for pages; do not copy those.

A correction to a published post is still `post`, not `fix(posts)`,
and a correction to a page is still `page`;
keep `fix` for defects in how the site builds or renders.
A change to a page's layout or styling, as opposed to its copy, is `feat` or `fix` as before.

## Commits

- Commit one logical change at a time.
  A drafting session produces several commits, such as "add draft," "add headings," and "revise,"
  and that history is wanted, so do not collapse it.
- Commit only what Ryan asked for.
  Follow-up edits you thought of stay uncommitted in the working tree for him to review.
- Keep prose and site changes in separate commits, even on one branch,
  so a post edit never hides inside a CSS diff.
- Publishing is its own commit: `git mv` the file from `_drafts/` to `_posts/YYYY-MM-DD-<slug>.md`
  and set `date` in the frontmatter to match, with the subject `post: publish <title in lower case>`.
- Regenerated macOS baselines go in their own commit, `chore(e2e): update visual regression baselines`,
  and never in the commit that changed the CSS.
- Never commit `tag/`, `_site/`, `playwright-report/`, or `test-results/`; they are generated and ignored.
- An edit to a published post that changes its substance also sets `last_modified_at` in the frontmatter.
  A typo fix does not.

## Before opening a pull request

Run what the change can break, and record the results in the body.
CI runs all of it anyway, but a pull request should not be opened to find out.

| If the change touches | Run |
| --- | --- |
| Any Markdown | `bunx markdownlint-cli2` |
| `_posts/` or `_drafts/` | `bun run check:frontmatter` |
| `e2e/`, `scripts/`, or `playwright.config.ts` | `bun run typecheck` |
| `.github/workflows/` | `actionlint .github/workflows/*.yml` |
| Layouts, includes, or config | a production build, then `bun run check:csp`, `bun run check:jsonld`, and htmlproofer |
| Anything in the visual filter (below) | `bun run test:visual` |

The production build is `JEKYLL_ENV=production bundle exec jekyll build`.
`check:csp` passes only against that build, and the visual suite leaves a development build in `_site/`,
so rebuild after running the visual tests and before running `check:csp`.

The visual filter is the `changes` job in `jekyll.yml`:
layouts, includes, SCSS, `assets/css/`, `assets/images/`, both config files, the root listing pages,
the fixture page, the two posts the suite screenshots, `e2e/`, and the lockfiles.
A new post or an About or Linkfarm edit is outside it and needs no baseline update.

A new image in `assets/images/` that only a new post uses is the exception:
it matches the filter, but the test build never renders the post, so skip the local visual run for it.
Every post has its own image, so this is the usual case when publishing.
CI still runs the suite on the pull request.

## Opening the pull request

Open it with the `open-pr` skill (`pr-flow` plugin), and always pass `--type post --type page`
so its format check accepts this repo's two added types.
Do not pass `--no-house-rules`; the rest of the format still applies here.

Commits here are made one logical change at a time as the work goes,
so the branch usually holds everything by the time a pull request is wanted.
In that case pass `--no-commit`, with the title from "Pull request body" below in `--title`:
the script pushes the branch and opens the pull request without making a commit.
Name files for it to commit only when Ryan asks for a commit and a pull request in one step.

## Visual baselines

When a change is meant to alter a screenshot:

1. Run `bun run test:visual:update` locally and commit the macOS baselines.
2. Push the branch and open the pull request.
   The `visual-tests` job fails at this point, which is expected; say so under "Outstanding" in the body.
3. Ask Ryan to run the **Update Visual Baselines** workflow on the branch, or run it if he has asked you to:
   `gh workflow run update-visual-baselines.yml --ref <branch>`.
   It commits the Linux baselines through the API so they are signed, and it refuses to run on `main`.
4. Pull the branch before committing anything else to it, because the workflow has added a commit.

If screenshots differ and the change was not meant to be visual, do not regenerate them.
Find what the screenshot depends on; the limit is zero pixels on purpose, and loosening it is not a fix.
A Chromium upgrade is the one case where regenerating without a layout change is right, and the body should say so.

## Changes outside the repo

The site's `Content-Security-Policy` header lives in a Cloudflare Transform Rule, not in this repo.
When an inline script changes, `check:csp` fails and prints the new header value.
Update the manifest in `scripts/check-csp.ts` in the same pull request,
and add a "Deploy steps" section to the body with the new header value and the instruction
to update Cloudflare when the pull request merges.
The script is blocked on the live site between the merge and the header update, so the two should happen together.

Any other change that needs a hand outside the repo, such as a DNS record, a repository setting, or a ruleset,
goes under the same "Deploy steps" heading.

## Pull request body

Use these headings, and leave out the optional ones when they would be empty:

```markdown
## What changed

## Why

## How it was verified

## Outstanding

## Deploy steps
```

- "How it was verified" names the commands that were run and their results, with counts where there are any
  (`62 passed, 4 skipped`), and says which checks were not run and why.
- "Outstanding" lists what must happen before merge, such as the Linux baselines.
  A pull request with anything under it is opened as a draft (`--draft`).
- A pull request for a post gives the post's title and one sentence on what it argues,
  and says whether merging publishes it or it stays in `_drafts/`.
  Its title is `post: publish <title in lower case>` when merging publishes the post,
  and `post(draft): <title in lower case>` when the post stays in `_drafts/`.
- A pull request that changes how the site looks includes before and after measurements or screenshots
  at the viewport that changed.
- The title is the Conventional Commit subject for the pull request as a whole.
  When a branch has gathered more than one kind of change, title it for the one a site reader would notice most,
  and list the rest in the body.

## Merging and after

- Do not merge unless Ryan asks; when he does, use the `merge-pr` skill (`pr-flow` plugin).
- Since merging publishes, a post's pull request is merged on the day in the post's `date`.
  Jekyll skips posts dated in the future, so a post merged early stays hidden until a later build,
  and one merged late shows an old date.
  If the date and the merge day have drifted apart, raise it before merging.
- After a merge that publishes a post, watch the deploy finish (`gh run watch`),
  confirm the post's URL returns `200`, and then offer the `/share-post` skill for the social blurbs.
- After any merge to `main`, switch back to `main` and pull, and delete the merged local branch.
