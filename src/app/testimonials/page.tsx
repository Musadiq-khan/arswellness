import React from "react";
import { Quote } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";
import { PLACEHOLDER_TESTIMONIALS } from "@/content/config";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Callout } from "@/components/ui/Callout";
import { TestimonialSubmissionForm } from "@/components/forms/TestimonialSubmissionForm";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = buildPageMetadata({
  title: "Testimonials & Reflections | ARS Wellness Center",
  description:
    "Verified, consented reviews and reflections from students, parents and partner educators (placeholder state until client submissions are approved).",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  const schema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Testimonials", path: "/testimonials" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageHeader
        temp="warm"
        breadcrumbs={[{ label: "Testimonials" }]}
        eyebrow="Verified Reviews Policy"
        title={
          <>
            Reflections from families &amp;{" "}
            <em className="italic text-turquoise-deep">institutions</em>
          </>
        }
        standfirst="Only verified, consented reviews are published. We never invent quotes, star ratings or client outcomes."
      />

      <SectionWrapper temp="warm" surface="ivory">
        <Callout title="Verified Reviews Coming Soon" className="mb-10">
          The cards below are clearly marked editable slots reserved for real
          reviews approved by parents, students and institutional partners.
        </Callout>

        <div className="grid gap-6 md:grid-cols-3">
          {PLACEHOLDER_TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-card border border-sand bg-white p-7 shadow-teal-rest"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Quote className="h-6 w-6 text-gold" aria-hidden="true" />
                  <span className="rounded-full bg-teal-mist border border-sand px-3 py-0.5 text-[11px] font-medium text-teal-primary">
                    Placeholder Slot
                  </span>
                </div>
                <blockquote className="font-serif text-lg text-ink leading-relaxed">
                  {item.quote}
                </blockquote>
              </div>
              <div className="mt-6 border-t border-sand pt-4">
                <p className="text-sm font-semibold text-teal-primary">
                  {item.roleLabel}
                </p>
                <p className="text-xs text-muted mt-0.5">{item.context}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper temp="warm" surface="parchment">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Moderated Submission"
              title="Share your experience"
              lead="If you have worked with Saba Tasneem Ali as a student, parent or school partner, you may submit a reflection for moderated publication."
            />
          </div>
          <div className="lg:col-span-7 rounded-card border border-sand bg-ivory p-6 sm:p-8 shadow-teal-rest">
            <TestimonialSubmissionForm />
          </div>
        </div>
      </SectionWrapper>

      <CTABand />
    </>
  );
}
