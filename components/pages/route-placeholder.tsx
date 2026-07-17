import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { routes, type RouteKey } from "@/data/routes";

import styles from "./route-placeholder.module.css";

export function RoutePlaceholder({ routeKey }: { routeKey: RouteKey }) {
  const route = routes[routeKey];
  return (
    <main id="main-content">
      <header className={styles.hero}>
        <Container>
          <Breadcrumbs items={route.breadcrumbs} />
          <p className={styles.eyebrow}>{route.eyebrow}</p>
          <h1>{route.title}</h1>
        </Container>
      </header>
      <Section>
        <Container size="reading">
          <Card className={styles.notice}>
            <p className={styles.noticeLabel}>콘텐츠 이전 예정</p>
            <h2>경로와 공통 화면 구조가 준비되었습니다.</h2>
            <p>다음 콘텐츠 단계에서 기존 사이트의 검토된 원문과 승인된 사진만 이 영역에 옮깁니다.</p>
            <ButtonLink href="/contact/book" variant="secondary">상담 안내 보기</ButtonLink>
          </Card>
        </Container>
      </Section>
    </main>
  );
}
