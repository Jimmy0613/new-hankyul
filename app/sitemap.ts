import type { MetadataRoute } from "next";

import { members } from "@/data/members";
import { getSiteUrl } from "@/lib/env";
import { getPublishedColumns } from "@/lib/supabase/columns";

export const revalidate = 300;

const staticPaths = [
  "/",
  "/about/hello",
  "/about/team",
  "/about/special",
  "/service/medical",
  "/service/medical/doctor",
  "/service/medical/patient",
  "/service/school",
  "/service/criminal",
  "/service/civil",
  "/service/family",
  "/service/labor",
  "/case",
  "/column",
  "/contact/directions",
  "/contact/book",
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = getSiteUrl().origin;
  const posts = await getPublishedColumns();

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${origin}${path === "/" ? "" : path}`,
  }));
  const memberEntries: MetadataRoute.Sitemap = members.map((member) => ({
    url: `${origin}/about/team/${member.id}`,
  }));
  const columnEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${origin}/column/${post.id}`,
    lastModified: post.updated_at ?? post.published_at ?? post.created_at,
  }));

  return [...staticEntries, ...memberEntries, ...columnEntries];
}
