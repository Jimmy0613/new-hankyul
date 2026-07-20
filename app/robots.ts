import type { MetadataRoute } from "next";

import { getSiteUrl, isIndexingEnabled } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  const origin = getSiteUrl().origin;
  const indexingEnabled = isIndexingEnabled();

  return {
    rules: {
      userAgent: "*",
      ...(indexingEnabled ? { allow: "/" } : { disallow: "/" }),
    },
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}
