import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getFAQSchema } from "@/lib/schema";
import { FAQS, type FAQItem } from "@/content/faqs";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = buildPageMetadata({
  title: "Frequently Asked Questions | ARS Wellness Center",
  description:
    "Answers about psychometric assessments, career counselling stages, higher education guidance scope, school programmes and booking at ARS Wellness Center.",
  path: "/faq",
});

const CATEGORY_ORDER: FAQItem["category"][] = [
  "About ARS",
  "Psychometric Assessments",
  "Career Counselling",
  "Higher Education",
  "Parents & Students",
  "Schools & Colleges",
  "Booking & Fees",
];

export default function FAQPage() {
  const schemas = [
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "FAQ", path: "/faq" },
    ]),
    getFAQSchema(FAQS),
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
        breadcrumbs={[{ label: "FAQ" }]}
        eyebrow="Clarity Before You Book"
        title={
          <>
            Frequently Asked{" "}
            <em className="italic text-turquoise-deep">Questions</em>
          </>
        }
        standfirst="Grouped answers on how ARS Wellness Center approaches psychometric testing, student counselling, overseas guidance boundaries and institutional partnerships."
      />

      <SectionWrapper temp="warm" surface="ivory">
        <div className="max-w-4xl mx-auto space-y-12">
          {CATEGORY_ORDER.map((category) => {
            const items = FAQS.filter((f) => f.category === category);
            if (items.length === 0) return null;
            return (
              <section key={category}>
                <p className="eyebrow text-teal-primary mb-3">{category}</p>
                <FAQAccordion items={items} temp="warm" />
              </section>
            );
          })}
        </div>
      </SectionWrapper>

      <CTABand />
    </>
  );
}
