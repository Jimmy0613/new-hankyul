import styles from "./status.module.css";

export default function Loading() {
  return (
    <main className={styles.page} aria-live="polite" aria-busy="true">
      <p className={styles.kicker}>잠시만 기다려 주세요</p>
      <h1>페이지를 준비하고 있습니다.</h1>
    </main>
  );
}
