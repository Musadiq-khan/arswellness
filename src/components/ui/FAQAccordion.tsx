"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FAQItem } from "@/content/faqs";

interface FAQAccordionProps {
  items: FAQItem[];
  temp?: "warm" | "cool";
}

export function FAQAccordion({ items, temp = "warm" }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div
      className={cn(
        "divide-y border-y",
        temp === "cool"
          ? "divide-teal-line border-teal-line"
          : "divide-sand border-sand"
      )}
    >
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const btnId = `faq-btn-${item.id}`;

        return (
          <div key={item.id} className="py-1">
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className={cn(
                  "flex w-full items-center justify-between gap-4 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg px-2 -mx-2",
                  temp === "cool"
                    ? "text-ivory hover:text-gold-light"
                    : "text-ink hover:text-teal-primary"
                )}
              >
                <span className="font-serif text-lg md:text-xl font-medium leading-snug">
                  {item.question}
                </span>
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-transform duration-200",
                    temp === "cool"
                      ? "border-gold/50 text-gold"
                      : "border-sand bg-ivory text-teal-primary",
                    isOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                >
                  {isOpen ? (
                    <Minus className="h-4 w-4" strokeWidth={1.75} />
                  ) : (
                    <Plus className="h-4 w-4" strokeWidth={1.75} />
                  )}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className={cn(
                "overflow-hidden transition-all duration-300",
                isOpen ? "pb-5 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <p
                className={cn(
                  "text-[15px] md:text-base leading-relaxed max-w-measure",
                  temp === "cool" ? "text-section-muted" : "text-muted"
                )}
              >
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
