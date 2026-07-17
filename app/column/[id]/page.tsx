import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AboutPageHeader } from "@/components/about/about-page-header";
import { Container } from "@/components/ui/container";
import { extractColumnText, safeBadgeColor, sanitizeColumnHtml } from "@/lib/content/sanitize-column-html";
import { SITE_NAME } from "@/lib/seo/metadata";
import { getPublishedColumn, getPublishedColumns, normalizeCategory } from "@/lib/supabase/columns";

import styles from "@/components/column/column.module.css";

type ColumnDetailProps = Readonly<{ params: Promise<{ id: string }> }>;
export const revalidate = 300;

export async function generateStaticParams() {
  const posts = await getPublishedColumns();
  return posts.map((post) => ({ id: String(post.id) }));
}

export async function generateMetadata({ params }: ColumnDetailProps): Promise<Metadata> {
  const { id } = await params;
  const post = await getPublishedColumn(id);
  if (!post) return { title: "칼럼을 찾을 수 없습니다." };
  const description = extractColumnText(sanitizeColumnHtml(post.content ?? "")).slice(0, 140) || "공동법률사무소 한결의 한결칼럼 상세 글입니다. 인천 변호사, 학교폭력, 의료분쟁 등 법률 이슈를 다룹니다.";
  return {
    title: `${post.title} | 한결칼럼`,
    description,
    alternates: { canonical: `/column/${id}` },
    openGraph: {
      type: "article",
      url: `/column/${id}`,
      title: post.title,
      description,
      siteName: SITE_NAME,
      locale: "ko_KR",
      publishedTime: post.published_at ?? post.created_at,
      modifiedTime: post.updated_at ?? post.created_at,
    },
    twitter: { card: "summary", title: post.title, description },
  };
}

export default async function Page({ params }: ColumnDetailProps) {
  const { id } = await params;
  const post = await getPublishedColumn(id);
  if (!post) notFound();

  const category = normalizeCategory(post.column_categories);
  const sanitizedContent = sanitizeColumnHtml(post.content ?? "");
  const description = extractColumnText(sanitizedContent).slice(0, 140) || "공동법률사무소 한결의 한결칼럼 상세 글입니다. 인천 변호사, 학교폭력, 의료분쟁 등 법률 이슈를 다룹니다.";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://law-hankyul.com";
  const articleSchema = { "@context": "https://schema.org", "@type": "Article", headline: post.title, description, datePublished: post.published_at ?? post.created_at, dateModified: post.updated_at ?? post.created_at, author: { "@type": "Organization", name: SITE_NAME }, publisher: { "@type": "Organization", name: SITE_NAME }, mainEntityOfPage: `${siteUrl}/column/${id}` };
  const breadcrumbs = [{ label: "한결칼럼", href: "/column" }, { label: post.title }] as const;

  return <main id="main-content"><AboutPageHeader eyebrow="INSIGHTS" title="한결칼럼" breadcrumbs={breadcrumbs} /><section className={styles.detailSection}><Container><article className={styles.detailCard}>
    <Link className={styles.backLink} href="/column"><span aria-hidden="true">←</span> 칼럼 목록</Link>
    <header className={styles.detailHeader}><div className={styles.detailMeta}><span className={styles.badge} style={{ backgroundColor: safeBadgeColor(category?.badge_bg_color, "#eef2f7"), color: safeBadgeColor(category?.badge_text_color, "#344054") }}>{category?.name || "미분류"}</span></div><h1>{post.title}</h1><p className={styles.writtenAt}>작성일 <time dateTime={post.created_at}>{new Date(post.created_at).toLocaleDateString("ko-KR")}</time></p></header>
    <div className={styles.content} dangerouslySetInnerHTML={{ __html: sanitizedContent }} />
  </article></Container></section><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} /></main>;
}
