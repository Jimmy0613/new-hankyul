import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

import "@/styles/reset.css";
import "@/styles/tokens.css";
import "@/styles/typography.css";
import "@/styles/globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://law-hankyul.com";

const paperlogy = localFont({
  src: [
    { path: "../assets/fonts/Paperlogy-5Medium.ttf", weight: "500", style: "normal" },
    { path: "../assets/fonts/Paperlogy-6SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../assets/fonts/Paperlogy-7Bold.ttf", weight: "700", style: "normal" },
    { path: "../assets/fonts/Paperlogy-8ExtraBold.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-paperlogy",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "공동법률사무소 한결",
    template: "%s | 공동법률사무소 한결",
  },
  description:
    "공동법률사무소 한결은 의료분쟁, 학교폭력, 형사, 민사, 가사 및 노무 사건을 함께합니다.",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#081f1b",
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ko">
      <body className={paperlogy.variable}>
        <a className="skipLink" href="#main-content">본문 바로가기</a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
