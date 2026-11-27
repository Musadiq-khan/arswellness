import React from "react";
import { CheckCircle2, FileText, Globe, Plane, Search } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getServiceSchema } from "@/lib/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StudioButton } from "@/components/ui/Button";
import { Callout } from "@/components/ui/Callout";
import { HigherEdTabs } from "@/components/sections/HigherEdTabs";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = buildPageMetadata({
  title: "Overseas Education Consultant in Bangalore | ARS",
  description:
    "Plan your higher education in India or abroad: course and university shortlisting, SOP and CV guidance, application support.",
  path: "/higher-education",
  keywords: [
    "overseas education consultant Bangalore",
    "higher education planning India and abroad",
    "SOP CV guidance students",
  ],
});

const SUPPORT_PILLARS = [
  {
    icon: Search,
    title: "University & Course Shortlisting",
    desc: "Fit-first research comparing curriculum structure, pedagogy, specialisation depth and post-study career relevance across India and overseas.",
  },
  {
    icon: CheckCircle2,
    title: "Eligibility & Application Guidance",
    desc: "Understanding subject prerequisites, academic transcripts, standardised test timelines and structured application checklists.",
  },
  {
    icon: FileText,
    title: "SOP, Essay & Academic CV Guidance",
    desc: "Reflective brainstorming and editorial feedback so students articulate their genuine intellectual journey in their own authentic voice.",
  },
  {
    icon: Globe,
    title: "Scholarship Information",
    desc: "Guidance on researching merit, need-based and institutional scholarships published directly by universities and foundations.",
  },
  {
    icon: Plane,
    title: "Visa Guidance & Pre-Departure Support",
    desc: "Orientation on transition readiness, cultural adaptation, study skills and independent living before departure.",
  },
];

export default function HigherEducationPage() {
  const schemas = [
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/our-process" },
      { name: "Higher Education", path: "/higher-education" },
    ]),
    getServiceSchema({
      name: "Higher Education Planning – India & Abroad",
      description:
        "Unbiased higher-education guidance covering Indian and international shortlisting, eligibility awareness, SOP/CV guidance and pre-departure preparation.",
      path: "/higher-education",
      serviceType: "Higher Education & Overseas Education Counselling",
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
          { label: "Services", href: "/our-process" },
          { label: "Higher Education – India & Abroad" },
        ]}
        eyebrow="Global & Indian Pathways"
        title={
          <>
            Higher education built around{" "}
            <em className="italic text-turquoise-deep">authentic</em> fit
          </>
        }
        standfirst="Thoughtful undergraduate and postgraduate planning across India and international destinations—prioritising curriculum fit, student readiness and transparent guidance."
        actions={
          <StudioButton href="/contact#book" temp="warm" variant="primary" withArrow>
            Book Higher-Ed Consultation
          </StudioButton>
        }
      />

      {/* INDIA VS ABROAD TABBED EXPLORATION (WARM: Ivory) */}
      <SectionWrapper temp="warm" surface="ivory">
        <SectionHeading
          eyebrow="Explore Pathways"
          title="Compare Indian & international routes"
          lead="Switch between Indian higher education and international study exploration."
          className="mb-8"
        />
        <HigherEdTabs />

        <Callout
          variant="caution"
          title="Scope of Overseas Education Guidance (Important Notice)"
          className="mt-10"
        >
          ARS Wellness Center provides educational counselling, course
          exploration, shortlisting, SOP/CV coaching and transition guidance.
          Any legal, immigration, formal visa-filing, financial advisory or
          licensed admissions-representation services requiring authorised or
          regulated professionals are carried out exclusively by those third
          parties.
        </Callout>
      </SectionWrapper>

      {/* APPLICATION SUPPORT PILLARS (WARM: Parchment) */}
      <SectionWrapper temp="warm" surface="parchment">
        <SectionHeading
          eyebrow="How We Support Applicants"
          title={
            <>
              From shortlisting to{" "}
              <em className="italic text-turquoise-deep">pre-departure</em>{" "}
              readiness
            </>
          }
          className="mb-12"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SUPPORT_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-card border border-sand bg-ivory p-7 shadow-teal-rest"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-sand bg-teal-mist text-teal-primary mb-5">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h2 className="heading-h3 text-ink">{pillar.title}</h2>
                <p className="mt-2.5 text-[15px] text-muted leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </SectionWrapper>

      <CTABand
        primaryLabel="Plan Your Higher Education"
        primaryHref="/contact#book"
        whatsappContext="Hello Saba, I would like to enquire about Higher Education guidance (India / Abroad)."
      />
    </>
  );
}
