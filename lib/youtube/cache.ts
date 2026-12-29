import { fetchYoutubeFeed } from "./feed";
import { readVideoList, type VideoList } from "./model";

export const HOUR = 60 * 60 * 1000;
export const emptyVideoList: VideoList = { videos: [], updatedAt: null };

// Application storage port; the runtime adapter supplies the KV binding.
export type VideoStore = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
};

function decode(value: string | null): unknown {
  try { return value ? JSON.parse(value) : null; } catch { return null; }
}

function readAttempt(value: unknown): { attemptedAt: number; nextAttemptAt: number; failures: number } | null {
  if (!value || typeof value !== "object" || !("nextAttemptAt" in value) || !("failures" in value) || !("attemptedAt" in value)) return null;
  return typeof value.attemptedAt === "number" && Number.isFinite(value.attemptedAt) && typeof value.nextAttemptAt === "number" && Number.isFinite(value.nextAttemptAt) && typeof value.failures === "number" && Number.isInteger(value.failures) && value.failures >= 0 && value.failures <= 4
    ? { attemptedAt: value.attemptedAt, nextAttemptAt: value.nextAttemptAt, failures: value.failures } : null;
}

export async function loadVideoList(store: VideoStore, channelId: string, options: { now?: number; fetcher?: typeof fetch } = {}): Promise<VideoList> {
  const now = options.now ?? Date.now();
  const listKey = `youtube:${channelId}:last-good:v1`;
  const attemptKey = `youtube:${channelId}:attempt:v1`;
  let lastGood = emptyVideoList;
  try {
    lastGood = readVideoList(decode(await store.get(listKey))) ?? emptyVideoList;
    if (lastGood.updatedAt !== null && now - lastGood.updatedAt < HOUR) return lastGood;

    const previous = readAttempt(decode(await store.get(attemptKey)));
    const previousFailed = previous && (lastGood.updatedAt === null || previous.attemptedAt > lastGood.updatedAt);
    if (previousFailed && previous.nextAttemptAt > now) return lastGood;
    const failures = previousFailed ? previous.failures : 0;
    const nextFailures = Math.min(failures + 1, 4);
    const retryDelay = Math.min(2 ** failures, 6) * HOUR;

    // Persist a cooldown BEFORE network access. If KV is exhausted/unavailable,
    // no RSS request is made. Failed RSS attempts never rewrite the good list.
    // KV has no compare-and-swap: this is a cooldown, not a distributed lock.
    await store.put(attemptKey, JSON.stringify({ attemptedAt: now, nextAttemptAt: now + retryDelay, failures: nextFailures }));
    const videos = await fetchYoutubeFeed(channelId, options.fetcher);
    // Empty/malformed responses must not erase an existing good list.
    if (!videos.length) return lastGood;
    const fresh: VideoList = { videos, updatedAt: now };
    await store.put(listKey, JSON.stringify(fresh)); // Deliberately no expiration/TTL.
    return fresh;
  } catch {
    return lastGood;
  }
}
