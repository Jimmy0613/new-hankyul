import type { Metadata } from "next";
import Link from "next/link";

import { AboutPageHeader } from "@/components/about/about-page-header";
import { Container } from "@/components/ui/container";
import { routes } from "@/data/routes";
import { extractColumnText, safeBadgeColor } from "@/lib/content/sanitize-column-html";
import { createPageMetadata } from "@/lib/seo/metadata";
import { getPublishedColumns, normalizeCategory } from "@/lib/supabase/columns";

import styles from "@/components/column/column.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "한결칼럼 | 인천 변호사 법률칼럼",
  description: "공동법률사무소 한결의 한결칼럼입니다. 인천 변호사, 학교폭력, 의료소송, 민사, 형사 등 실제 사건 대응에 도움이 되는 법률 정보를 제공합니다.",
  path: "/column",
  absoluteTitle: true,
});
export const revalidate = 300;

function formatDate(value: string | null | undefined) {
  return value ? new Date(value).toLocaleDateString("ko-KR") : "";
}

export default async function Page() {
  const route = routes.column;
  const posts = await getPublishedColumns();
  return <main id="main-content"><AboutPageHeader eyebrow={route.eyebrow} title={route.title} breadcrumbs={route.breadcrumbs} /><section className={styles.listSection}><Container><div className={styles.list}>
    {posts.length ? posts.map((post) => {
      const category = normalizeCategory(post.column_categories);
      const preview = extractColumnText(post.content ?? "").slice(0, 72);
      return <Link className={styles.listCard} href={`/column/${post.id}`} aria-label={`${post.title} 상세 보기`} key={post.id}>
        <article><div className={styles.meta}><span className={styles.badge} style={{ backgroundColor: safeBadgeColor(category?.badge_bg_color, "#eef2f7"), color: safeBadgeColor(category?.badge_text_color, "#344054") }}>{category?.name || "미분류"}</span><time className={styles.date} dateTime={post.published_at || post.created_at}>{formatDate(post.published_at || post.created_at)}</time></div><h2>{post.title}</h2><p className={styles.preview}>{preview || "칼럼 본문을 준비 중입니다."}</p></article><span className={styles.more}>자세히 보기 <span aria-hidden="true">→</span></span>
      </Link>;
    }) : <div className={styles.empty}><h2>등록된 칼럼이 아직 없습니다.</h2></div>}
  </div></Container></section></main>;
}
