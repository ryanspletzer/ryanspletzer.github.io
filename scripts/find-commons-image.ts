// Find and fetch public domain images from Wikimedia Commons for posts.
// Used by the find-image skill (.claude/skills/find-image/).
//
// Usage:
//   bun scripts/find-commons-image.ts search <query> [--limit <n, at most 50>] [--any-license]
//   bun scripts/find-commons-image.ts fetch <file> [--width <px>] [--any-license] [--apply]
//
// search lists Commons files matching the query, with the licence, author,
// date, and size Commons records for each. Only public domain and CC0
// files are listed unless --any-license is given.
//
// fetch takes a Commons file as "File:Name.jpg", a bare file name, or a
// commons.wikimedia.org/wiki/File:... URL. It is a dry run by default: it
// prints the licence, the destination under assets/images/, and the
// frontmatter and Markdown to paste into the post. With --apply it also
// downloads the image, scaled to --width (default 1280) when the original
// is wider. It refuses a file that is not public domain or CC0 unless
// --any-license is given, and it never overwrites an existing file.
//
// Outcomes (last line of output, also the exit code):
//   search: "found <n>" (0), "found 0" (1)
//   fetch:  "planned" (0), "saved" (0), "exists" (1),
//           "refused: not public domain" (1), "not found" (1)
//
// The licence comes from the Commons metadata as recorded. Commons marks a
// file public domain when it is so in the United States and in the work's
// source country; read the file page before relying on an unusual tag.

import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const API = "https://commons.wikimedia.org/w/api.php";
const REST_SEARCH = "https://commons.wikimedia.org/w/rest.php/v1/search/page";
const USER_AGENT = "commons-image-finder/1.0 (bun script)";
const IMAGES_DIR = join("assets", "images");
const DEFAULT_WIDTH = 1280;
const DEFAULT_LIMIT = 15;
const MAX_LIMIT = 50;
const MAX_ATTEMPTS = 4;
const RETRY_SECONDS = 5;
const WEB_MIME_TYPES = new Set(["image/jpeg", "image/png"]);

interface ExtMetadataValue {
  value?: unknown;
}

interface ImageInfo {
  url: string;
  descriptionurl: string;
  thumburl?: string;
  thumbwidth?: number;
  thumbheight?: number;
  width: number;
  height: number;
  mime: string;
  extmetadata?: Record<string, ExtMetadataValue>;
}

interface Page {
  title: string;
  missing?: boolean;
  imageinfo?: ImageInfo[];
}

interface ApiBody {
  error?: { code: string; info: string };
  query?: { pages?: Page[] };
}

interface Candidate {
  title: string;
  info: ImageInfo;
  licence: string;
  publicDomain: boolean;
  cc0: boolean;
  objectName: string;
  artist: string;
  date: string;
}

function fail(message: string): never {
  console.error(message);
  process.exit(2);
}

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&quot;": '"',
  "&#39;": "'",
  "&#039;": "'",
  "&nbsp;": " ",
  "&lt;": "<",
  "&gt;": ">",
};

// Commons metadata values are HTML fragments; reduce one to plain text.
// The result is pasted into a post, where kramdown renders raw HTML, so
// no markup may survive: tags are removed until none are left (removing
// one can join the halves of another), entities are decoded in a single
// pass (so "&amp;lt;" becomes "&lt;", not "<"), and any angle bracket
// left over, including a decoded one, is dropped.
function plainText(value: unknown): string {
  if (typeof value !== "string") {
    return "";
  }
  let text = value;
  let previous: string;
  do {
    previous = text;
    text = text.replace(/<[^>]*>/g, "");
  } while (text !== previous);
  return text
    .replace(/&(?:amp|quot|#0?39|nbsp|lt|gt);/g, (entity) => ENTITIES[entity])
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

// Commons appends machine-readable statements such as "date QS:P571,..."
// or "title QS:P1476,..." to some titles and dates.
function withoutStatements(text: string): string {
  return text.replace(/\s*(?:title|label|date) QS:.*$/, "").trim();
}

function toCandidate(page: Page): Candidate | null {
  const info = page.imageinfo?.[0];
  if (!info) {
    return null;
  }
  const meta = info.extmetadata ?? {};
  const field = (name: string): string => plainText(meta[name]?.value);
  const code = field("License").toLowerCase();
  const shortName = field("LicenseShortName");
  const cc0 = code === "cc0" || /^cc0\b/i.test(shortName);
  const publicDomain = cc0 || code.startsWith("pd") || /^public domain\b/i.test(shortName);
  return {
    title: page.title,
    info,
    licence: shortName || code || "unknown",
    publicDomain,
    cc0,
    objectName: withoutStatements(field("ObjectName")),
    artist: field("Artist"),
    date: withoutStatements(field("DateTimeOriginal")),
  };
}

// GET a Commons endpoint as JSON. Commons answers a busy search with HTTP
// 200 and an error body, and rate limiting with 429; both pass, so wait
// and try again.
async function getJson(url: URL): Promise<unknown> {
  for (let attempt = 1; ; attempt++) {
    const response = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
    const body = response.headers.get("content-type")?.includes("json")
      ? ((await response.json()) as { error?: { code: string; info: string } })
      : null;
    const problem = body?.error
      ? `${body.error.code}: ${body.error.info}`
      : response.ok && body
        ? null
        : `HTTP ${response.status} ${response.statusText}`;
    if (problem === null) {
      return body;
    }
    const retryable = response.status === 429 || response.status >= 500 || /too-busy|ratelimited/.test(problem);
    if (!retryable || attempt === MAX_ATTEMPTS) {
      fail(`Commons API error (${problem})`);
    }
    console.error(`Commons API busy (${problem}); retrying in ${RETRY_SECONDS * attempt}s`);
    await new Promise((resolve) => setTimeout(resolve, RETRY_SECONDS * attempt * 1000));
  }
}

// Licence, size, and URLs for up to 50 file titles.
async function imageInfo(titles: string[], params: Record<string, string> = {}): Promise<Page[]> {
  const url = new URL(API);
  url.search = new URLSearchParams({
    action: "query",
    format: "json",
    formatversion: "2",
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    titles: titles.join("|"),
    ...params,
  }).toString();
  const body = (await getJson(url)) as ApiBody;
  return body.query?.pages ?? [];
}

// File titles matching the search terms, best match first. This uses the
// REST search endpoint: the action API's search turns away clients
// without a registered User-Agent as "too busy".
async function searchTitles(searchTerms: string, limit: number): Promise<string[]> {
  const url = new URL(REST_SEARCH);
  url.search = new URLSearchParams({ q: searchTerms, limit: String(limit) }).toString();
  const body = (await getJson(url)) as { pages?: { title: string }[] };
  return (body.pages ?? []).map((page) => page.title).filter((title) => title.startsWith("File:"));
}

function truncate(text: string, length: number): string {
  return text.length > length ? `${text.slice(0, length - 1)}…` : text;
}

async function search(searchTerms: string, limit: number, anyLicense: boolean): Promise<number> {
  const titles = await searchTitles(searchTerms, limit);
  const pages = titles.length > 0 ? await imageInfo(titles) : [];
  const rank = new Map(titles.map((title, i) => [title, i]));
  const candidates = pages
    .sort((x, y) => (rank.get(x.title) ?? 0) - (rank.get(y.title) ?? 0))
    .map(toCandidate)
    .filter((c): c is Candidate => c !== null && WEB_MIME_TYPES.has(c.info.mime))
    .filter((c) => anyLicense || c.publicDomain);

  for (const [i, c] of candidates.entries()) {
    console.log(`${i + 1}. ${c.title}`);
    console.log(`   licence: ${c.licence}${c.publicDomain ? "" : "  (NOT public domain)"}`);
    console.log(`   size:    ${c.info.width}x${c.info.height}`);
    if (c.objectName) {
      console.log(`   title:   ${truncate(c.objectName, 100)}`);
    }
    if (c.artist) {
      console.log(`   author:  ${truncate(c.artist, 100)}`);
    }
    if (c.date) {
      console.log(`   date:    ${truncate(c.date, 60)}`);
    }
    console.log(`   page:    ${c.info.descriptionurl}`);
    console.log("");
  }
  console.log(`found ${candidates.length}`);
  return candidates.length > 0 ? 0 : 1;
}

// Accept "File:Name.jpg", "Name.jpg", or a Commons file page URL.
function toTitle(input: string): string {
  let name = input;
  const urlMatch = input.match(/\/wiki\/(File:[^?#]+)/);
  if (urlMatch) {
    name = decodeURIComponent(urlMatch[1]);
  }
  name = name.replace(/_/g, " ");
  return name.startsWith("File:") ? name : `File:${name}`;
}

// Keep the Commons name recognisable but safe in a Markdown link and a
// URL: no spaces, commas, parentheses, or ampersands.
function localName(title: string, downloadUrl: string): string {
  const stem = title
    .replace(/^File:/, "")
    .replace(/\.[^.]+$/, "")
    .normalize("NFKD")
    .replace(/[^A-Za-z0-9.-]+/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "");
  // A scaled copy can differ in type from the original, so the extension
  // comes from the URL that is downloaded.
  const extension = (new URL(downloadUrl).pathname.match(/\.([A-Za-z0-9]+)$/)?.[1] ?? "jpg").toLowerCase();
  return `${stem}.${extension === "jpeg" ? "jpg" : extension}`;
}

async function fetchImage(input: string, width: number, anyLicense: boolean, apply: boolean): Promise<number> {
  const pages = await imageInfo([toTitle(input)], { iiurlwidth: String(width) });
  const candidate = pages.length > 0 && !pages[0].missing ? toCandidate(pages[0]) : null;
  if (!candidate) {
    console.log("not found");
    return 1;
  }
  const { info } = candidate;
  const scaled = info.thumburl !== undefined && info.width > width;
  const downloadUrl = scaled ? (info.thumburl as string) : info.url;
  const outWidth = scaled ? (info.thumbwidth ?? width) : info.width;
  const outHeight = scaled ? (info.thumbheight ?? 0) : info.height;
  const name = localName(candidate.title, downloadUrl);
  const destination = join(IMAGES_DIR, name);
  const sitePath = `/assets/images/${name}`;

  console.log(`file:        ${candidate.title}`);
  console.log(`page:        ${info.descriptionurl}`);
  console.log(`licence:     ${candidate.licence}`);
  console.log(`author:      ${candidate.artist || "(not recorded)"}`);
  console.log(`date:        ${candidate.date || "(not recorded)"}`);
  console.log(`original:    ${info.width}x${info.height}`);
  console.log(`download:    ${outWidth}x${outHeight} from ${downloadUrl}`);
  console.log(`destination: ${destination}`);
  console.log("");

  if (!candidate.publicDomain && !anyLicense) {
    console.log("refused: not public domain");
    return 1;
  }
  if (existsSync(destination)) {
    console.log("exists");
    return 1;
  }

  const licenceWords = candidate.cc0 ? "CC0" : candidate.publicDomain ? "public domain" : candidate.licence;
  const credit = [candidate.objectName || "<title of the work>", candidate.artist || "<author>", licenceWords];
  console.log("Frontmatter:");
  console.log("");
  console.log(`header: ${sitePath}`);
  console.log("");
  console.log("Top of the post body:");
  console.log("");
  console.log("![<alt text>](");
  console.log(`    ${sitePath})`);
  console.log(`*${credit.join(", ")}, via [Wikimedia Commons](`);
  console.log(`    ${info.descriptionurl}).*`);
  console.log("");

  if (!apply) {
    console.log("planned");
    return 0;
  }
  const response = await fetch(downloadUrl, { headers: { "User-Agent": USER_AGENT } });
  if (!response.ok) {
    fail(`Download returned ${response.status} ${response.statusText}`);
  }
  // "wx" fails if the file appeared since the check above.
  writeFileSync(destination, Buffer.from(await response.arrayBuffer()), { flag: "wx" });
  console.log("saved");
  return 0;
}

function parseArgs(argv: string[]): { positional: string[]; flags: Map<string, string> } {
  const valueFlags = new Set(["--limit", "--width"]);
  const booleanFlags = new Set(["--any-license", "--apply"]);
  const positional: string[] = [];
  const flags = new Map<string, string>();
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (valueFlags.has(arg)) {
      const value = argv[++i];
      if (value === undefined || !/^[1-9]\d*$/.test(value)) {
        fail(`${arg} needs a positive whole number`);
      }
      flags.set(arg, value);
    } else if (booleanFlags.has(arg)) {
      flags.set(arg, "true");
    } else if (arg.startsWith("--")) {
      fail(`Unknown flag ${arg}`);
    } else {
      positional.push(arg);
    }
  }
  return { positional, flags };
}

const USAGE = `Usage:
  bun scripts/find-commons-image.ts search <query> [--limit <n, at most 50>] [--any-license]
  bun scripts/find-commons-image.ts fetch <file> [--width <px>] [--any-license] [--apply]`;

async function main(): Promise<number> {
  const { positional, flags } = parseArgs(process.argv.slice(2));
  const [command, ...rest] = positional;
  const anyLicense = flags.has("--any-license");
  if (command === "search" && rest.length > 0) {
    const limit = Math.min(Number(flags.get("--limit") ?? DEFAULT_LIMIT), MAX_LIMIT);
    return search(rest.join(" "), limit, anyLicense);
  }
  if (command === "fetch" && rest.length === 1) {
    const width = Number(flags.get("--width") ?? DEFAULT_WIDTH);
    return fetchImage(rest[0], width, anyLicense, flags.has("--apply"));
  }
  fail(USAGE);
}

main().then((code) => process.exit(code));
