import type { Metadata } from "next";
import { SITE_CONFIG } from "@/content/config";

interface BuildMetaInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = "website",
  publishedTime,
}: BuildMetaInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_CONFIG.siteUrl.replace(/\/$/, "")}${
    normalizedPath === "/" ? "/" : `${normalizedPath.replace(/\/$/, "")}/`
  }`;

  return {
    title,
    description,
    keywords: [
      "career counsellor in Bangalore",
      "psychometric career assessment",
      "career guidance for students",
      "ARS Wellness Center",
      "Saba Tasneem Ali",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: "en_IN",
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: `${SITE_CONFIG.siteUrl.replace(/\/$/, "")}/images/og-ars-wellness.svg`,
          width: 1200,
          height: 630,
          alt: `${title} — ${SITE_CONFIG.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_CONFIG.siteUrl.replace(/\/$/, "")}/images/og-ars-wellness.svg`],
    },
  };
}
