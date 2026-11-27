"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { PLACEHOLDER_TESTIMONIALS } from "@/content/config";
import { cn } from "@/lib/utils";

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = PLACEHOLDER_TESTIMONIALS.length;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, total]);

  const current = PLACEHOLDER_TESTIMONIALS[index];

  return (
    <div
      className="relative rounded-card border border-sand bg-white p-7 sm:p-10 md:p-12 shadow-teal-rest"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client reflections and placeholders"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand pb-4 mb-7">
        <span className="inline-flex items-center gap-2 rounded-full bg-teal-mist border border-sand px-3.5 py-1 text-xs font-semibold text-teal-primary">
          Verified Reviews Coming Soon
        </span>
        <span className="text-xs font-medium text-muted">
          Placeholder {index + 1} of {total} · No invented testimonials
        </span>
      </div>

      <div className="min-h-[160px] flex flex-col justify-between">
        <div>
          <Quote
            className="h-8 w-8 text-gold mb-4"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <blockquote className="font-serif text-xl sm:text-2xl leading-relaxed text-ink">
            {current.quote}
          </blockquote>
        </div>

        <div className="mt-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-semibold text-sm text-teal-primary">
              {current.roleLabel}
            </p>
            <p className="text-xs text-muted mt-0.5">{current.context}</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose testimonial slide">
              {PLACEHOLDER_TESTIMONIALS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-2.5 rounded-full transition-all",
                    i === index
                      ? "w-7 bg-teal-primary"
                      : "w-2.5 bg-sand hover:bg-teal-primary/40"
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-2 ml-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-sand text-ink hover:border-teal-primary hover:bg-teal-mist transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-sand text-ink hover:border-teal-primary hover:bg-teal-mist transition-colors"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
