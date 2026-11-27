import React from "react";
import { Compass, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getServiceSchema } from "@/lib/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StudioButton } from "@/components/ui/Button";
import { RoadmapIllustration } from "@/components/visuals/RoadmapIllustration";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = buildPageMetadata({
  title: "Career Counselling After Class 10 & 12 | ARS",
  description:
    "Stream, subject and course selection guidance for students and parents, online and in Bengaluru.",
  path: "/career-counselling",
  keywords: [
    "career counselling after Class 10",
    "career counselling after Class 12",
    "stream selection guidance Bangalore",
  ],
});

const TOPICS = [
  {
    id: "career-exploration",
    label: "Career Exploration",
    title: "Structured Career Exploration",
    desc: "Rather than narrowing down prematurely based on hearsay, students investigate how academic subjects connect to real-world roles, work cultures and emerging domains.",
    points: [
      "Exposing learners to broader horizons beyond three conventional stereotypes",
      "Comparing day-to-day realities of professions versus popular media images",
    ],
  },
  {
    id: "career-profiling",
    label: "Career Profiling",
    title: "Holistic Career Profiling",
    desc: "Integrating scholastic performance, co-curricular strengths, personal values and psychometric assessment findings into one coherent learner portrait.",
    points: [
      "Identifying recurring cognitive strengths and learning preferences",
      "Mapping personal motivations alongside family and academic context",
    ],
  },
  {
    id: "stream-selection-class-10",
    label: "Stream Selection (Class 10)",
    title: "Stream Selection After Class 10",
    desc: "Guided clarity across Science, Commerce, Humanities and modern blended streams across CBSE, ICSE, IB, IGCSE and State boards.",
    points: [
      "Balancing board scores with genuine conceptual curiosity and workload tolerance",
      "Avoiding unintended eligibility lock-outs for future university degrees",
    ],
  },
  {
    id: "subject-selection",
    label: "Subject Selection",
    title: "Strategic Subject Combinations",
    desc: "Under flexible curricula and NEP-aligned options, choosing electives thoughtfully—such as Mathematics, Psychology, Economics, Computer Science or Design—shapes university readiness.",
    points: [
      "Checking prerequisite subjects for Indian and overseas university admissions",
      "Designing manageable subject loads that leave room for holistic growth",
    ],
  },
  {
    id: "course-selection-class-12",
    label: "Course Selection (Class 12)",
    title: "Course Selection After Class 12",
    desc: "Moving from broad interests to specific undergraduate degree structures, honours programmes, interdisciplinary majors and entrance roadmaps.",
    points: [
      "Evaluating syllabus depth and pedagogy rather than degree titles alone",
      "Structuring primary, parallel and backup academic options calmly",
    ],
  },
  {
    id: "ug-pg-planning",
    label: "UG & PG Planning",
    title: "Undergraduate & Postgraduate Planning",
    desc: "Support for college students evaluating specialisations, research versus applied masters programmes, gap-year productivity and career alignment.",
    points: [
      "Linking undergraduate electives, internships and projects to postgraduate goals",
      "Evaluating Indian and international masters pathways objectively",
    ],
  },
  {
    id: "emerging-careers",
    label: "Emerging Careers",
    title: "Navigating Emerging & Interdisciplinary Careers",
    desc: "Understanding evolving fields—from behavioural sciences and UX research to sustainability, data analytics, policy and bio-sciences—anchored in strong foundational skills.",
    points: [
      "Separating durable interdisciplinary demand from temporary buzzwords",
      "Building foundational literacy before specialising",
    ],
  },
  {
    id: "career-transitions",
    label: "Career Transitions",
    title: "Thoughtful Career Transitions",
    desc: "Confidential guidance for graduates and early-career young adults re-evaluating fit, burnout or a deliberate pivot.",
    points: [
      "Auditing transferable skills, core work values and realistic transition timelines",
      "Planning bridge learning without impulsive disruption",
    ],
  },
];

export default function CareerCounsellingPage() {
  const schemas = [
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/our-process" },
      { name: "Career Counselling", path: "/career-counselling" },
    ]),
    getServiceSchema({
      name: "Career Counselling & Guidance",
      description:
        "Personalised career exploration, stream selection after Class 10, course selection after Class 12, UG/PG planning and career roadmaps.",
      path: "/career-counselling",
      serviceType: "Career Counselling",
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
          { label: "Career Counselling" },
        ]}
        eyebrow="Personalised Career Guidance"
        title={
          <>
            Clarity at every academic{" "}
            <em className="italic text-turquoise-deep">crossroads</em>
          </>
        }
        standfirst="From Class 10 stream choices and Class 12 course selection to undergraduate, postgraduate and young-adult career planning—grounded in psychology and real-world clarity."
        actions={
          <>
            <StudioButton href="/contact#book" temp="warm" variant="primary" withArrow>
              Book Career Counselling
            </StudioButton>
            <StudioButton href="/psychometric-assessment" temp="warm" variant="outline">
              Add Psychometric Assessment
            </StudioButton>
          </>
        }
      />

      {/* ANCHOR-LINKED CONTENT WITH STICKY SIDE NAV (WARM: Ivory) */}
      <SectionWrapper temp="warm" surface="ivory">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Sticky Side Nav */}
          <aside className="lg:col-span-4">
            <nav
              aria-label="Career Counselling Topics"
              className="lg:sticky lg:top-28 rounded-card border border-sand bg-parchment p-6"
            >
              <p className="eyebrow text-teal-primary mb-4">On This Page</p>
              <ul className="space-y-1.5 text-sm">
                {TOPICS.map((t) => (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      className="block rounded-lg px-3 py-2 font-medium text-ink hover:bg-ivory hover:text-teal-primary transition-colors"
                    >
                      {t.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#personalised-roadmap"
                    className="block rounded-lg px-3 py-2 font-medium text-teal-primary hover:bg-ivory transition-colors"
                  >
                    Personalised Roadmap
                  </a>
                </li>
              </ul>

              <div className="mt-6 border-t border-sand pt-5 space-y-2.5 text-xs">
                <p className="font-semibold text-ink">Related Next Steps</p>
                <Link
                  href="/higher-education"
                  className="flex items-center justify-between text-teal-primary font-medium hover:underline"
                >
                  <span>Higher Education Planning</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/knowledge-hub/how-to-approach-stream-selection-after-class-10"
                  className="flex items-center justify-between text-teal-primary font-medium hover:underline"
                >
                  <span>Read: Stream Selection Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </aside>

          {/* Topic Sections */}
          <div className="lg:col-span-8 space-y-7">
            {TOPICS.map((topic, idx) => (
              <section
                key={topic.id}
                id={topic.id}
                className="scroll-mt-28 rounded-card border border-sand bg-white p-7 sm:p-8 shadow-teal-rest"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-sand bg-teal-mist text-teal-primary">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    0{idx + 1} · {topic.label}
                  </span>
                </div>
                <h2 className="heading-h3 text-ink">{topic.title}</h2>
                <p className="mt-3 text-[15px] md:text-base text-muted leading-relaxed">
                  {topic.desc}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-ink">
                  {topic.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-teal-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            {/* Roadmap Section */}
            <section id="personalised-roadmap" className="scroll-mt-28 pt-4">
              <SectionHeading
                eyebrow="Actionable Output"
                title="Your Personalised Career Roadmap"
                lead="Every counselling engagement concludes with a clear, stage-appropriate plan covering subjects, skill building, entrance timelines and review milestones."
                className="mb-6"
              />
              <RoadmapIllustration />
            </section>
          </div>
        </div>
      </SectionWrapper>

      <CTABand
        primaryLabel="Book Career Counselling"
        primaryHref="/contact#book"
        whatsappContext="Hello Saba, I would like to book Career Counselling at ARS Wellness Center."
      />
    </>
  );
}
