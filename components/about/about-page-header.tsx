import { Breadcrumbs, type BreadcrumbItem } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/ui/container";

import styles from "./about.module.css";

type AboutPageHeaderProps = Readonly<{
  eyebrow: string;
  title: string;
  breadcrumbs: readonly BreadcrumbItem[];
}>;

export function AboutPageHeader({ eyebrow, title, breadcrumbs }: AboutPageHeaderProps) {
  return (
    <header className={styles.pageHeader}>
      <Container>
        <Breadcrumbs items={breadcrumbs} />
        <div className={styles.headingBlock}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1>{title}</h1>
        </div>
      </Container>
    </header>
  );
}
