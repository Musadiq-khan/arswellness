import React from "react";
import { CheckCircle2, Compass, Heart, Layers, Sparkles } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getFAQSchema, getServiceSchema } from "@/lib/schema";
import { FAQS } from "@/content/faqs";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StudioButton } from "@/components/ui/Button";
import { Callout } from "@/components/ui/Callout";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { CTABand } from "@/components/ui/CTABand";
import { PsychometricRadar } from "@/components/visuals/PsychometricRadar";

export const metadata = buildPageMetadata({
  title: "Psychometric Career Assessment in Bangalore | ARS",
  description:
    "Understand your aptitude, interests and work values with structured psychometric assessment and one-to-one report interpretation.",
  path: "/psychometric-assessment",
  keywords: [
    "psychometric career assessment Bangalore",
    "aptitude test for students",
    "psychometric career profiling India",
  ],
});

const DIMENSIONS = [
  {
    title: "Aptitude",
    subtitle: "Natural Cognitive Strengths",
    desc: "Examines how you process verbal, numerical, spatial and abstract reasoning tasks—highlighting where learning flows naturally and where extra scaffolding helps.",
    icon: Sparkles,
  },
  {
    title: "Interests",
    subtitle: "Sustained Curiosity Patterns",
    desc: "Maps the problem domains, themes and activities that genuinely hold your attention over time, distinguishing authentic curiosity from passing trends.",
    icon: Compass,
  },
  {
    title: "Personality",
    subtitle: "Work Style & Emotional Rhythm",
    desc: "Observes preferences around collaboration, structure, analytical depth, communication style and how you respond to academic pressure.",
    icon: Heart,
  },
  {
    title: "Work Values",
    subtitle: "Long-Term Motivators",
    desc: "Clarifies what makes work meaningful to you—such as creative autonomy, stability, social impact, intellectual challenge or leadership.",
    icon: Layers,
  },
];

const PROCEDURE_STEPS = [
  {
    step: "01",
    title: "Stage & Battery Selection",
    desc: "A brief intake ensures the assessment tool matches the learner's exact grade or career stage (Class 8–10, Class 11–12, undergraduate or young adult).",
  },
  {
    step: "02",
    title: "Guided Administration",
    desc: "Completed calmly online or in a structured environment with clear instructions—typically 60–90 minutes without trick questions.",
  },
  {
    step: "03",
    title: "Multi-Dimensional Scoring",
    desc: "Responses are compiled across aptitude, interest clusters, personality traits and work values into a structured profile.",
  },
  {
    step: "04",
    title: "One-to-One Report Interpretation",
    desc: "Saba Tasneem Ali conducts a dedicated 60-minute debrief with the student and parents—explaining nuances rather than handing over raw scores.",
  },
  {
    step: "05",
    title: "Personalised Recommendations",
    desc: "Insights translate into shortlisted streams, subject combinations, undergraduate degrees or career clusters aligned with realistic next steps.",
  },
];

export default function PsychometricAssessmentPage() {
  const psychFaqs = FAQS.filter(
    (f) => f.category === "Psychometric Assessments" || f.id === "home-2"
  );

  const schemas = [
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Psychometric Assessment", path: "/psychometric-assessment" },
    ]),
    getServiceSchema({
      name: "Psychometric Career Assessment & Report Interpretation",
      description:
        "Age-appropriate psychometric assessments evaluating aptitude, personality, interests and work values with psychologist-led debriefing.",
      path: "/psychometric-assessment",
      serviceType: "Psychometric Career Assessment",
    }),
    getFAQSchema(psychFaqs),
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
        breadcrumbs={[
          { label: "Services", href: "/our-process" },
          { label: "Psychometric Assessment" },
        ]}
        eyebrow="Scientific Career Profiling"
        title={
          <>
            Structured clarity across{" "}
            <em className="italic text-gold">aptitude,</em> personality &amp; values
          </>
        }
        standfirst="Evidence-based, age-appropriate psychometric assessments paired with empathetic one-to-one psychologist interpretation—for students from Class VIII onward, undergraduates and young adults."
        actions={
          <>
            <StudioButton href="/contact#book" temp="cool" variant="primary" withArrow>
              Book an Assessment
            </StudioButton>
            <StudioButton href="/career-counselling" temp="cool" variant="outline">
              See Career Counselling
            </StudioButton>
          </>
        }
        rightSlot={<PsychometricRadar />}
      />

      {/* WHAT IT IS & WHY IT MATTERS (WARM: Ivory) */}
      <SectionWrapper temp="warm" surface="ivory">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="What It Is"
              title="An objective mirror—not a rigid label"
            />
            <p className="mt-5 text-base text-muted leading-relaxed">
              Academic marks alone often hide how a student actually thinks, what
              sustains their curiosity and which environments drain them. A
              psychometric career assessment uses standardised psychological
              instruments to map patterns across multiple dimensions simultaneously.
            </p>
            <p className="mt-4 text-base text-muted leading-relaxed">
              Unlike generic online quizzes, assessments at ARS Wellness Center are
              selected by developmental stage and always paired with human
              interpretation by a Counselling Psychologist.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-card border border-sand bg-parchment p-8">
              <p className="eyebrow text-teal-primary mb-3">Why It Matters</p>
              <ul className="space-y-3.5 text-[15px] text-ink">
                {[
                  "Reduces guesswork before critical Class 10 stream and Class 12 course decisions",
                  "Uncovers latent cognitive strengths that traditional school exams rarely test",
                  "Creates neutral, evidence-based common ground between students and parents",
                  "Identifies both thriving career clusters and potential study-habit blind spots",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 text-teal-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Callout
          title="Responsible Use of Psychometric Assessments"
          className="mt-10"
        >
          Assessments inform decisions—they do not predict or guarantee a career
          outcome. Results represent one structured input alongside scholastic
          performance, personal motivation, socioeconomic context and ongoing
          counselling dialogue. Every tool is age-appropriate and professionally
          interpreted.
        </Callout>
      </SectionWrapper>

      {/* FOUR DIMENSIONS EVALUATED (WARM: Parchment) */}
      <SectionWrapper temp="warm" surface="parchment">
        <SectionHeading
          eyebrow="What Is Evaluated"
          title={
            <>
              Four pillars of{" "}
              <em className="italic text-turquoise-deep">career</em> profiling
            </>
          }
          className="mb-12"
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {DIMENSIONS.map((dim) => {
            const Icon = dim.icon;
            return (
              <div
                key={dim.title}
                className="rounded-card border border-sand bg-ivory p-8 shadow-teal-rest"
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-sand bg-teal-mist text-teal-primary">
                    <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="heading-h3 text-ink">{dim.title}</h2>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-primary">
                      {dim.subtitle}
                    </p>
                  </div>
                </div>
                <p className="text-[15px] text-muted leading-relaxed">
                  {dim.desc}
                </p>
              </div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ASSESSMENT PROCEDURE IN 5 STEPS + ILLUSTRATIVE REPORT OUTLINE (WARM: Ivory) */}
      <SectionWrapper temp="warm" surface="ivory">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Assessment Procedure"
              title="Five calm steps from intake to roadmap"
              className="mb-8"
            />
            <ol className="space-y-4">
              {PROCEDURE_STEPS.map((s) => (
                <li
                  key={s.step}
                  className="flex gap-4 rounded-card-sm border border-sand bg-white p-5 shadow-teal-rest"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold bg-ivory font-serif text-base font-medium text-teal-primary">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-ink">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-card border border-sand bg-parchment p-7 sm:p-8 sticky top-28">
              <span className="eyebrow text-teal-primary">
                Illustrative Report Outline
              </span>
              <h3 className="heading-h3 text-ink mt-2">
                What Your Debrief Covers
              </h3>
              <p className="mt-2 text-xs text-muted">
                Generic structural outline only—no real client data is shown.
              </p>

              <ul className="mt-6 space-y-3 text-sm">
                {[
                  {
                    sec: "Section A · Aptitude Profile",
                    note: "Verbal, numerical, abstract, spatial & reasoning balance",
                  },
                  {
                    sec: "Section B · Interest & Theme Clusters",
                    note: "Primary curiosity domains and learning environments",
                  },
                  {
                    sec: "Section C · Personality & Work Style",
                    note: "Collaboration, structure, focus & stress patterns",
                  },
                  {
                    sec: "Section D · Work Values Alignment",
                    note: "Intrinsic motivators shaping long-term satisfaction",
                  },
                  {
                    sec: "Section E · Stream / Degree Recommendations",
                    note: "Prioritised career pathways + subject/entrance checklist",
                  },
                ].map((row) => (
                  <li
                    key={row.sec}
                    className="rounded-xl border border-sand bg-ivory p-3.5"
                  >
                    <p className="font-semibold text-teal-primary">{row.sec}</p>
                    <p className="mt-0.5 text-xs text-muted">{row.note}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <StudioButton
                  href="/contact#book"
                  temp="warm"
                  variant="primary"
                  withArrow
                  className="w-full"
                >
                  Schedule Assessment &amp; Debrief
                </StudioButton>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* FAQ (WARM: Parchment) */}
      <SectionWrapper temp="warm" surface="parchment">
        <SectionHeading
          eyebrow="Assessment FAQ"
          title="Common questions about psychometric profiling"
          className="mb-10"
        />
        <FAQAccordion items={psychFaqs} temp="warm" />
      </SectionWrapper>

      <CTABand
        primaryLabel="Book Assessment Consultation"
        primaryHref="/contact#book"
        whatsappContext="Hello Saba, I would like to book a Psychometric Career Assessment at ARS Wellness Center."
      />
    </>
  );
}
