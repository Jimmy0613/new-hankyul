"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { primaryNavigation } from "@/data/navigation";

import styles from "./header.module.css";

const mobileFloatingRoutes = new Set(["/contact/book"]);

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className={styles.mobileNav}>
      <button ref={triggerRef} type="button" className={styles.menuButton} aria-expanded={isOpen} aria-controls="mobile-menu" onClick={() => setIsOpen(true)}>
        <span className="srOnly">메뉴 열기</span><span aria-hidden="true" className={styles.menuIcon} />
      </button>
      {isOpen && (
        <div className={styles.mobileLayer} role="dialog" aria-modal="true" aria-label="모바일 메뉴">
          <button type="button" className={styles.backdrop} aria-label="메뉴 닫기" onClick={() => setIsOpen(false)} />
          <nav id="mobile-menu" className={styles.mobilePanel} aria-label="모바일 주 메뉴">
            <div className={styles.mobileHead}>
              <strong>전체 메뉴</strong>
              <button ref={closeRef} type="button" className={styles.closeButton} onClick={() => { setIsOpen(false); triggerRef.current?.focus(); }}><span aria-hidden="true">×</span><span className="srOnly">메뉴 닫기</span></button>
            </div>
            <ul role="list" className={styles.mobileList}>
              {primaryNavigation.map((item) => (
                <li key={item.href}>
                  <Link className={styles.mobileTopLink} href={item.href} onClick={() => setIsOpen(false)}>{item.label}</Link>
                  {item.children && (
                    <ul role="list" className={styles.mobileSubList}>
                      {item.children
                        .filter((child) => !mobileFloatingRoutes.has(child.href))
                        .map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} onClick={() => setIsOpen(false)}>{child.label}</Link>
                          </li>
                        ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}
