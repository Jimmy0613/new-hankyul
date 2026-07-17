import Link from "next/link";

import { primaryNavigation } from "@/data/navigation";
import { site } from "@/data/site";
import { Container } from "@/components/ui/container";

import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.grid}>
        <div className={styles.office}>
          <strong>{site.name}</strong>
          <address>{site.address}</address>
          <p>대표변호사 {site.representatives} · 광고책임변호사 {site.advertisingCounsel}</p>
          <p>사업자등록번호 {site.businessNumber}</p>
        </div>
        <div><h2>바로가기</h2><ul role="list">{primaryNavigation.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul></div>
        <div><h2>문의</h2><ul role="list"><li><a href={`tel:${site.telephone}`}>{site.telephone}</a></li><li>팩스 {site.fax}</li><li><a href={`mailto:${site.email}`}>{site.email}</a></li></ul></div>
        <div><h2>외부 채널</h2><ul role="list"><li><a href={site.links.blog} target="_blank" rel="noreferrer">한결블로그 <span className="srOnly">(새 창)</span></a></li><li><a href={site.links.naverTalk} target="_blank" rel="noreferrer">네이버 톡톡 <span className="srOnly">(새 창)</span></a></li><li><a href={site.links.kakaoChannel} target="_blank" rel="noreferrer">카카오톡 채널 <span className="srOnly">(새 창)</span></a></li></ul></div>
      </Container>
      <div className={styles.copyright}><Container className={styles.copyrightInner}><p>© 2026 {site.name}. All Rights Reserved.</p><p>Designed by Magnific</p></Container></div>
    </footer>
  );
}
