import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { StepTimeline } from "@/components/ui/StepTimeline";
import { StudioButton } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = buildPageMetadata({
  title: "Our 7-Step Career Guidance Process | ARS Wellness Center",
  description:
    "How ARS Wellness Center guides students from initial consultation and psychometric assessment to interpretation and a personalised career roadmap.",
  path: "/our-process",
});

export default function OurProcessPage() {
  const schema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Our Process", path: "/our-process" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageHeader
        temp="warm"
        breadcrumbs={[{ label: "Our Process" }]}
        eyebrow="Structured Methodology"
        title={
          <>
            Seven calm steps to{" "}
            <em className="italic text-turquoise-deep">lasting</em> clarity
          </>
        }
        standfirst="Each phase builds thoughtfully on the previous one—combining human listening, scientific psychometric profiling and actionable milestone planning."
        actions={
          <StudioButton href="/contact#book" temp="warm" variant="primary" withArrow>
            Begin Step 01
          </StudioButton>
        }
      />

      <SectionWrapper temp="warm" surface="ivory">
        <div className="max-w-4xl mx-auto">
          <p className="mb-8 text-xs font-medium text-muted">
            Note: Typical session durations shown below are editable
            placeholders—exact timings are confirmed when booking your stage.
          </p>
          <StepTimeline compact={false} temp="warm" />
        </div>
      </SectionWrapper>

      <CTABand
        primaryLabel="Schedule Step 01 Consultation"
        primaryHref="/contact#book"
      />
    </>
  );
}
