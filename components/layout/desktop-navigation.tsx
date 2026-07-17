"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";

import { primaryNavigation } from "@/data/navigation";

import styles from "./header.module.css";

export function DesktopNavigation() {
  const navigationRef = useRef<HTMLElement>(null);

  const closeAll = useCallback((except?: HTMLDetailsElement) => {
    navigationRef.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((details) => {
      if (details !== except) details.open = false;
    });
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !navigationRef.current?.contains(event.target)) {
        closeAll();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      const activeDetails = document.activeElement?.closest("details");
      closeAll();
      activeDetails?.querySelector<HTMLElement>("summary")?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeAll]);

  return (
    <nav ref={navigationRef} className={styles.desktopNav} aria-label="주 메뉴">
      <ul role="list">
        {primaryNavigation.map((item) => (
          <li key={item.href}>
            {item.children ? (
              <details
                className={styles.dropdown}
                name="desktop-navigation"
                onToggle={(event) => {
                  if (event.currentTarget.open) closeAll(event.currentTarget);
                }}
              >
                <summary>{item.label}<span aria-hidden="true" /></summary>
                <ul role="list">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link href={child.href} onClick={() => closeAll()}>{child.label}</Link>
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <Link className={styles.navLink} href={item.href} onClick={() => closeAll()}>{item.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
