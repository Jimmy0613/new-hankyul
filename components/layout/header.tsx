import Image from "next/image";
import Link from "next/link";

import { site } from "@/data/site";
import { Container } from "@/components/ui/container";

import { MobileNavigation } from "./mobile-navigation";
import { DesktopNavigation } from "./desktop-navigation";
import { BackToTopButton } from "./back-to-top-button";
import { SocialLinks } from "./social-links";
import styles from "./header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label={`${site.name} 홈`}>
          <Image src="/brand/hankyul-logo-wide.svg" alt={site.name} width={821} height={172} priority />
        </Link>

        <DesktopNavigation />

        <div className={styles.actions}>
          <SocialLinks />
          <a href={site.links.blog} target="_blank" rel="noreferrer" className={styles.blogLink}>한결블로그<span className="srOnly">(새 창)</span></a>
          <Link href="/contact/book" className={styles.bookingLink}>상담예약</Link>
        </div>

        <SocialLinks mobile />
        <MobileNavigation />
      </Container>

      <nav className={styles.mobileQuickActions} aria-label="모바일 빠른 메뉴">
        <a href={site.links.blog} target="_blank" rel="noreferrer">
          한결블로그<span className="srOnly">(새 창)</span>
        </a>
        <Link href="/contact/book">상담예약</Link>
        <BackToTopButton className={styles.mobileTopButton} />
      </nav>

      <BackToTopButton className={styles.desktopTopButton} />
    </header>
  );
}
