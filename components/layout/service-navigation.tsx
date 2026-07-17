"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { serviceNavigation } from "@/data/navigation";
import { Container } from "@/components/ui/container";

import styles from "./service-navigation.module.css";

export function ServiceNavigation() {
  const pathname = usePathname();
  const currentSection = pathname.split("/").slice(0, 3).join("/");
  const otherServices = serviceNavigation.filter((item) => item.href !== currentSection);

  return <nav aria-label="다른 업무분야" className={styles.nav}><Container><h2>다른 업무분야</h2><ul role="list">{otherServices.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul></Container></nav>;
}
