import { Parser } from "htmlparser2";
import { channelIdPattern, videoIdPattern, type Video } from "./model";

const MAX_FEED_BYTES = 256 * 1024;

export function parseYoutubeFeed(xml: string, channelId: string): Video[] {
  // No DTDs or custom entities. htmlparser2 does not fetch external entities.
  if (xml.length > MAX_FEED_BYTES || /<!\s*(?:DOCTYPE|ENTITY)/i.test(xml)) throw new Error("Unsupported feed");
  const stack: string[] = [];
  const videos: Video[] = [];
  let entry: Record<string, string> | null = null;
  let feedChannel = "";
  let invalid = false;
  let rootSeen = false;
  const parser = new Parser({
    onopentag(name) {
      if (!stack.length) {
        if (rootSeen || name !== "feed") invalid = true;
        rootSeen = true;
      }
      stack.push(name);
      if (name === "entry" && stack.length === 2) entry = {};
    },
    ontext(text) {
      const tag = stack[stack.length - 1];
      if (entry && stack.length === 3 && ["yt:videoId", "yt:channelId", "title", "published"].includes(tag)) entry[tag] = (entry[tag] ?? "") + text;
      if (!entry && stack.length === 2 && tag === "yt:channelId") feedChannel += text;
    },
    onclosetag(name, implied) {
      if (implied && !xml.slice(parser.startIndex, parser.endIndex + 1).endsWith("/>")) invalid = true;
      if (name === "entry" && entry) {
        if (entry["yt:channelId"] && entry["yt:channelId"].trim() !== channelId) invalid = true;
        const id = entry["yt:videoId"]?.trim();
        const title = entry.title?.trim();
        const date = Date.parse(entry.published ?? "");
        if (id && videoIdPattern.test(id) && title && title.length <= 500 && Number.isFinite(date)) videos.push({ id, title, published: new Date(date).toISOString() });
        entry = null;
      }
      stack.pop();
    },
  }, { xmlMode: true, decodeEntities: true });
  parser.end(xml);
  // YouTube currently omits the UC prefix on the feed-level channelId,
  // while entry-level channelId includes it. Accept both observed forms.
  if (invalid || !rootSeen || stack.length || ![channelId, channelId.slice(2)].includes(feedChannel.trim())) throw new Error("Invalid channel feed");
  const unique = [...new Map(videos.map((video) => [video.id, video])).values()];
  return unique.sort((a, b) => Date.parse(b.published) - Date.parse(a.published)).slice(0, 6);
}

export async function fetchYoutubeFeed(channelId: string, fetcher: typeof fetch = fetch): Promise<Video[]> {
  if (!channelIdPattern.test(channelId)) throw new Error("Invalid channel ID");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  let reader: ReadableStreamDefaultReader<Uint8Array> | undefined;
  try {
    const response = await fetcher(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, {
      signal: controller.signal, redirect: "manual", headers: { Accept: "application/atom+xml, application/xml" },
    });
    if (!response.ok || !response.body) throw new Error("Feed unavailable");
    reader = response.body.getReader();
    let bytes = 0;
    let xml = "";
    const decoder = new TextDecoder("utf-8", { fatal: true });
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_FEED_BYTES) throw new Error("Feed too large");
      xml += decoder.decode(value, { stream: true });
    }
    xml += decoder.decode();
    return parseYoutubeFeed(xml, channelId);
  } finally {
    clearTimeout(timer);
    await reader?.cancel().catch(() => undefined);
  }
}
