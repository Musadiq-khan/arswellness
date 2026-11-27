import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/content/config";
import { KNOWLEDGE_ARTICLES } from "@/content/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    "/",
    "/about/",
    "/founder/",
    "/psychometric-assessment/",
    "/career-counselling/",
    "/higher-education/",
    "/student-parent-services/",
    "/schools-colleges/",
    "/our-process/",
    "/testimonials/",
    "/knowledge-hub/",
    "/contact/",
    "/faq/",
    "/privacy-policy/",
    "/terms/",
    "/cancellation-refund-policy/",
    "/disclaimer/",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "/" || route === "/knowledge-hub/" ? "weekly" : "monthly",
    priority: route === "/" ? 1.0 : route === "/schools-colleges/" ? 0.9 : 0.8,
  }));

  const articleEntries: MetadataRoute.Sitemap = KNOWLEDGE_ARTICLES.map((post) => ({
    url: `${baseUrl}/knowledge-hub/${post.slug}/`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...articleEntries];
}
