"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Compass, Search } from "lucide-react";
import { StudioButton } from "@/components/ui/Button";

export default function NotFoundPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(
      trimmed
        ? `/knowledge-hub?q=${encodeURIComponent(trimmed)}`
        : "/knowledge-hub"
    );
  };

  return (
    <section
      data-temp="warm"
      data-surface="ivory"
      className="section-pad bg-ivory"
    >
      <div className="mx-auto max-w-2xl px-5 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-sand bg-teal-mist text-teal-primary">
          <Compass className="h-9 w-9" strokeWidth={1.5} aria-hidden="true" />
        </div>
        <p className="eyebrow text-teal-primary">Page Not Found · 404</p>
        <h1 className="heading-display text-ink mt-3">
          Let&apos;s help you find your{" "}
          <em className="italic text-turquoise-deep">direction</em>
        </h1>
        <p className="mt-4 text-base text-muted">
          The page you looked for may have moved or does not exist. Search our
          Knowledge Hub or visit one of the popular sections below.
        </p>

        <form
          onSubmit={handleSearch}
          className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles & guides…"
              aria-label="Search Knowledge Hub"
              className="w-full rounded-full border-[1.5px] border-sand bg-white py-3 pl-11 pr-4 text-sm text-ink focus:border-teal-primary focus:outline-none"
            />
          </div>
          <StudioButton type="submit" temp="warm" variant="primary">
            Search
          </StudioButton>
        </form>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 text-left">
          {[
            { label: "Home", href: "/" },
            { label: "Psychometric Assessment", href: "/psychometric-assessment" },
            { label: "Schools & Colleges", href: "/schools-colleges" },
            { label: "Book a Consultation", href: "/contact#book" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between rounded-card-sm border border-sand bg-white px-5 py-4 text-sm font-semibold text-ink hover:border-teal-primary hover:text-teal-primary shadow-teal-rest"
            >
              <span>{item.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
