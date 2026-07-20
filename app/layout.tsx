import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { site } from "@/data/site";
import { isIndexingEnabled } from "@/lib/env";
import { DEFAULT_DESCRIPTION, SITE_NAME } from "@/lib/seo/metadata";

import "@/styles/reset.css";
import "@/styles/tokens.css";
import "@/styles/typography.css";
import "@/styles/globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://law-hankyul.com";
const indexingEnabled = isIndexingEnabled();
const faviconUrl = new URL("/favicon.ico", siteUrl).toString();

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
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  icons: {
    icon: [{ url: faviconUrl, type: "image/x-icon" }],
    shortcut: [faviconUrl],
  },
  robots: {
    index: indexingEnabled,
    follow: indexingEnabled,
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
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: site.name,
    url: siteUrl,
    telephone: site.telephone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address,
      addressCountry: "KR",
    },
    sameAs: [site.links.blog],
  };

  return (
    <html lang="ko">
      <body className={paperlogy.variable}>
        <a className="skipLink" href="#main-content">본문 바로가기</a>
        <Header />
        {children}
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
