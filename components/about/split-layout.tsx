import Image from "next/image";
import type { ReactNode } from "react";

import styles from "./about.module.css";

type SplitLayoutProps = Readonly<{
  image: string;
  imageAlt: string;
  children: ReactNode;
  reverse?: boolean;
  portrait?: boolean;
  priority?: boolean;
  objectPosition?: string;
}>;

export function SplitLayout({ image, imageAlt, children, reverse = false, portrait = false, priority = false, objectPosition }: SplitLayoutProps) {
  const classes = [styles.split, reverse && styles.splitReverse, portrait && styles.splitPortrait].filter(Boolean).join(" ");
  return (
    <div className={classes}>
      <div className={styles.mediaColumn}>
        <div className={styles.mediaFrame}>
          <Image src={image} alt={imageAlt} fill priority={priority} sizes={portrait ? "(max-width: 56rem) 100vw, 38vw" : "(max-width: 56rem) 100vw, 48vw"} style={{ objectPosition }} />
        </div>
      </div>
      <div className={styles.copyColumn}>{children}</div>
    </div>
  );
}
