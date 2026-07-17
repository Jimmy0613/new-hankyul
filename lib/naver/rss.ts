const blogIds = ["hk-lawyer", "attorney_hambok", "attorney_hk"] as const;

export type BlogPost = Readonly<{
  title: string;
  link: string;
  thumbnail?: string;
  description: string;
  date: Date;
}>;

function decodeXml(value: string) {
  return value
    .replace(/^<!\[CDATA\[|\]\]>$/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

function readElement(source: string, tag: string) {
  const match = source.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return match ? decodeXml(match[1].trim()) : "";
}

function parseItems(xml: string): BlogPost[] {
  return [...xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)].flatMap((match) => {
    const item = match[1];
    const title = readElement(item, "title").replace(/<[^>]+>/g, "").trim();
    const link = readElement(item, "link").trim();
    const descriptionHtml = readElement(item, "description");
    const publishedAt = new Date(readElement(item, "pubDate"));
    if (!title || !link || Number.isNaN(publishedAt.getTime())) return [];

    const imageMatch = descriptionHtml.match(/<img[^>]+(?:src|data-lazy-src)=["']([^"']+)["']/i);
    const thumbnail = imageMatch?.[1]?.replace(/\?type=[a-zA-Z0-9]+/, "?type=w2");
    const cleanDescription = decodeXml(descriptionHtml.replace(/<[^>]*>/g, " "))
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 100);

    return [{ title, link, thumbnail, description: `${cleanDescription}...`, date: publishedAt }];
  });
}

async function fetchBlog(id: string) {
  try {
    const response = await fetch(`https://rss.blog.naver.com/${id}.xml`, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; HankyulWebsite/1.0)" },
      next: { revalidate: 300 },
    });
    if (!response.ok) return [];
    return parseItems(await response.text());
  } catch {
    return [];
  }
}

export async function getBlogPosts() {
  const results = await Promise.all(blogIds.map(fetchBlog));
  return results.flat().sort((a, b) => b.date.getTime() - a.date.getTime());
}
