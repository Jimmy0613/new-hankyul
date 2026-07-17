"use client";

import styles from "./status.module.css";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className={styles.page}>
      <p className={styles.kicker}>오류가 발생했습니다</p>
      <h1>페이지를 불러오지 못했습니다.</h1>
      <p>잠시 후 다시 시도해 주세요.</p>
      <button className={styles.action} type="button" onClick={reset}>
        다시 시도
      </button>
    </main>
  );
}
