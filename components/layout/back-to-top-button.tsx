"use client";

import { useEffect, useState } from "react";

type BackToTopButtonProps = Readonly<{
  className: string;
}>;

export function BackToTopButton({ className }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 400);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  const moveToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      className={className}
      onClick={moveToTop}
      aria-label="페이지 맨 위로 이동"
      title="맨 위로"
      hidden={!visible}
    >
      <span aria-hidden="true">↑</span>
    </button>
  );
}
