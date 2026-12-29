import { social } from "../../data/social";
import { emptyVideoList, loadVideoList, type VideoStore } from "./cache";
import { channelIdPattern, readVideoList, type VideoList } from "./model";

const EDGE_COOLDOWN = 10 * 60 * 1000;

function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object";
}

function videoStore(value: unknown): value is VideoStore {
  return record(value) && typeof value.get === "function" && typeof value.put === "function";
}

export function videoResponse(list: VideoList = emptyVideoList) {
  return Response.json(list, { headers: {
    "Cache-Control": "public, max-age=600",
    "X-Content-Type-Options": "nosniff",
  } });
}

// Separate from Next rendering: no RSS/KV work can block the homepage response.
// Test injection uses the same web Cache API interface as Workers.
export async function handleYoutubeRequest(request: Request, environment: unknown, cacheStorage: Pick<CacheStorage, "open"> = caches): Promise<Response> {
  if (request.method !== "GET") return new Response(null, { status: 405, headers: { Allow: "GET" } });
  if (!record(environment) || environment.YOUTUBE_ENABLED !== "true" || !videoStore(environment.YOUTUBE_CACHE) || !channelIdPattern.test(social.youtubeChannelId)) return videoResponse();

  let fallback = emptyVideoList;
  try {
    const cache = await cacheStorage.open("hankyul-youtube-v1");
    // Ignore visitor query strings: a cache-busting query must not trigger KV/RSS.
    const key = new Request(`${new URL(request.url).origin}/api/youtube/cache/${social.youtubeChannelId}`);
    const cached = await cache.match(key);
    if (cached) {
      const payload: unknown = await cached.json();
      if (record(payload)) {
        fallback = readVideoList(payload.list) ?? emptyVideoList;
        const nextCheck = typeof payload.nextCheckAt === "number" ? payload.nextCheckAt : 0;
        const retryAt = fallback.videos.length ? nextCheck : nextCheck - EDGE_COOLDOWN + 60000;
        if (retryAt > Date.now()) return videoResponse(fallback);
      }
    }
    const save = async (list: VideoList) => {
      await cache.put(key, Response.json({ list, nextCheckAt: Date.now() + EDGE_COOLDOWN }, {
        headers: { "Cache-Control": "public, max-age=604800" },
      }));
    };
    // A local circuit breaker is installed before touching KV. If Cache API is
    // unavailable, fail closed instead of repeatedly hammering a broken KV.
    await save(fallback);
    const result = await loadVideoList(environment.YOUTUBE_CACHE, social.youtubeChannelId);
    if (result.videos.length || !fallback.videos.length) fallback = result;
    await save(fallback);
  } catch {
    // Quota, binding, network and parsing failures remain local to this feature.
  }
  return videoResponse(fallback);
}
