import type { Metadata } from "next";
import Image from "next/image";

import { ContactPageHeader, contactStyles as styles, PhoneIcon } from "@/components/contact/contact-page";
import { Container } from "@/components/ui/container";
import { site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "상담예약",
  description: "공동법률사무소 한결의 전화, 네이버 톡톡, 카카오톡 상담 안내입니다.",
  path: "/contact/book",
});

export default function Page() {
  return <main id="main-content"><ContactPageHeader routeKey="contactBook" /><section className={styles.content}><Container className={styles.split}>
    <div>
      <div className={styles.channelList}>
        <a className={styles.channelCard} href={site.links.naverTalk} target="_blank" rel="noopener noreferrer"><Image src="/images/contact/naver_box.jpg" alt="네이버" width={48} height={48} /><strong>네이버 톡톡 상담하기</strong><span aria-hidden="true">→</span><span className="srOnly">(새 창)</span></a>
        <a className={styles.channelCard} href={site.links.kakaoChannel} target="_blank" rel="noopener noreferrer"><Image src="/images/contact/kakao_box.png" alt="카카오" width={48} height={48} /><strong>카카오톡 채널 상담하기</strong><span aria-hidden="true">→</span><span className="srOnly">(새 창)</span></a>
        <a className={styles.channelCard} href={`tel:${site.telephone}`}><span className={`${styles.icon} ${styles.phoneIcon}`}><PhoneIcon /></span><strong>전화문의 {site.telephone}</strong><span aria-hidden="true">→</span></a>
      </div>
      <ul className={styles.noticeList} role="list"><li>법률 상담은 예약제로 운영됩니다.</li><li>대표변호사 2인이 직접 상담합니다.</li></ul>
    </div>
    <div className={styles.bookImage}><Image src="/images/contact/book.png" alt="상담 안내" fill sizes="(max-width: 56rem) 100vw, 50vw" /></div>
  </Container></section></main>;
}
