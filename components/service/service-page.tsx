import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/ui/container";
import { routes, type RouteKey } from "@/data/routes";

import styles from "./service.module.css";

type Statement = Readonly<{ title: string; body: ReactNode }>;

export function ServicePageHeader({ routeKey }: Readonly<{ routeKey: RouteKey }>) {
  const route = routes[routeKey];
  return <header className={styles.pageHeader}><Container><Breadcrumbs items={route.breadcrumbs} /><div className={styles.headingBlock}><p className={styles.eyebrow}>{route.eyebrow}</p><h1>{route.title}</h1></div></Container></header>;
}

export function PracticeOverview({ routeKey, image, imageAlt, statements, details, imageFirst = false }: Readonly<{ routeKey: RouteKey; image: string; imageAlt: string; statements: readonly Statement[]; details: readonly string[]; imageFirst?: boolean }>) {
  return <><ServicePageHeader routeKey={routeKey} /><main className={styles.main}><Container><div className={`${styles.overview} ${imageFirst ? styles.imageFirst : ""}`}><div className={styles.overviewCopy}>{statements.map((statement) => <section className={styles.statement} key={statement.title}><h2>{statement.title}</h2><p>{statement.body}</p></section>)}</div><ServiceImage src={image} alt={imageAlt} /></div><DetailList items={details} /></Container></main></>;
}

export function ServiceIntro({ children }: Readonly<{ children: ReactNode }>) { return <div className={styles.intro}>{children}</div>; }

export function ServiceSection({ title, paragraphs, image, imageAlt, details, imageFirst = false }: Readonly<{ title: string; paragraphs: readonly ReactNode[]; image: string; imageAlt: string; details?: readonly string[]; imageFirst?: boolean }>) {
  return <section className={styles.serviceSection}><Container><h2 className={styles.sectionTitle}>{title}</h2><div className={`${styles.sectionSplit} ${imageFirst ? styles.imageFirst : ""}`}><div className={styles.sectionCopy}>{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div><ServiceImage src={image} alt={imageAlt} /></div>{details && <DetailList items={details} />}</Container></section>;
}

export function ServiceImage({ src, alt }: Readonly<{ src: string; alt: string }>) { return <div className={styles.mediaColumn}><div className={styles.mediaFrame}><Image src={src} alt={alt} fill sizes="(max-width: 56rem) 100vw, 50vw" /></div></div>; }

export function DetailList({ items }: Readonly<{ items: readonly string[] }>) { return <section className={styles.details}><h2>세부 업무분야</h2><ul role="list">{items.map((item) => <li key={item}>{item}</li>)}</ul></section>; }

export function MedicalSwitchLink({ href, image, children }: Readonly<{ href: string; image: string; children: ReactNode }>) {
  return <Container className={styles.switchContainer}><Link className={styles.switchLink} href={href}><span>다른 의료 업무분야</span><Image src={image} alt="" width={52} height={52} /><strong>{children}</strong><span aria-hidden="true">→</span></Link></Container>;
}

export function MedicalChoiceGrid({ items }: Readonly<{ items: readonly Readonly<{ href: string; image: string; title: string }>[] }>) {
  return <main className={styles.main}><Container className={styles.choiceGrid}>{items.map((item) => <Link className={styles.choiceCard} href={item.href} key={item.href}><div className={styles.choiceImage}><Image src={item.image} alt={item.title} fill sizes="(max-width: 48rem) 100vw, 50vw" /><span>자세히 보기</span></div><h2>{item.title}</h2></Link>)}</Container></main>;
}
