import type { Metadata } from "next";

import { ContactMap } from "@/components/contact/contact-map";
import { CarIcon, ContactPageHeader, contactStyles as styles, PinIcon } from "@/components/contact/contact-page";
import { Container } from "@/components/ui/container";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "오시는 길",
  description: "인천 미추홀구 학익소로에 위치한 공동법률사무소 한결의 주소와 교통 안내입니다.",
  path: "/contact/directions",
});

export default function Page() {
  return <main id="main-content"><ContactPageHeader routeKey="contactDirections" /><section className={styles.content}><Container className={styles.split}>
    <div className={styles.infoList}>
      <section className={styles.infoCard}><span className={styles.icon}><PinIcon /></span><div><h2>주소</h2><p>인천 미추홀구 학익소로 63, 신동빌딩 5층</p><p>인천지방법원·검찰청 인근</p></div></section>
      <section className={`${styles.infoCard} ${styles.infoCardGold}`}><span className={styles.icon}><CarIcon /></span><div><h2>주차 안내</h2><p>건물 외부 주차장이 협소합니다.</p><p className={styles.parkingNotice}>인근 공영주차장 또는 유료주차장을 이용해 주시기 바랍니다.</p></div></section>
    </div>
    <ContactMap />
  </Container></section></main>;
}
