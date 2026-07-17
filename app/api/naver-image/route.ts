import { NextRequest } from "next/server";

const maxImageBytes = 5 * 1024 * 1024;

function isAllowedImageUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (url.hostname === "pstatic.net" || url.hostname.endsWith(".pstatic.net"));
  } catch {
    return false;
  }
}

async function fetchAllowedImage(initialUrl: string) {
  let currentUrl = initialUrl;
  for (let redirects = 0; redirects <= 3; redirects += 1) {
    if (!isAllowedImageUrl(currentUrl)) return null;
    const response = await fetch(currentUrl, {
      headers: { Accept: "image/avif,image/webp,image/*,*/*;q=0.8", "User-Agent": "Mozilla/5.0 (compatible; HankyulWebsite/1.0)" },
      redirect: "manual",
    });
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location) return null;
      currentUrl = new URL(location, currentUrl).toString();
      continue;
    }
    return response;
  }
  return null;
}

export async function GET(request: NextRequest) {
  const imageUrl = request.nextUrl.searchParams.get("url");
  if (!imageUrl || !isAllowedImageUrl(imageUrl)) return new Response("Invalid image URL", { status: 400 });

  try {
    const response = await fetchAllowedImage(imageUrl);
    if (!response?.ok) return Response.redirect(new URL("/brand/hankyul-logo-symbol.svg", request.url), 307);
    const contentType = response.headers.get("content-type") ?? "";
    const contentLength = Number(response.headers.get("content-length") ?? 0);
    if (!contentType.startsWith("image/") || contentLength > maxImageBytes) return Response.redirect(new URL("/brand/hankyul-logo-symbol.svg", request.url), 307);
    const image = await response.arrayBuffer();
    if (image.byteLength > maxImageBytes) return Response.redirect(new URL("/brand/hankyul-logo-symbol.svg", request.url), 307);
    return new Response(image, { headers: { "Content-Type": contentType, "Cache-Control": "public, max-age=86400, s-maxage=86400", "X-Content-Type-Options": "nosniff" } });
  } catch {
    return Response.redirect(new URL("/brand/hankyul-logo-symbol.svg", request.url), 307);
  }
}
