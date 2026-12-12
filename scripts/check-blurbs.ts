// Length check for social-media blurbs written by the share-post skill.
//
// Usage: bun scripts/check-blurbs.ts <file> [--mastodon-limit <n>]
//
// The file holds one blurb per platform, each under a "## <Platform>"
// heading (LinkedIn, Bluesky, Mastodon). Everything between one heading
// and the next is the blurb, trimmed. Exits 1 if any blurb is over its
// platform's limit, or if the file has no recognised section.
//
// How each platform counts:
// - Bluesky: 300 graphemes. The app shortens a long link's display text,
//   so the full-URL count used here is the conservative one.
// - Mastodon: 500 characters by default (an instance can raise it), and
//   every URL counts as 23 whatever its real length.
// - LinkedIn: 3,000 characters. The feed cuts a post off behind
//   "see more" after roughly the first 200, so the opening is reported
//   separately; it is a guide, not a limit.

import { readFileSync } from "node:fs";

const BLUESKY_LIMIT = 300;
const LINKEDIN_LIMIT = 3000;
const LINKEDIN_FOLD = 200;
const MASTODON_DEFAULT_LIMIT = 500;
const MASTODON_URL_LENGTH = 23;

const URL_PATTERN = /https?:\/\/\S+/g;
const HEADING_PATTERN = /^##\s+(.+?)\s*$/;
const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });

function graphemes(text: string): number {
  let count = 0;
  for (const _ of segmenter.segment(text)) count += 1;
  return count;
}

function mastodonLength(text: string): number {
  const urls = text.match(URL_PATTERN) ?? [];
  return graphemes(text.replace(URL_PATTERN, "")) + urls.length * MASTODON_URL_LENGTH;
}

function parseSections(source: string): Map<string, string> {
  const sections = new Map<string, string>();
  let current: string | undefined;
  let lines: string[] = [];
  const flush = (): void => {
    if (current !== undefined) sections.set(current, lines.join("\n").trim());
  };
  for (const line of source.split(/\r?\n/)) {
    const name = line.match(HEADING_PATTERN)?.[1];
    if (name !== undefined) {
      flush();
      current = name.toLowerCase();
      lines = [];
    } else {
      lines.push(line);
    }
  }
  flush();
  return sections;
}

function main(): number {
  const args = process.argv.slice(2);
  let mastodonLimit = MASTODON_DEFAULT_LIMIT;
  const flag = args.indexOf("--mastodon-limit");
  if (flag !== -1) {
    mastodonLimit = Number(args[flag + 1]);
    args.splice(flag, 2);
    if (!Number.isInteger(mastodonLimit) || mastodonLimit <= 0) {
      console.error("--mastodon-limit needs a positive integer");
      return 1;
    }
  }
  const file = args[0];
  if (file === undefined) {
    console.error("Usage: bun scripts/check-blurbs.ts <file> [--mastodon-limit <n>]");
    return 1;
  }

  const sections = parseSections(readFileSync(file, "utf8"));
  const checks: { name: string; limit: number; count: (text: string) => number }[] = [
    { name: "linkedin", limit: LINKEDIN_LIMIT, count: graphemes },
    { name: "bluesky", limit: BLUESKY_LIMIT, count: graphemes },
    { name: "mastodon", limit: mastodonLimit, count: mastodonLength },
  ];

  let seen = 0;
  let failed = false;
  for (const { name, limit, count } of checks) {
    const text = sections.get(name);
    if (text === undefined) continue;
    seen += 1;
    const length = count(text);
    const over = length > limit;
    failed ||= over;
    const verdict = over ? `OVER by ${length - limit}` : `ok, ${limit - length} to spare`;
    console.log(`${name.padEnd(9)} ${String(length).padStart(4)} / ${limit}  ${verdict}`);
    if (name === "linkedin") {
      const opening = graphemes(text.split(/\n\s*\n/)[0] ?? "");
      const note = opening > LINKEDIN_FOLD ? "runs past the fold" : "fits above the fold";
      console.log(`${"".padEnd(9)} opening paragraph ${opening} of ~${LINKEDIN_FOLD}: ${note}`);
    }
  }

  if (seen === 0) {
    console.error('No "## LinkedIn", "## Bluesky", or "## Mastodon" section found.');
    return 1;
  }
  return failed ? 1 : 0;
}

process.exit(main());
