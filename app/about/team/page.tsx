import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { AboutPageHeader } from "@/components/about/about-page-header";
import styles from "@/components/about/about.module.css";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { members } from "@/data/members";
import { routes } from "@/data/routes";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({ title: "구성원 소개", path: "/about/team" });

export default function Page() {
  const route = routes.aboutTeam;
  return (
    <main id="main-content">
      <AboutPageHeader {...route} />
      <Section className={styles.teamSection}>
        <Container>
          <div className={styles.teamGrid}>
            {members.map((member) => (
              <Link className={styles.memberCard} href={`/about/team/${member.id}`} key={member.id}>
                <div className={styles.memberImage}>
                  <Image src={member.image} alt={`${member.name} ${member.role}`} fill sizes="(max-width: 36rem) 100vw, (max-width: 68rem) 45vw, 25vw" />
                </div>
                <div className={styles.memberInfo}>
                  <p className={styles.memberRole}>{member.role}</p>
                  <h2>{member.name}</h2>
                  <p className={styles.memberEnglish}>{member.engName}</p>
                  <ul className={styles.memberSummary} role="list">{member.summary.map((item) => <li key={item}>{item}</li>)}</ul>
                  <span className={styles.memberMore}>자세히 보기 →</span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
