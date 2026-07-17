import Link from "next/link";

import styles from "./status.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <p className={styles.kicker}>404</p>
      <h1>요청하신 페이지를 찾을 수 없습니다.</h1>
      <p>주소가 변경되었거나 페이지가 존재하지 않을 수 있습니다.</p>
      <Link className={styles.action} href="/">
        홈으로 돌아가기
      </Link>
    </main>
  );
}
