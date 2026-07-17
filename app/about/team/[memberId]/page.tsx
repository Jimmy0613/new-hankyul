import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AboutPageHeader } from "@/components/about/about-page-header";
import styles from "@/components/about/about.module.css";
import { SplitLayout } from "@/components/about/split-layout";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { getMember, members } from "@/data/members";
import { createPageMetadata } from "@/lib/seo/metadata";

type MemberPageProps = Readonly<{ params: Promise<{ memberId: string }> }>;

export function generateStaticParams() { return members.map((member) => ({ memberId: member.id })); }

export async function generateMetadata({ params }: MemberPageProps): Promise<Metadata> {
  const { memberId } = await params;
  const member = getMember(memberId);
  if (!member) return {};
  return createPageMetadata({
    title: `${member.name} ${member.role}`,
    description: member.description[0],
    path: `/about/team/${member.id}`,
  });
}

function CredentialList({ items, cases = false }: { items: readonly string[]; cases?: boolean }) {
  return <ul className={[styles.credentialList, cases && styles.casesList].filter(Boolean).join(" ")} role="list">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export default async function Page({ params }: MemberPageProps) {
  const { memberId } = await params;
  const member = getMember(memberId);
  if (!member) notFound();
  const otherMember = members.find((item) => item.id !== member.id)!;
  return (
    <main id="main-content">
      <AboutPageHeader eyebrow="OUR PROFESSIONAL" title={`${member.name} ${member.role}`} breadcrumbs={[{ label: "한결 소개", href: "/about/hello" }, { label: "구성원 소개", href: "/about/team" }, { label: member.name }]} />
      <Section className={styles.contentSection}>
        <Container>
          <SplitLayout image={member.image} imageAlt={`${member.name} ${member.role}`} portrait priority objectPosition="center top">
            <p className={styles.profileRole}>{member.role}</p>
            <p className={styles.profileName}>{member.name}<small>{member.engName}</small></p>
            <ul className={styles.profileSummary} role="list">{member.summary.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className={styles.profileDescription}>{member.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </SplitLayout>
        </Container>
      </Section>
      <Section className={styles.credentialsSection}>
        <Container>
          <div className={styles.credentialsHeading}><p>EXPERIENCE &amp; PRACTICE</p><h2>전문성과 경험</h2></div>
          <div className={styles.credentialsGrid}>
            <section className={styles.credentialCard}><h3>학력</h3><CredentialList items={member.education} /></section>
            <section className={styles.credentialCard}><h3>경력</h3><CredentialList items={member.experience} /></section>
            <section className={[styles.credentialCard, styles.credentialCardWide].join(" ")}><h3>외부활동</h3><CredentialList items={member.activities} cases /></section>
            <section className={[styles.credentialCard, styles.credentialCardWide].join(" ")}><h3>업무사례</h3><CredentialList items={member.cases} cases /></section>
          </div>
          <Link className={styles.otherMember} href={`/about/team/${otherMember.id}`}><span>다른 구성원 보기</span><strong>{otherMember.name} {otherMember.role} →</strong></Link>
        </Container>
      </Section>
    </main>
  );
}
