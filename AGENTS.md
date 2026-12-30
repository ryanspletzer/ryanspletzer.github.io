# AGENTS.md

Guidance for AI coding agents (Claude Code, Codex, Cursor, Copilot, Antigravity) when working with this repository.

## Overview

Jekyll-based personal blog at **<www.spletzer.com>**. Hosted on GitHub Pages
with Cloudflare in front. Custom domain via `CNAME` file. Licensed under
CC BY 4.0.

## Compact instructions

When compacting, focus on test output and code changes.

## Build and Development Commands

### Local Development

```bash
# Install Ruby dependencies
bundle install

# Serve locally at http://localhost:4000
bundle exec jekyll serve

# Build only (outputs to _site/)
bundle exec jekyll build
```

### Tag Generation

Tags are auto-generated from post frontmatter by `.tag_generator.ps1` during
CI. To generate locally (requires PowerShell and the `powershell-yaml` module):

```bash
pwsh ./.tag_generator.ps1
```

### Linting and Verification

All of these run in CI (the `lint`, `secrets`, and `html-proofer` jobs) on every PR and
push; run them locally before pushing:

```bash
# Lint all Markdown (scope in .markdownlint-cli2.yaml, rules in .markdownlint.yaml)
bunx markdownlint-cli2

# Typecheck the Playwright specs and scripts
bun run typecheck

# Unit tests for the scripts that have them (scripts/*.test.ts)
bun run test:scripts

# Frontmatter contract: required fields, date matches filename,
# lowercase kebab-case tags, header images exist
bun run check:frontmatter

# CSP contract: inline-script hashes in the built site must match the
# manifest in scripts/check-csp.ts, which mirrors the
# Content-Security-Policy header in the Cloudflare "security response
# headers" Transform Rule. When this fails, update both the manifest
# and the Cloudflare header (the failure output prints the new value).
bun run check:csp

# JSON-LD contract: every ld+json block in the built site must parse as
# JSON and declare @context/@type (Liquid renders them, so a stray
# newline or HTML-escaped value breaks the page's structured data
# silently)
bun run check:jsonld

# Lint and format-check the Python in scripts/ (config in ruff.toml;
# every function signature carries type hints)
uvx --exclude-newer "3 days" ruff@0.17.6 check .
uvx --exclude-newer "3 days" ruff@0.17.6 format --check .

# Lint GitHub Actions workflows (brew install actionlint)
actionlint .github/workflows/*.yml

# Audit workflow security (config in .github/zizmor.yml)
uvx --exclude-newer "3 days" zizmor@1.33.1 .github/

# Check spelling (config in .typos.toml)
uvx --exclude-newer "3 days" typos@1.53.0

# Scan the git history for secrets
uvx --exclude-newer "3 days" --from betterleaks-cli@2.0.3 betterleaks git . --redact --no-banner --ignore-file .betterleaksignore

# Verify internal links, images, and scripts on the built site
bundle exec htmlproofer _site --disable-external --no-enforce-https \
  --swap-urls 'https\://www.spletzer.com:'
```

Dependabot opens weekly grouped update PRs for gems, JS dev dependencies,
and GitHub Actions.

### Visual Regression Tests

Playwright-based screenshot comparison across three viewports (Desktop 1280x720,
Tablet 768x1024, Mobile 375x667) in both dark and light color schemes (6
projects, 66 tests total). The test suite starts a local Jekyll server
automatically.

The test server builds with the `_config.visual.yml` overlay, which freezes
the content the screenshots see:

- It pins `site.time`. Jekyll skips posts dated after `site.time`, so new
  posts never reach the sidebar or the listing pages in the test build, and
  the footer year is fixed. Publishing a post needs no baseline update.
- It includes `_visual/styleguide.md`, a fixture page with one of each
  content element. The suite screenshots it instead of About and Linkfarm,
  which get accessibility checks only, so editing their copy needs no
  baseline update either.

Baselines should change only when layouts, includes, or CSS change. Do not
move the pinned `time` forward without a reason; doing so re-baselines every
screenshot that shows the sidebar or a post listing. When adding a new
content style, add an example of it to the fixture page.

```bash
# Install dependencies (first time or after bun.lock changes)
bun install

# Install Playwright browser
bunx playwright install chromium

# Run visual tests (starts Jekyll server, takes screenshots, compares)
bun run test:visual

# Update baseline screenshots after intentional visual changes
bun run test:visual:update

# Open interactive test UI
bun run test:visual:ui

# View HTML report from last run
bun run test:visual:report
```

Baselines are stored per-platform in `e2e/__snapshots__/` (`darwin/` for macOS,
`linux/` for CI). To update CI baselines, use the **Update Visual Baselines**
workflow dispatch in GitHub Actions.

## Architecture

### Directory Structure

```text
_posts/              Blog posts (YYYY-MM-DD-title-slug.md)
_drafts/             Unpublished draft posts
_layouts/            HTML templates (post, page, listing, tag_page, tag_index)
_includes/           Reusable components (header, footer, sidebar, json-ld,
                     google-analytics)
_sass/               SCSS partials (variables, typography, layout, components,
                     code, syntax, utilities); conventions in _sass/README.md
assets/css/          Main style.scss that imports _sass files
assets/images/       Post images
tag/                 Auto-generated tag pages (git-ignored)
_site/               Build output (git-ignored)
_visual/             Fixture page for visual tests (test build only)
e2e/                 Playwright visual regression tests
  __snapshots__/     Platform-specific baseline screenshots
.github/workflows/   CI/CD (jekyll.yml, update-visual-baselines.yml,
                     dependency-submission.yml)
```

### Content Pages

| File | Path | Purpose |
| --- | --- | --- |
| `index.html` | `/` | Homepage, latest 10 posts |
| `about.md` | `/about/` | Bio and skills |
| `archive.md` | `/archive/` | All posts grouped by year |
| `tags.md` | `/tags/` | Tag index with post counts |
| `linkfarm.md` | `/linkfarm/` | Curated reading list |
| `404.md` | `/404.html` | Custom 404 page |
| `feed.xml` | `/feed.xml` | RSS 2.0 feed (latest 20) |
| `atom.xml` | `/atom.xml` | Atom feed (latest 20) |
| `sitemap.xml` | `/sitemap.xml` | XML sitemap |
| `llms.txt` | `/llms.txt` | [llms.txt](https://llmstxt.org) content map for AI crawlers: every post with its description, plus pages and feeds |

### Post Format

```markdown
---
layout: post
title: Your Post Title
date: YYYY-MM-DD HH:MM:SS
description: >
  Brief description of the post
tags:
 - tag1
 - tag2
---

Post content in markdown...
```

Optional frontmatter fields: `header` (image path), `headerwidth`,
`headerheight`, `comments` (override global true/false),
`last_modified_at` (`YYYY-MM-DD` or `YYYY-MM-DD HH:MM:SS`, on or after
`date`; feeds JSON-LD `dateModified`, `article:modified_time`, the
sitemap `lastmod`, and the Atom `updated` element — all fall back to
`date` when unset).

### Writing and Editing Posts

`STYLE.md` records the voice and prose rules for posts; read it before drafting or editing one.
To edit a post in Claude Code, use the `/edit-post` skill (`.claude/skills/edit-post/`),
which reports numbered findings and changes the file only for the ones Ryan picks.
To write the social blurbs for a published post (one each for LinkedIn, Bluesky, and Mastodon),
use the `/share-post` skill (`.claude/skills/share-post/`), which checks each one against its length limit
with `bun scripts/check-blurbs.ts`.
To find a public domain header image for a post on Wikimedia Commons,
use the `/find-image` skill (`.claude/skills/find-image/`), which proposes candidates for Ryan to pick from
and downloads the chosen one with `bun scripts/find-commons-image.ts`.

### Branches, Commits, and Pull Requests

The `/git-conventions` skill (`.claude/skills/git-conventions/`) holds this repo's additions
to the global branch, commit, and pull request rules: the type and scope for each kind of change,
the checks to run before opening a pull request, and how baseline and CSP changes are handled.
Read it before branching, committing, or opening a pull request here.

### Layouts

- **`post`** — Individual blog posts with date, tags, and TOC
- **`page`** — Standalone content pages (about, linkfarm, 404);
  wraps content in `<article>`
- **`listing`** — Index and listing pages (homepage, archive, tags);
  wraps content in `<section>` instead of `<article>`
- **`tag_page`** / **`tag_index`** — Auto-generated tag pages;
  extend `listing`

Use `page` for self-contained compositions
and `listing` for pages that aggregate or index other content.

### Tag System

- `.tag_generator.ps1` scans `_posts/` and `_drafts/` for YAML frontmatter
- Extracts all unique tags, generates a page per tag in `tag/`
- Each tag file uses the `tag_page` layout with `robots: noindex`
- Tag filenames replace spaces with underscores
- Runs in CI before Jekyll build; `tag/` is git-ignored

### Deployment Pipeline

`.github/workflows/jekyll.yml` runs on push to `main`, PRs to `main`, and
manual dispatch:

1. **lint** - Runs markdownlint-cli2, `tsc --noEmit`, the script tests, the frontmatter
   contract check, ruff on the Python scripts, actionlint, zizmor, and typos
   (always runs)
2. **html-proofer** - Builds the site and verifies internal links, images,
   and scripts resolve (always runs)
3. **changes** - Detects if visual-related files changed (layouts, includes,
   sass, CSS, config, the root listing pages, the two posts the suite
   screenshots, the visual fixture, e2e, Playwright config, package and gem
   lockfiles)
4. **visual-tests** - Runs Playwright screenshot comparison if visual files
   changed (PR gate and pre-deploy check)
5. **build** - Generates tags, builds Jekyll with `JEKYLL_ENV=production`,
   uploads artifact (push/dispatch only; requires lint, secrets, and
   html-proofer to pass, and visual-tests to pass or skip)
6. **deploy** - Deploys to GitHub Pages

A **secrets** job runs betterleaks over the whole git history (always runs).

`.github/workflows/dependency-submission.yml` runs on pushes to `main` that change `bun.lock`.
It submits the packages the lockfile resolves to GitHub's dependency graph
(`scripts/submit-dependencies.ts`), so Dependabot alerts cover transitive packages;
GitHub itself reads `package.json` but not `bun.lock`.
The script prints a dry run unless given `--apply`.
Values confirmed not to be secrets are listed by fingerprint in `.betterleaksignore`.

A separate **update-visual-baselines.yml** workflow (manual dispatch only)
regenerates Linux baseline screenshots and commits them to the dispatched branch
through the GitHub API, so the commits are signed.
Run it on a pull request branch; it refuses to commit to `main`.

## Configuration

### Jekyll (`_config.yml`)

- **URL:** `https://www.spletzer.com`
- **Permalink:** `/:year/:month/:title/`
- **Timezone:** `UTC`, so zone-less frontmatter dates render identically
  in CI and in local builds
- **Markdown:** kramdown with GFM input, hard_wrap false
- **Plugins:** jekyll-redirect-from
- **SASS:** compressed output
- **Excluded:** README.md, LICENSE

### Integrations

- **Google Analytics:** GA4 (`G-92E8FVFHFW`)
- **Social links:** Mastodon, LinkedIn, GitHub, Bluesky

### Playwright (`playwright.config.ts`)

- Six projects: Desktop, Tablet, Mobile (dark) + Desktop-Light, Tablet-Light,
  Mobile-Light (light)
- Fully parallel execution: 4 workers in CI (one per runner vCPU),
  Playwright's default (half the logical cores) locally
- Max diff pixels: 0 (repeated runs are pixel-identical on both platforms);
  per-pixel color threshold: 0.2. If a Chromium upgrade shifts rendering,
  regenerate the baselines instead of loosening the limit
- Platform-specific snapshot directories
- Web server: `bundle exec jekyll serve --no-watch --config
  _config.yml,_config.visual.yml` on port 4000
- Emulates `prefers-reduced-motion: reduce`, which removes the site's
  transitions from the test build

## Dependencies

### Ruby (Gemfile)

jekyll, jekyll-redirect-from, kramdown-parser-gfm, jekyll-watch,
webrick, colorator, concurrent-ruby, html-proofer

### JavaScript (package.json, managed with bun)

@axe-core/playwright, @playwright/test, @types/node, typescript, yaml (dev
dependencies only, for visual and accessibility testing). Dependencies are
managed with [bun](https://bun.sh) (`bun install`, lockfile `bun.lock`); CI runs
the suite via `bun run test:visual`. Bun is the package manager and task runner,
but Playwright executes on the runner's preinstalled Node (its supported runtime)
— do not use `bun --bun run`, which forces Playwright onto bun's runtime and
fails to build the spec (Playwright is not officially supported under bun).

`package.json` overrides `katex` to `^0.18.2`.
markdownlint-cli2 pulls it in through `micromark-extension-math`, which asks for `^0.16.0`,
and every 0.16 release has a prototype pollution advisory (fixed in 0.18.2).
Remove the override once `micromark-extension-math` accepts a fixed KaTeX.

## Important Notes

- Ignore cSpell spell-checker diagnostics from the IDE;
  do not add cSpell word lists, exceptions, or config to this repo
- The `main` branch is the deployment branch
- Tags are case-sensitive; use lowercase with hyphens for multi-word tags
- After CSS/layout changes, run `bun run test:visual:update` locally to update
  macOS baselines, then use the GitHub Actions workflow to update Linux baselines
- Dark theme by default (background #303030, text #e7e9ea, accent #35B4DE);
  light theme activates automatically via `prefers-color-scheme: light`
  (background #EAEAEA, text #383A42, accent #0969DA)
- Pill-shaped theme toggle (`role="switch"`, `aria-checked`) in the nav bar;
  uses `data-theme` attribute + `localStorage` persistence;
  `ThemeToggle` class with `handleEvent()` in `footer.html`;
  FOUC prevention via inline `<script>` in `<head>`;
  clears override when user picks the same theme as OS preference
- All colors and fonts use native CSS custom properties (no SCSS variables);
  defined in `_sass/variables.scss` with a `light-theme` mixin
- Syntax highlighting uses VS Code Dark Modern (dark) and VS Code Light Modern
  (light) color palettes via `--syn-*` custom properties
- CSS Grid layout: content in 9fr, sidebar in 3fr (no Bootstrap)
- Mobile navigation uses the Popover API (`popover`/`popovertarget`
  attributes, Baseline 2024) with a 4-line inline script for
  `aria-expanded` sync; activates at `≤ 47.9375em` (~767px); the
  three-bar icon animates to an X via `:has()` (Baseline 2023) and the
  dropdown overlays content in the browser's top layer
- Theme transitions (background-color, color, border-color, box-shadow)
  animate on color scheme changes, gated behind
  `prefers-reduced-motion: no-preference`
- Accessibility: `prefers-reduced-motion` disables all transitions,
  `prefers-contrast: more` increases border/text contrast,
  visible `:focus-visible` outlines on all interactive elements
