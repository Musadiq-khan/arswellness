import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { KnowledgeHubDirectory } from "@/components/sections/KnowledgeHubDirectory";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = buildPageMetadata({
  title: "Knowledge Hub – Career & Wellbeing Guides | ARS",
  description:
    "Articles and parent-student guides on Class 10 stream selection, Class 12 courses, psychometric assessments, overseas study and wellbeing.",
  path: "/knowledge-hub",
});

export default function KnowledgeHubPage() {
  const schema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Knowledge Hub", path: "/knowledge-hub" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageHeader
        temp="warm"
        breadcrumbs={[{ label: "Knowledge Hub" }]}
        eyebrow="Articles & Perspectives"
        title={
          <>
            The ARS <em className="italic text-turquoise-deep">Knowledge</em>{" "}
            Hub
          </>
        }
        standfirst="Practical, psychology-grounded reading for students, parents and educators—written without hype or fabricated claims."
      />

      <SectionWrapper temp="warm" surface="ivory">
        <KnowledgeHubDirectory />
      </SectionWrapper>

      <CTABand />
    </>
  );
}
