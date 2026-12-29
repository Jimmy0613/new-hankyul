import { social } from "@/data/social";
import { loadVideoList, type VideoStore } from "@/lib/youtube/cache";

// The custom Worker intercepts this route on Cloudflare. Local Next uses memory.
const values = new Map<string, string>();
const store: VideoStore = {
  async get(key) { return values.get(key) ?? null; },
  async put(key, value) { values.set(key, value); },
};

export async function GET() {
  const list = await loadVideoList(store, social.youtubeChannelId);
  return Response.json(list, { headers: { "Cache-Control": "no-store" } });
}
