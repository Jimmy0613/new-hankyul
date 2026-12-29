// Only enter URLs confirmed by the office. Empty values hide the corresponding UI.
export const social = {
  youtubeChannelId: "UCJsAxxOSJ8G2mN3sIgtSCSA",
  youtubeUrl: "https://www.youtube.com/@한결같은변호사들",
  instagramUrl: "https://www.instagram.com/law_hankyul/",
} as const;

export function officialSocialUrl(value: string, platform: "youtube" | "instagram") {
  try {
    const url = new URL(value);
    const hosts = platform === "youtube" ? ["www.youtube.com", "youtube.com"] : ["www.instagram.com", "instagram.com"];
    return url.protocol === "https:" && hosts.includes(url.hostname) && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}
