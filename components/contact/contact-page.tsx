import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/ui/container";
import { routes, type RouteKey } from "@/data/routes";

import styles from "./contact.module.css";

export function ContactPageHeader({ routeKey }: Readonly<{ routeKey: RouteKey }>) {
  const route = routes[routeKey];
  return <header className={styles.pageHeader}><Container><Breadcrumbs items={route.breadcrumbs} /><div className={styles.headingBlock}><p className={styles.eyebrow}>{route.eyebrow}</p><h1>{route.title}</h1></div></Container></header>;
}

export function PinIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>; }
export function CarIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 17-1 2v2h2v-2h12v2h2v-2l-1-2-2-7H7l-2 7Z"/><path d="M5 17h14M7 10l1-4h8l1 4"/><circle cx="7.5" cy="15" r="1"/><circle cx="16.5" cy="15" r="1"/></svg>; }
export function PhoneIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c1 .3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9Z"/></svg>; }

export { styles as contactStyles };
