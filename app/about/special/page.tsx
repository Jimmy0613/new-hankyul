import type { Metadata } from "next";
import { AboutPageHeader } from "@/components/about/about-page-header";
import styles from "@/components/about/about.module.css";
import { SplitLayout } from "@/components/about/split-layout";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { routes } from "@/data/routes";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({ title: "한결의 차별화", path: "/about/special" });

const features = [
  ["365일 24시간, 대표변호사 직접 상담", "미리 예약하면 평일 저녁, 주말, 공휴일 대표변호사 직접 상담"],
  ["처음부터 끝까지, 대표변호사가 함께", "대표변호사 2인이 함께 상담하고, 함께 사건을 진행합니다."],
  ["한결에는 상담직원이 없습니다.", "사건 위임 전 초동상담부터 변호사와 직접 소통하세요."],
  ["한결에는 사무장이 없습니다.", "서면 작성부터 결과 안내까지 모든 과정을 변호사가 직접 수행합니다."],
] as const;

export default function Page() {
  const route = routes.aboutSpecial;
  return (
    <main id="main-content">
      <AboutPageHeader {...route} />
      <Section className={styles.contentSection}>
        <Container>
          <SplitLayout image="/images/about/special.png" imageAlt="햇빛이 드는 공동법률사무소 한결 상담 공간" reverse priority objectPosition="center">
            <p className={styles.sectionLabel}>THE HANKYUL WAY</p>
            <ol className={styles.featureList}>
              {features.map(([title, description]) => (
                <li className={styles.featureItem} key={title}>
                  <div><h2>{title}</h2><p>{description}</p></div>
                </li>
              ))}
            </ol>
          </SplitLayout>
        </Container>
      </Section>
    </main>
  );
}
