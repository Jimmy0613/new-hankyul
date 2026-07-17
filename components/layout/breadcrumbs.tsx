import Link from "next/link";

import styles from "./breadcrumbs.module.css";

export type BreadcrumbItem = Readonly<{ label: string; href?: string }>;

export function Breadcrumbs({ items }: { items: readonly BreadcrumbItem[] }) {
  return (
    <nav aria-label="현재 위치" className={styles.breadcrumbs}>
      <ol role="list">
        <li><Link href="/">홈</Link></li>
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`}>
              <span aria-hidden="true" className={styles.separator}>/</span>
              {item.href && !isCurrent ? <Link href={item.href}>{item.label}</Link> : <span aria-current={isCurrent ? "page" : undefined}>{item.label}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
