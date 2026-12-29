export type Video = Readonly<{ id: string; title: string; published: string }>;
export type VideoList = Readonly<{ videos: readonly Video[]; updatedAt: number | null }>;
export const channelIdPattern = /^UC[A-Za-z0-9_-]{22}$/;
export const videoIdPattern = /^[A-Za-z0-9_-]{11}$/;

export function readVideoList(value: unknown): VideoList | null {
  if (!value || typeof value !== "object" || !("videos" in value) || !("updatedAt" in value)) return null;
  if (!Array.isArray(value.videos) || value.videos.length > 6) return null;
  if (value.updatedAt !== null && (typeof value.updatedAt !== "number" || !Number.isFinite(value.updatedAt) || value.updatedAt < 0)) return null;
  const videos: Video[] = [];
  for (const item of value.videos) {
    if (!item || typeof item !== "object" || typeof item.id !== "string" || !videoIdPattern.test(item.id) || typeof item.title !== "string" || !item.title.trim() || item.title.length > 500 || typeof item.published !== "string" || !Number.isFinite(Date.parse(item.published))) return null;
    videos.push({ id: item.id, title: item.title, published: item.published });
  }
  return { videos, updatedAt: value.updatedAt };
}
