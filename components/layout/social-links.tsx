"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { social } from "@/data/social";
import { site } from "@/data/site";
import styles from "./header.module.css";

const links = [
  { name: "유튜브", href: social.youtubeUrl, file: "yt_icon_red_digital.png" },
  { name: "인스타그램", href: social.instagramUrl, file: "instagram-gradient-96.png" },
  { name: "블로그", href: site.links.blog, file: "naver-blog.png" },
];

export function SocialLinks({ mobile = false }: { mobile?: boolean }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    function close(event: Event) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, [open]);

  if (!mobile) return <>{links.slice(0, 2).map(link =>
    <a key={link.name} className={styles.blogLink} href={link.href} target="_blank" rel="noopener noreferrer">{link.name}<span className="srOnly">(새 창)</span></a>
  )}</>;

  return <div ref={root} className={styles.channels} data-open={open} onKeyDown={event => {
    if (event.key === "Escape") {
      setOpen(false);
      root.current?.querySelector("button")?.focus();
    }
  }}>
    <div id="mobile-channels" inert={!open}>
      {links.map(link => <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.name + " (새 창)"} onClick={() => setOpen(false)}>
        <Image src={`/brand/social/${link.file}`} width={link.name === "유튜브" ? 36 : 22} height={22} alt="" unoptimized />
      </a>)}
    </div>
    <button type="button" hidden={open} aria-expanded={open} aria-controls="mobile-channels" aria-label="유튜브, 인스타그램, 블로그 열기" onClick={() => {
      setOpen(true);
      requestAnimationFrame(() => root.current?.querySelector("a")?.focus({ preventScroll: true }));
    }} />
  </div>;
}
