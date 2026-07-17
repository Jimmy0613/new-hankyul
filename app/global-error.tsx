"use client";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <html lang="ko">
      <body>
        <main
          style={{
            display: "grid",
            minHeight: "100vh",
            placeItems: "center",
            padding: "24px",
            fontFamily: "system-ui, sans-serif",
            textAlign: "center",
          }}
        >
          <div>
            <h1>사이트를 불러오지 못했습니다.</h1>
            <p>잠시 후 다시 시도해 주세요.</p>
            <button type="button" onClick={reset}>
              다시 시도
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
