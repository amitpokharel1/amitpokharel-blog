import { lookup } from "node:dns";
import { get } from "node:https";
import { isIP } from "node:net";
import type { IncomingMessage } from "node:http";
import ipaddr from "ipaddr.js";
import { parse } from "parse5";
import { unstable_cache } from "next/cache";

function publicURL(raw: string, base?: URL) {
  try {
    const url = new URL(raw, base);
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.port ||
      !url.hostname.includes(".") ||
      isIP(url.hostname) ||
      url.hostname.startsWith("[") ||
      url.hostname.endsWith(".local") ||
      url.hostname.endsWith(".localhost")
    )
      return;
    return url;
  } catch {
    return;
  }
}

// Connect to the checked address, including on every redirect. Never forward cookies.
function request(url: URL, signal: AbortSignal) {
  return new Promise<IncomingMessage>((resolve, reject) => {
    get(
      url,
      {
        agent: false,
        signal,
        ...{ autoSelectFamily: false },
        headers: {
          Accept: "text/html",
          "Accept-Encoding": "identity",
          "User-Agent":
            "AmitPokharel-ArticlePreview/1.0 (+https://amitpokharel.com)",
        },
        lookup(host, _, done) {
          lookup(host, { all: true }, (err, results) => {
            const entry = results?.find(
              (r) => ipaddr.process(r.address).range() === "unicast",
            );
            if (err || !entry)
              return done(err || new Error("No public address"), "", 4);
            done(null, entry.address, entry.family);
          });
        },
      },
      resolve,
    ).on("error", reject);
  });
}

export function imageFromHead(html: string, url: URL) {
  const root = parse(html).childNodes.find((n) => n.nodeName === "html");
  if (!root || !("tagName" in root)) return null;
  const head = root.childNodes.find((n) => n.nodeName === "head");
  if (!head || !("tagName" in head)) return null;
  const images = new Map<string, string>();
  for (const tag of head.childNodes) {
    if (!("tagName" in tag) || !["meta", "link"].includes(tag.tagName))
      continue;
    const a = Object.fromEntries(tag.attrs.map((x) => [x.name, x.value]));
    const key = (a.property || a.name || a.rel || "").toLowerCase();
    const value = a.content || a.href;
    if (!value || images.has(key)) continue;
    const image = publicURL(value, url);
    if (image) images.set(key, image.href);
  }
  for (const key of [
    "og:image:secure_url",
    "og:image",
    "og:image:url",
    "twitter:image",
    "twitter:image:src",
    "image_src",
  ]) {
    if (images.has(key)) return images.get(key)!;
  }
  return null;
}

async function discover(raw: string) {
  const signal = AbortSignal.timeout(5000);
  let url = publicURL(raw);
  for (let hop = 0; url && hop <= 3; hop++) {
    const response = await request(url, signal);
    try {
      if (
        [301, 302, 303, 307, 308].includes(response.statusCode || 0) &&
        response.headers.location
      ) {
        url = publicURL(response.headers.location, url);
        continue;
      }
      if (
        response.statusCode !== 200 ||
        !response.headers["content-type"]?.includes("text/html")
      )
        return null;
      let head = "";
      response.setEncoding("utf8");
      for await (const chunk of response) {
        head += chunk;
        if (/<\/head\s*>/i.test(head) || head.length >= 262144) break;
      }
      return imageFromHead(head.slice(0, 262144), url);
    } finally {
      response.destroy();
    }
  }
  return null;
}
const cached = unstable_cache(discover, ["article-cover-v1"], {
  revalidate: 3600,
});
export async function articleImage(url: string) {
  try {
    return await cached(url);
  } catch {
    return null;
  }
}
