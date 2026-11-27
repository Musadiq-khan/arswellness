import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, UserCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { getArticleSchema, getBreadcrumbSchema } from "@/lib/schema";
import { FOUNDER_INFO } from "@/content/config";
import {
  getArticleBySlug,
  getRelatedArticles,
  KNOWLEDGE_ARTICLES,
} from "@/content/posts";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { StudioButton } from "@/components/ui/Button";
import { Callout } from "@/components/ui/Callout";
import { ArticleShareBar } from "@/components/sections/ArticleShareBar";
import { CTABand } from "@/components/ui/CTABand";

export function generateStaticParams() {
  return KNOWLEDGE_ARTICLES.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return buildPageMetadata({
    title: `${article.title} | ARS Knowledge Hub`,
    description: article.excerpt,
    path: `/knowledge-hub/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt,
    keywords: article.tags,
  });
}

export default async function KnowledgeArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article.slug, article.category, 3);
  const schemas = [
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Knowledge Hub", path: "/knowledge-hub" },
      { name: article.title, path: `/knowledge-hub/${article.slug}` },
    ]),
    getArticleSchema({
      title: article.title,
      description: article.excerpt,
      slug: article.slug,
      publishedAt: article.publishedAt,
      category: article.category,
    }),
  ];

  return (
    <>
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      <PageHeader
        temp="warm"
        breadcrumbs={[
          { label: "Knowledge Hub", href: "/knowledge-hub" },
          { label: article.category },
        ]}
        eyebrow={`${article.category} · ${article.readingTime}`}
        title={article.title}
        standfirst={article.excerpt}
      />

      <SectionWrapper temp="warm" surface="ivory">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Sticky TOC Sidebar */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-6">
              <div className="rounded-card border border-sand bg-parchment p-6">
                <p className="eyebrow text-teal-primary mb-3">In This Guide</p>
                <ul className="space-y-2 text-sm">
                  {article.sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="block rounded-lg px-2.5 py-1.5 font-medium text-ink hover:bg-ivory hover:text-teal-primary transition-colors"
                      >
                        {sec.heading}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-sand pt-4">
                  <StudioButton
                    href={article.relatedService.href}
                    temp="warm"
                    variant="outline"
                    withArrow
                    className="w-full min-h-[44px] text-xs"
                  >
                    {article.relatedService.label}
                  </StudioButton>
                </div>
              </div>

              <Link
                href="/knowledge-hub"
                className="inline-flex items-center gap-2 text-sm font-semibold text-teal-primary hover:underline"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Knowledge Hub
              </Link>
            </div>
          </aside>

          {/* Article Body */}
          <article className="lg:col-span-8 max-w-measure">
            {article.isDraft && (
              <Callout
                title="Editorial Starter Draft"
                className="mb-8"
              >
                This starter guide is marked as a draft for review and sign-off
                by Saba Tasneem Ali before final launch.
              </Callout>
            )}

            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-sand pb-5">
              <div className="text-xs text-muted">
                <span>Published {article.publishedAt}</span>
                <span className="mx-2">·</span>
                <span>{article.readingTime}</span>
              </div>
              <ArticleShareBar title={article.title} slug={article.slug} />
            </div>

            <div className="space-y-10">
              {article.sections.map((sec) => (
                <section key={sec.id} id={sec.id} className="scroll-mt-28">
                  <h2 className="heading-h2 text-ink mb-4">{sec.heading}</h2>
                  <div className="space-y-4 text-base md:text-[17px] leading-[1.75] text-ink/90">
                    {sec.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {/* Tags */}
            <div className="mt-10 flex flex-wrap gap-2 border-t border-sand pt-6">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-sand bg-parchment px-3.5 py-1 text-xs font-medium text-ink"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Author Box */}
            <div className="mt-10 rounded-card border border-sand bg-parchment p-7">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-sand bg-teal-primary text-ivory">
                  <UserCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="eyebrow text-teal-primary">Written By</p>
                  <h3 className="heading-h3 text-ink mt-1">
                    {FOUNDER_INFO.name}
                  </h3>
                  <p className="text-xs font-semibold text-teal-primary mt-0.5">
                    {FOUNDER_INFO.shortTitle} · {FOUNDER_INFO.experienceDisplay} Years
                  </p>
                  <p className="mt-2.5 text-sm text-muted leading-relaxed">
                    {FOUNDER_INFO.bioSummary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link
                      href="/founder"
                      className="text-sm font-semibold text-teal-primary hover:underline"
                    >
                      View full profile →
                    </Link>
                    <Link
                      href="/contact#book"
                      className="text-sm font-semibold text-ink hover:text-teal-primary hover:underline"
                    >
                      Book a consultation →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </SectionWrapper>

      {/* Related Articles */}
      <SectionWrapper temp="warm" surface="parchment">
        <h2 className="heading-h2 text-ink mb-8">Continue Reading</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {related.map((post) => (
            <Link
              key={post.slug}
              href={`/knowledge-hub/${post.slug}`}
              className="group rounded-card border border-sand bg-ivory p-6 shadow-teal-rest hover:-translate-y-1 hover:shadow-teal-hover transition-all"
            >
              <span className="text-xs font-semibold text-teal-primary">
                {post.category}
              </span>
              <h3 className="heading-h3 text-ink mt-2 group-hover:text-teal-primary">
                {post.title}
              </h3>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-primary">
                <span>Read article</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </p>
            </Link>
          ))}
        </div>
      </SectionWrapper>

      <CTABand />
    </>
  );
}
