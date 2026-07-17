import { cache } from "react";

export type ColumnCategory = Readonly<{
  name: string;
  badge_bg_color: string | null;
  badge_text_color: string | null;
  sort_order?: number | null;
}>;

type CategoryRelation = ColumnCategory | readonly ColumnCategory[] | null;

export type ColumnPost = Readonly<{
  id: string | number;
  title: string;
  content: string | null;
  created_at: string;
  updated_at?: string | null;
  published_at?: string | null;
  column_categories: CategoryRelation;
}>;

function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY ?? process.env.VITE_SUPABASE_ANON_KEY;
  return url && key ? { url: url.replace(/\/$/, ""), key } : null;
}

async function requestColumns<T>(query: string): Promise<T | null> {
  const config = getSupabaseConfig();
  if (!config) return null;
  try {
    const response = await fetch(`${config.url}/rest/v1/column_posts?${query}`, {
      headers: { apikey: config.key, Authorization: `Bearer ${config.key}` },
      next: { revalidate: 300 },
    });
    if (!response.ok) return null;
    return await response.json() as T;
  } catch {
    return null;
  }
}

export function normalizeCategory(category: CategoryRelation) {
  return Array.isArray(category) ? category[0] ?? null : category;
}

export const getPublishedColumns = cache(async () => {
  const select = "id,title,content,created_at,published_at,column_categories(name,badge_bg_color,badge_text_color,sort_order)";
  const query = new URLSearchParams({ select, is_public: "eq.true", order: "published_at.desc.nullslast,created_at.desc" });
  return await requestColumns<ColumnPost[]>(query.toString()) ?? [];
});

export const getPublishedColumn = cache(async (id: string) => {
  const select = "id,title,content,created_at,updated_at,published_at,column_categories(name,badge_bg_color,badge_text_color)";
  const query = new URLSearchParams({ select, id: `eq.${id}`, is_public: "eq.true", limit: "1" });
  const posts = await requestColumns<ColumnPost[]>(query.toString());
  return posts?.[0] ?? null;
});
