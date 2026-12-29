import Image from "next/image";

import { social } from "@/data/social";
import { site } from "@/data/site";
import styles from "./header.module.css";

const links = [
  { name: "유튜브", href: social.youtubeUrl, file: "yt_icon_red_digital.png" },
  { name: "인스타그램", href: social.instagramUrl, file: "instagram-gradient-96.png" },
  { name: "블로그", href: site.links.blog, file: "naver-blog.png" },
];

export function SocialLinks({ mobile = false }: { mobile?: boolean }) {
  if (!mobile) return <>{links.slice(0, 2).map(link =>
    <a key={link.name} className={styles.blogLink} href={link.href} target="_blank" rel="noopener noreferrer">{link.name}<span className="srOnly">(새 창)</span></a>
  )}</>;

  return (
    <div className={styles.channels} role="group" aria-label="한결 SNS">
      {links.map(link => (
        <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.name + " (새 창)"}>
          <Image src={`/brand/social/${link.file}`} width={link.name === "유튜브" ? 36 : 22} height={22} alt="" unoptimized />
        </a>
      ))}
    </div>
  );
}

