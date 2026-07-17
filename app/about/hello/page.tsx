import type { Metadata } from "next";
import { AboutPageHeader } from "@/components/about/about-page-header";
import styles from "@/components/about/about.module.css";
import { SplitLayout } from "@/components/about/split-layout";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { routes } from "@/data/routes";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({ title: "인사말", path: "/about/hello" });

export default function Page() {
  const route = routes.aboutHello;
  return (
    <main id="main-content">
      <AboutPageHeader {...route} />
      <Section className={styles.contentSection}>
        <Container>
          <SplitLayout image="/images/about/hello.png" imageAlt="서류가방을 들고 앞으로 걸어가는 법률 전문가" priority>
            <p className={styles.sectionLabel}>A STEADY PROMISE</p>
            <h2>변함없는 마음으로,<br />‘한결’같이 당신의 곁을 지킵니다.</h2>
            <div className={styles.prose}>
              <p>공동법률사무소 한결은 언제나 의뢰인의 권익을 위해 최선의 노력을 다하며,<br />최고의 법률서비스를 제공합니다.</p>
              <p>우리는 각자의 길에서 오랜 시간 쌓아온 전문성을 바탕으로,<br />이제는 오직 의뢰인의 이익만을 위해 함께 나아갑니다.</p>
              <p>한길만을 걸어온 우직함과 진정성을 무기로,<br />한결은 언제나 의뢰인의 곁에서 든든한 동반자가 되겠습니다.</p>
            </div>
            <p className={styles.signature}>공동법률사무소 한결 대표변호사 <strong>송유리, 최은진</strong></p>
          </SplitLayout>
        </Container>
      </Section>
    </main>
  );
}
