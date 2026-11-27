import React from "react";
import {
  Building2,
  CheckCircle2,
  Download,
  GraduationCap,
  Layers,
  Users,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getFAQSchema, getServiceSchema } from "@/lib/schema";
import { SCHOOL_PROGRAMMES } from "@/content/config";
import { FAQS } from "@/content/faqs";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StudioButton } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { InstitutionalForm } from "@/components/forms/InstitutionalForm";
import { CTABand } from "@/components/ui/CTABand";
import { Callout } from "@/components/ui/Callout";

export const metadata = buildPageMetadata({
  title: "School Career Guidance Programmes | ARS Wellness",
  description:
    "Customised career guidance, psychometric testing and wellbeing programmes for schools and colleges (Classes VIII–XII).",
  path: "/schools-colleges",
  keywords: [
    "school career guidance programmes",
    "college career counselling workshops Bangalore",
    "psychometric testing for schools",
  ],
});

const AUDIENCE_TILES = [
  {
    role: "Principals & Heads of School",
    desc: "Structured, NEP-aligned career frameworks that reflect academic seriousness and care for every learner.",
  },
  {
    role: "School & Trust Management",
    desc: "Consistent year-round delivery with transparent institutional reporting and zero vendor lock-in.",
  },
  {
    role: "College & PU Management",
    desc: "Degree-to-career alignment, higher-education clarity and employability readiness for young adults.",
  },
  {
    role: "Academic Coordinators",
    desc: "Term-aligned schedules integrating seamlessly around board internals, practicals and calendar events.",
  },
  {
    role: "School Counsellors",
    desc: "Specialist psychometric assessment batteries and career-industry insights augmenting in-house pastoral care.",
  },
  {
    role: "Parent Bodies (PTA)",
    desc: "Calm, psychologist-led town halls bridging parent aspirations with adolescent developmental realities.",
  },
];

const DELIVERY_FORMATS = [
  {
    format: "On-Campus Delivery",
    bestFor: "Interactive student workshops, psychometric days & PTA seminars",
    structure: "Bengaluru & invited outstation campuses",
  },
  {
    format: "Live Online Sessions",
    bestFor: "Parent orientations, higher-ed briefings & cohort report debriefs",
    structure: "Interactive video sessions with structured Q&A",
  },
  {
    format: "Hybrid Model",
    bestFor: "Online psychometric testing paired with on-campus interpretation clinics",
    structure: "Flexible multi-week academic integration",
  },
  {
    format: "Single Focused Workshop",
    bestFor: "Class X stream selection, board stress readiness or life skills",
    structure: "Standalone half-day or session-based engagement",
  },
  {
    format: "Annual Institutional Partnership",
    bestFor: "Progressive Classes VIII–XII roadmap across the academic year",
    structure: "Multi-stage curriculum, testing & follow-up reporting",
  },
];

export default function SchoolsCollegesPage() {
  const schoolFaqs = FAQS.filter(
    (f) => f.category === "Schools & Colleges" || f.category === "About ARS"
  );

  const schemas = [
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Schools & Colleges", path: "/schools-colleges" },
    ]),
    getServiceSchema({
      name: "School & College Career Guidance Programmes",
      description:
        "Customised career guidance, psychometric mapping, life skills and wellbeing programmes for schools and colleges.",
      path: "/schools-colleges",
      serviceType: "Educational & Institutional Career Guidance",
    }),
    getFAQSchema(schoolFaqs),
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

      {/* COOL HERO */}
      <PageHeader
        temp="cool"
        breadcrumbs={[{ label: "Schools & Colleges" }]}
        eyebrow="Institutional Partnerships · B2B"
        title={
          <>
            Your external career guidance and{" "}
            <em className="italic text-gold">student-development</em> partner
          </>
        }
        standfirst="Comprehensive, customisable career education, scientific psychometric mapping, parent engagement and wellbeing programmes for schools, junior colleges and higher-education institutions."
        actions={
          <>
            <StudioButton href="#proposal" temp="cool" variant="primary" withArrow>
              Request a Proposal
            </StudioButton>
            <StudioButton
              href="/downloads/ARS-School-College-Programme-Overview.pdf"
              external
              temp="cool"
              variant="outline"
            >
              <Download className="h-4 w-4 text-gold" aria-hidden="true" />
              Download Programme Overview (Placeholder PDF)
            </StudioButton>
          </>
        }
        rightSlot={
          <div className="rounded-card border border-gold/35 bg-teal-primary/40 p-7 text-ivory shadow-cool-rest">
            <p className="eyebrow text-gold-light mb-3">Ideal For</p>
            <ul className="space-y-3 text-sm text-section-muted">
              {[
                "CBSE, ICSE, IB, IGCSE & State Board Schools (Classes VIII–XII)",
                "Pre-University (PU) & Junior Colleges",
                "Undergraduate & Degree Colleges",
                "Parent-Teacher Associations (PTA)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      {/* WHO WE PARTNER WITH (WARM: Ivory) */}
      <SectionWrapper temp="warm" surface="ivory">
        <SectionHeading
          eyebrow="Stakeholders We Serve"
          title={
            <>
              Built for academic <em className="italic text-turquoise-deep">leadership</em>{" "}
              and pastoral teams
            </>
          }
          lead="Every institutional partnership respects school culture, academic calendars and student privacy."
          className="mb-12"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCE_TILES.map((tile) => (
            <div
              key={tile.role}
              className="rounded-card border border-sand bg-white p-7 shadow-teal-rest"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-sand bg-teal-mist text-teal-primary mb-5">
                <Users className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h2 className="heading-h3 text-ink">{tile.role}</h2>
              <p className="mt-2.5 text-[15px] text-muted leading-relaxed">
                {tile.desc}
              </p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* PROGRAMME ARCHITECTURE (WARM: Parchment) */}
      <SectionWrapper temp="warm" surface="parchment">
        <SectionHeading
          eyebrow="Programme Architecture"
          title={
            <>
              Six modular pillars from{" "}
              <em className="italic text-turquoise-deep">Class VIII to College</em>
            </>
          }
          lead="Select standalone workshops or combine modules into a coherent annual calendar."
          className="mb-12"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {SCHOOL_PROGRAMMES.map((prog, i) => (
            <article
              key={prog.id}
              className="rounded-card border border-sand bg-ivory p-7 sm:p-8 shadow-teal-rest"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-serif text-xl text-teal-primary font-medium">
                  0{i + 1}
                </span>
                <span className="rounded-full bg-teal-mist border border-sand px-3 py-1 text-xs font-medium text-teal-primary">
                  {prog.audience}
                </span>
              </div>
              <h3 className="heading-h3 text-ink">{prog.title}</h3>
              <p className="mt-3 text-[15px] text-muted leading-relaxed">
                {prog.objective}
              </p>
              <p className="mt-4 border-t border-sand pt-3 text-xs font-medium text-ink">
                <span className="text-teal-primary font-semibold">Format: </span>
                {prog.format}
              </p>
            </article>
          ))}
        </div>
      </SectionWrapper>

      {/* DELIVERY FORMATS & ENGAGEMENT FLOW (WARM: Ivory) */}
      <SectionWrapper temp="warm" surface="ivory">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Delivery Formats"
              title="Flexible delivery around your academic calendar"
              className="mb-8"
            />
            <div className="overflow-hidden rounded-card border border-sand bg-white shadow-teal-rest">
              <div className="divide-y divide-sand">
                {DELIVERY_FORMATS.map((row) => (
                  <div
                    key={row.format}
                    className="grid gap-2 p-5 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="sm:col-span-4 font-serif text-base font-medium text-ink">
                      {row.format}
                    </div>
                    <div className="sm:col-span-5 text-sm text-muted">
                      {row.bestFor}
                    </div>
                    <div className="sm:col-span-3 text-xs font-semibold text-teal-primary sm:text-right">
                      {row.structure}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Engagement Flow"
              title="How partnerships begin"
              className="mb-8"
            />
            <ol className="space-y-4">
              {[
                {
                  t: "1. Institutional Enquiry",
                  d: "Share grade levels, cohort size and preferred academic window.",
                },
                {
                  t: "2. Needs Discussion",
                  d: "Consultation with the Principal, Coordinator or School Counsellor.",
                },
                {
                  t: "3. Customised Proposal",
                  d: "Tailored module plan, schedule and transparent fee proposal.",
                },
                {
                  t: "4. Delivery & Facilitation",
                  d: "Workshops, testing cohorts and parent orientations delivered seamlessly.",
                },
                {
                  t: "5. Follow-Up & Report-Back",
                  d: "Structured cohort insights and next-step recommendations.",
                },
              ].map((step) => (
                <li
                  key={step.t}
                  className="rounded-card-sm border border-sand bg-parchment/75 p-4"
                >
                  <p className="font-serif text-base font-medium text-ink">
                    {step.t}
                  </p>
                  <p className="mt-1 text-sm text-muted">{step.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Deliverables & Customisation Note (marked editable) */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-card border border-sand bg-white p-7 shadow-teal-rest">
            <div className="flex items-center gap-3 mb-4">
              <Layers className="h-5 w-5 text-teal-primary" aria-hidden="true" />
              <h3 className="heading-h3 text-ink">What Your Institution Can Expect</h3>
            </div>
            <ul className="space-y-2.5 text-sm text-muted">
              <li>• Age-appropriate session decks and student reflection worksheets</li>
              <li>• Individualised psychometric profile reports (where assessment module is selected)</li>
              <li>• Cohort-level summary insights for academic leadership [confirm exact deliverables]</li>
              <li>• Parent takeaway notes for stream and higher-education clarity</li>
            </ul>
          </div>

          <div className="rounded-card border border-sand bg-white p-7 shadow-teal-rest">
            <div className="flex items-center gap-3 mb-4">
              <GraduationCap className="h-5 w-5 text-teal-primary" aria-hidden="true" />
              <h3 className="heading-h3 text-ink">Customised to Your Board &amp; Culture</h3>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              Whether your institution follows CBSE, ICSE, IB, IGCSE or State PU
              structures, sessions reference relevant subject combinations,
              interdisciplinary pathways and realistic entrance landscapes.
            </p>
            <Callout title="Brochure Placeholder Note" className="mt-4">
              The downloadable Programme Overview PDF in{" "}
              <code className="font-mono text-xs">/public/downloads/</code> is a
              labelled placeholder—replace with your final designed institutional
              brochure before launch.
            </Callout>
          </div>
        </div>
      </SectionWrapper>

      {/* PROPOSAL FORM (COOL BAND + WARM FORM CARD) */}
      <SectionWrapper id="proposal" temp="cool" surface="midnight">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              temp="cool"
              eyebrow="Request a Proposal"
              title={
                <>
                  Design a programme for your{" "}
                  <em className="italic text-gold">students</em>
                </>
              }
              lead="Share your institution's grades, cohort size and goals. Saba Tasneem Ali will follow up to schedule an exploratory leadership call."
            />
            <div className="mt-8 rounded-card-sm border border-teal-line bg-teal-primary/35 p-6 text-sm text-section-muted space-y-3">
              <div className="flex items-center gap-2.5 text-ivory font-semibold">
                <Building2 className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Direct Institutional Desk</span>
              </div>
              <p>Phone / WhatsApp: +91 93411 44416</p>
              <p>Email: arswellnesscenter@gmail.com</p>
              <p>Location: Bengaluru (On-campus &amp; Online across India)</p>
            </div>
          </div>

          <div
            data-temp="warm"
            className="lg:col-span-7 rounded-card border border-sand bg-ivory p-6 sm:p-9 text-ink shadow-cool-rest"
          >
            <h2 className="heading-h3 text-ink mb-2">
              Institutional Proposal Request
            </h2>
            <p className="text-sm text-muted mb-6">
              For Principals, Academic Coordinators, School Counsellors and PTAs.
            </p>
            <InstitutionalForm />
          </div>
        </div>
      </SectionWrapper>

      {/* ADMINISTRATOR FAQ (WARM: Parchment) */}
      <SectionWrapper temp="warm" surface="parchment">
        <SectionHeading
          eyebrow="Administrator FAQ"
          title="Questions from school & college teams"
          className="mb-10"
        />
        <FAQAccordion items={schoolFaqs} temp="warm" />
      </SectionWrapper>

      <CTABand
        primaryLabel="Book a Leadership Call"
        primaryHref="/contact#proposal"
        whatsappContext="Hello Saba, I am an educator/administrator reaching out regarding School & College Career Guidance Programmes."
      />
    </>
  );
}
