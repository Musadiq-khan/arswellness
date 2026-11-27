"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Search, X } from "lucide-react";
import {
  KNOWLEDGE_ARTICLES,
  KNOWLEDGE_CATEGORIES,
  type KnowledgeCategory,
} from "@/content/posts";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 6;

export function KnowledgeHubDirectory() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | KnowledgeCategory
  >("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q) setQuery(q);
  }, []);

  const featured = useMemo(
    () => KNOWLEDGE_ARTICLES.find((a) => a.featured) || KNOWLEDGE_ARTICLES[0],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KNOWLEDGE_ARTICLES.filter((article) => {
      const catOk =
        selectedCategory === "All" || article.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleCategoryChange = (cat: "All" | KnowledgeCategory) => {
    setSelectedCategory(cat);
    setPage(1);
  };

  return (
    <div className="space-y-12">
      {/* Featured Article */}
      {selectedCategory === "All" && !query.trim() && featured && (
        <Link
          href={`/knowledge-hub/${featured.slug}`}
          className="group block rounded-card border border-sand bg-parchment p-7 sm:p-10 shadow-teal-rest transition-all hover:shadow-teal-hover"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="rounded-full bg-teal-primary px-3.5 py-1 text-xs font-semibold text-ivory">
                  Featured Guide
                </span>
                <span className="rounded-full border border-sand bg-ivory px-3 py-1 text-xs font-medium text-teal-primary">
                  {featured.category}
                </span>
                <span className="text-xs text-muted">{featured.readingTime}</span>
              </div>
              <h2 className="heading-h2 text-ink group-hover:text-teal-primary transition-colors">
                {featured.title}
              </h2>
              <p className="mt-4 text-base text-muted leading-relaxed max-w-measure">
                {featured.excerpt}
              </p>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-primary">
                <span>Read featured article</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </div>
            <div className="lg:col-span-4 rounded-card-sm border border-sand bg-ivory p-6">
              <p className="eyebrow text-teal-primary mb-2">Topics Covered</p>
              <div className="flex flex-wrap gap-2">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-sand bg-parchment/70 px-3 py-1 text-xs text-ink"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {featured.isDraft && (
                <p className="mt-4 text-[11px] text-muted">
                  Editorial starter draft — reviewable by Saba Tasneem Ali
                </p>
              )}
            </div>
          </div>
        </Link>
      )}

      {/* Search + Category Filter Bar */}
      <div className="space-y-5">
        <div className="relative max-w-md">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search by topic, class stage or tag…"
            aria-label="Search Knowledge Hub articles"
            className="w-full rounded-full border-[1.5px] border-sand bg-white py-3 pl-11 pr-10 text-sm text-ink placeholder:text-muted/70 focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setPage(1);
              }}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter articles by category"
        >
          {(["All", ...KNOWLEDGE_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-colors",
                  active
                    ? "border-teal-primary bg-teal-primary text-ivory"
                    : "border-sand bg-white text-ink hover:border-teal-primary hover:text-teal-primary"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Article Grid */}
      {paginated.length === 0 ? (
        <div className="rounded-card border border-sand bg-parchment p-10 text-center">
          <p className="font-serif text-xl text-ink">
            No matching articles found.
          </p>
          <p className="mt-2 text-sm text-muted">
            Try clearing your search or choosing another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
              setPage(1);
            }}
            className="mt-5 rounded-full bg-teal-primary px-6 py-2.5 text-sm font-semibold text-ivory"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {paginated.map((article) => (
            <Link
              key={article.slug}
              href={`/knowledge-hub/${article.slug}`}
              className="group flex flex-col justify-between rounded-card border border-sand bg-white p-7 shadow-teal-rest transition-all duration-300 hover:-translate-y-1 hover:shadow-teal-hover"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-teal-mist border border-sand px-3 py-1 font-semibold text-teal-primary">
                    {article.category}
                  </span>
                  <span className="text-muted">{article.readingTime}</span>
                </div>
                <h3 className="heading-h3 mt-5 text-ink group-hover:text-teal-primary transition-colors">
                  {article.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted line-clamp-3">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-sand pt-4 text-sm font-semibold text-teal-primary">
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Read guide
                </span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Knowledge Hub pagination"
          className="flex items-center justify-center gap-2 pt-4"
        >
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPage(p)}
              aria-current={p === safePage ? "page" : undefined}
              className={cn(
                "h-10 w-10 rounded-full border text-sm font-semibold transition-colors",
                p === safePage
                  ? "border-teal-primary bg-teal-primary text-ivory"
                  : "border-sand bg-white text-ink hover:border-teal-primary"
              )}
            >
              {p}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
