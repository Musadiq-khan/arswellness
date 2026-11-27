"use client";

import React, { useState } from "react";
import { CheckCircle2, Globe, Landmark } from "lucide-react";
import { cn } from "@/lib/utils";

const INDIA_PATHWAYS = [
  {
    title: "Central, State & Private Interdisciplinary Universities",
    detail:
      "Mapping honours degrees, major-minor liberal studies, psychology, management, design, law, economics and STEM ecosystems.",
  },
  {
    title: "Entrance & Eligibility Mapping",
    detail:
      "Clarifying subject prerequisites and realistic preparation timelines across national, state and institutional entrance windows.",
  },
  {
    title: "Balanced Application Shortlisting",
    detail:
      "Structuring aspirational, well-matched and foundational university choices based on academic trajectory and interests.",
  },
  {
    title: "Portfolio, Statement & Interview Readiness",
    detail:
      "Guiding authentic personal statements, academic CVs and holistic interview reflection without ghostwriting.",
  },
];

const COUNTRY_EXPLORATION = [
  {
    country: "United Kingdom",
    note: "Exploration of focused 3-year honours degrees, UCAS personal-statement clarity and foundation options.",
  },
  {
    country: "United States",
    note: "Exploration of holistic 4-year liberal arts and research university models, essays and activity profiles.",
  },
  {
    country: "Canada",
    note: "Exploration of co-op integrated undergraduate degrees, applied sciences and interdisciplinary pathways.",
  },
  {
    country: "Australia",
    note: "Exploration of Group of Eight and applied universities across health, STEM, business and design.",
  },
  {
    country: "Germany",
    note: "Exploration of research-oriented STEM and English/German-taught pathways (highlighting language and prep needs).",
  },
  {
    country: "Ireland & UAE",
    note: "Exploration of English-medium European and regional international campuses aligned with global industry hubs.",
  },
];

export function HigherEdTabs() {
  const [tab, setTab] = useState<"india" | "abroad">("india");

  return (
    <div>
      <div
        role="tablist"
        aria-label="Higher Education Pathways"
        className="inline-flex rounded-full border border-sand bg-parchment p-1.5 mb-8"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "india"}
          onClick={() => setTab("india")}
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors",
            tab === "india"
              ? "bg-teal-primary text-ivory shadow-teal-rest"
              : "text-ink hover:text-teal-primary"
          )}
        >
          <Landmark className="h-4 w-4" aria-hidden="true" />
          <span>India Pathways</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === "abroad"}
          onClick={() => setTab("abroad")}
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors",
            tab === "abroad"
              ? "bg-teal-primary text-ivory shadow-teal-rest"
              : "text-ink hover:text-teal-primary"
          )}
        >
          <Globe className="h-4 w-4" aria-hidden="true" />
          <span>Abroad Exploration</span>
        </button>
      </div>

      {tab === "india" ? (
        <div role="tabpanel" className="grid gap-6 md:grid-cols-2">
          {INDIA_PATHWAYS.map((item) => (
            <div
              key={item.title}
              className="rounded-card border border-sand bg-white p-7 shadow-teal-rest"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="h-5 w-5 text-teal-primary shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="heading-h3 text-ink">{item.title}</h3>
                  <p className="mt-2.5 text-[15px] text-muted leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div role="tabpanel" className="space-y-6">
          <p className="text-sm text-muted max-w-measure">
            Country cards below represent neutral academic exploration only—ARS
            Wellness Center maintains unbiased counselling and makes no claims of
            preferential university commissions or guaranteed admissions.
          </p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COUNTRY_EXPLORATION.map((c) => (
              <div
                key={c.country}
                className="rounded-card border border-sand bg-white p-6 shadow-teal-rest"
              >
                <span className="eyebrow text-teal-primary">Exploration</span>
                <h3 className="heading-h3 text-ink mt-1">{c.country}</h3>
                <p className="mt-2.5 text-sm text-muted leading-relaxed">
                  {c.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
