import type { Metadata } from "next";

export const SITE_NAME = "공동법률사무소 한결";
export const DEFAULT_DESCRIPTION =
  "공동법률사무소 한결은 의료분쟁, 학교폭력, 형사, 민사, 가사 및 노무 사건을 함께합니다.";

type PageMetadataOptions = Readonly<{
  title: string;
  path: `/${string}` | "/";
  description?: string;
  absoluteTitle?: boolean;
}>;

export function createPageMetadata({
  title,
  path,
  description = DEFAULT_DESCRIPTION,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title: socialTitle,
      description,
      siteName: SITE_NAME,
      locale: "ko_KR",
    },
    twitter: {
      card: "summary",
      title: socialTitle,
      description,
    },
  };
}
