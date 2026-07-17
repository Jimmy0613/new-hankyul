import type { Metadata } from "next";
import Image from "next/image";

import { AboutPageHeader } from "@/components/about/about-page-header";
import { Container } from "@/components/ui/container";
import { routes } from "@/data/routes";
import { getBlogPosts } from "@/lib/naver/rss";
import { createPageMetadata } from "@/lib/seo/metadata";

import styles from "@/components/case/case.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "업무사례",
  description: "공동법률사무소 한결의 주요 업무사례와 사건 대응 소식을 확인할 수 있습니다.",
  path: "/case",
});
export const revalidate = 300;

const dateFormatter = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "2-digit", day: "2-digit" });

export default async function Page() {
  const route = routes.case;
  const posts = await getBlogPosts();
  return <main id="main-content"><AboutPageHeader eyebrow={route.eyebrow} title={route.title} breadcrumbs={route.breadcrumbs} /><section className={styles.content}><Container><div className={styles.grid}>
    {posts.map((post) => <a className={styles.card} href={post.link} target="_blank" rel="noreferrer" key={`${post.link}-${post.date.toISOString()}`}>
      <div className={styles.image}>{post.thumbnail && <Image src={`/api/naver-image?url=${encodeURIComponent(post.thumbnail)}`} alt={post.title} fill sizes="(max-width: 40rem) 100vw, (max-width: 64rem) 50vw, 33vw" unoptimized />}</div>
      <div className={styles.body}><time className={styles.date} dateTime={post.date.toISOString()}>{dateFormatter.format(post.date).replace(/\.$/, "")}</time><h2>{post.title}</h2><p className={styles.description}>{post.description}</p><span className={styles.more}>더 보기 <span aria-hidden="true">→</span><span className="srOnly">(새 창)</span></span></div>
    </a>)}
  </div></Container></section></main>;
}
