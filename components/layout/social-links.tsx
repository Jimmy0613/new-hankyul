import Image from "next/image";
import { officialSocialUrl, social } from "@/data/social";
import styles from "./header.module.css";

export function SocialLinks({ mobile = false }: { mobile?: boolean }) {
  const links = [
    { href: officialSocialUrl(social.youtubeUrl, "youtube"), name: "유튜브", icon: "youtube", file: "yt_icon_red_digital.png", width: 32 },
    { href: officialSocialUrl(social.instagramUrl, "instagram"), name: "인스타그램", icon: "instagram", file: "instagram-gradient-96.png", width: 24 },
  ].filter((link) => link.href);
  if (!links.length) return null;
  return <div className={mobile ? styles.mobileSocial : styles.socialLinks} role="group" aria-label="한결 SNS 팔로우">
    {links.map((link) => <a key={link.icon} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`한결 ${link.name} (새 창)`}>
      <Image src={`/brand/social/${link.file}`} alt="" width={link.width} height={24} unoptimized />
    </a>)}
  </div>;
}
