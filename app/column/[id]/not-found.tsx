import Link from "next/link";
import { AboutPageHeader } from "@/components/about/about-page-header";
import { Container } from "@/components/ui/container";
import styles from "@/components/column/column.module.css";

export default function ColumnNotFound() {
  return (
    <main id="main-content">
      <AboutPageHeader
        eyebrow="INSIGHTS"
        title="한결칼럼"
        breadcrumbs={[{ label: "한결칼럼", href: "/column" }]}
      />
      <section className={styles.detailSection}>
        <Container>
          <div className={styles.notFoundCard}>
            <h2>칼럼을 찾을 수 없습니다.</h2>
            <p>삭제되었거나 아직 공개되지 않은 칼럼일 수 있습니다.</p>
            <Link href="/column">칼럼 목록으로</Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
