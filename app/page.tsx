import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { YoutubeSection } from "@/components/home/youtube-section";
import { createPageMetadata } from "@/lib/seo/metadata";

import styles from "./page.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "공동법률사무소 한결 | 인천 변호사, 학교폭력·의료소송",
  description: "공동법률사무소 한결은 교육청 출신, 현 학교폭력대책심의위원 변호사와 간호사 출신, 대학병원 법무팀 출신 의료전문 변호사가 학교폭력·의료소송·형사·손해배상 사건을 담당합니다.",
  path: "/",
  absoluteTitle: true,
});

type QuickLink = Readonly<{
  label: string;
  href: string;
  icon: "team" | "medical" | "school" | "directions" | "booking";
}>;

const quickLinks: readonly QuickLink[] = [
  { label: "구성원 소개", href: "/about/team", icon: "team" },
  { label: "의료", href: "/service/medical", icon: "medical" },
  { label: "학교폭력", href: "/service/school", icon: "school" },
  { label: "오시는 길", href: "/contact/directions", icon: "directions" },
  { label: "상담예약", href: "/contact/book", icon: "booking" },
] as const;

function QuickLinkIcon({ icon }: { icon: QuickLink["icon"] }) {
  if (icon === "team") {
    return <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="12" cy="10" r="4" /><circle cx="22" cy="12" r="3" /><path d="M4 26c0-5 3.5-8 8-8s8 3 8 8M19 19c4.5 0 7 2.5 7 6" /></svg>;
  }
  if (icon === "medical") {
    return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M11 5v9a5 5 0 0 0 10 0V5M8 5h6M18 5h6M16 22v2a4 4 0 0 0 8 0v-2" /><circle cx="24" cy="19" r="2" /></svg>;
  }
  if (icon === "school") {
    return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 27h22M8 27V12h16v15M12 16h2M18 16h2M12 21h2M18 21h2M14 27v-3h4v3M16 12V5M16 5l6 2-6 2" /></svg>;
  }
  if (icon === "directions") {
    return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M25 13c0 7-9 15-9 15S7 20 7 13a9 9 0 1 1 18 0Z" /><circle cx="16" cy="13" r="3" /></svg>;
  }
  return <svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="7" width="22" height="20" rx="2" /><path d="M10 4v6M22 4v6M5 13h22M11 20l3 3 7-7" /></svg>;
}

export default function HomePage() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.architecture} aria-hidden="true">
          <span className={styles.beamOne} />
          <span className={styles.beamTwo} />
          <span className={styles.horizon} />
        </div>
        <div className={styles.overlay} aria-hidden="true" />

        <Container className={styles.content}>
          <div className={styles.statement}>
            <h1 id="home-title">
              <span aria-hidden="true">&quot;</span>과정에서 신뢰를, 결과에서 만족을<span aria-hidden="true">&quot;</span>
            </h1>
            <div className={styles.philosophy}>
              <p>우리는 의뢰인과 함께 걷는 과정을 소중히 여깁니다.</p>
              <p>사건을 준비하고 해결해 나가는 모든 과정에서 충분히 소통하고 신뢰를 쌓습니다.</p>
              <p>결과 또한 반드시 만족스러워야 한다는 믿음으로, 한결은 언제나 마지막까지 책임을 다합니다.</p>
              <p>과정에서 안심을, 결과에서 확신을 드리는 것.</p>
              <p>그것이 한결의 철학입니다.</p>
            </div>
          </div>

          <nav className={styles.quickNav} aria-label="주요 바로가기">
            <ul role="list">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <QuickLinkIcon icon={item.icon} />
                    <span>{item.label}</span>
                    <small>바로가기</small>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>
      <YoutubeSection />
    </main>
  );
}
