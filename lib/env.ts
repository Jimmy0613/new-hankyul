const DEFAULT_SITE_URL = "https://law-hankyul.com";

function requireServerValue(name: "SUPABASE_URL" | "SUPABASE_ANON_KEY") {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`필수 서버 환경변수 ${name} 값이 없습니다.`);
  }

  return value;
}

function parseUrl(value: string, name: string) {
  try {
    return new URL(value);
  } catch {
    throw new Error(`${name} 값이 올바른 URL이 아닙니다.`);
  }
}

export function getSiteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_SITE_URL;
  return parseUrl(value, "NEXT_PUBLIC_SITE_URL");
}

export function isIndexingEnabled() {
  return process.env.SITE_INDEXING_ENABLED !== "false";
}

export function getSupabaseEnv() {
  const url = requireServerValue("SUPABASE_URL");
  const anonKey = requireServerValue("SUPABASE_ANON_KEY");

  return {
    url: parseUrl(url, "SUPABASE_URL").toString(),
    anonKey,
  } as const;
}
