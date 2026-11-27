import React from "react";
import { BookOpen, HeartHandshake, ShieldAlert, Sparkles, Users } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getServiceSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/content/config";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StudioButton } from "@/components/ui/Button";
import { Callout } from "@/components/ui/Callout";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = buildPageMetadata({
  title: "Student & Parent Counselling in Bangalore | ARS",
  description:
    "Academic, emotional and exam-stress guidance plus parent workshops in Bengaluru and online with Saba Tasneem Ali.",
  path: "/student-parent-services",
  keywords: [
    "student counselling Bangalore",
    "exam stress management students",
    "parent guidance workshops",
  ],
});

const STUDENT_PILLARS = [
  {
    icon: BookOpen,
    title: "Academic Counselling & Study Habits",
    desc: "Structured routines for attention management, time planning, procrastination patterns and realistic goal setting.",
  },
  {
    icon: Sparkles,
    title: "Examination Stress Management",
    desc: "Practical cognitive and emotional tools for board-exam pressure, performance anxiety, sleep hygiene and calm recall.",
  },
  {
    icon: HeartHandshake,
    title: "Personal & Emotional Wellbeing",
    desc: "A warm, confidential space to navigate self-doubt, peer comparison, confidence building and major school-to-college transitions.",
  },
];

export default function StudentParentServicesPage() {
  const schemas = [
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/our-process" },
      { name: "Student & Parent Services", path: "/student-parent-services" },
    ]),
    getServiceSchema({
      name: "Student & Parent Counselling Services",
      description:
        "Academic counselling, emotional wellbeing, examination stress management, life skills and parent guidance workshops.",
      path: "/student-parent-services",
      serviceType: "Educational & Wellbeing Counselling",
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
          { label: "Student & Parent Services" },
        ]}
        eyebrow="Wellbeing & Family Guidance"
        title={
          <>
            Calm support for{" "}
            <em className="italic text-turquoise-deep">students</em> and the
            families beside them
          </>
        }
        standfirst="Because career clarity only thrives when a young person's academic confidence, emotional balance and home dialogue are well supported."
        actions={
          <StudioButton href="/contact#book" temp="warm" variant="primary" withArrow>
            Book a Wellbeing Consultation
          </StudioButton>
        }
      />

      {/* STUDENT COUNSELLING & EXAM TOOLKIT (WARM: Ivory) */}
      <SectionWrapper temp="warm" surface="ivory">
        <SectionHeading
          eyebrow="For Students"
          title="Personal, academic & emotional wellbeing"
          lead="Guided by a Counselling Psychologist with 19+ years of experience supporting adolescents and young adults."
          className="mb-12"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {STUDENT_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-card border border-sand bg-white p-7 shadow-teal-rest"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-sand bg-teal-mist text-teal-primary mb-5">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h2 className="heading-h3 text-ink">{item.title}</h2>
                <p className="mt-2.5 text-[15px] text-muted leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Exam-stress toolkit overview */}
        <div className="mt-12 rounded-card border border-sand bg-parchment p-8 md:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="eyebrow text-teal-primary mb-2">
                Student Development &amp; Life Skills
              </p>
              <h2 className="heading-h2 text-ink">
                Exam-Stress &amp; Resilience Toolkit
              </h2>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Targeted sessions helping Class 10, Class 12 and competitive-exam
                learners replace marathon burnout with sustainable rhythm.
              </p>
            </div>
            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2 text-sm">
              {[
                "Focused 45–50 min study & active recall pacing",
                "Cognitive reframing for pre-exam fear & perfectionism",
                "Digital boundary habits & restorative sleep hygiene",
                "Self-advocacy, emotional regulation & communication skills",
              ].map((tip) => (
                <div
                  key={tip}
                  className="rounded-card-sm border border-sand bg-ivory p-4 font-medium text-ink"
                >
                  {tip}
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* PARENT GUIDANCE & WORKSHOPS (WARM: Parchment) */}
      <SectionWrapper id="parents" temp="warm" surface="parchment">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="For Parents & Families"
              title={
                <>
                  Parent guidance &amp;{" "}
                  <em className="italic text-turquoise-deep">interactive</em>{" "}
                  workshops
                </>
              }
              lead="Partnering with parents to understand adolescent development, constructive listening and how modern career paths unfold."
            />
            <div className="mt-6 grid gap-4 sm:grid-cols-2 text-sm">
              {[
                {
                  t: "Individual Parent Consultations",
                  d: "Private sessions to navigate family expectations, screen habits or motivation dips calmly.",
                },
                {
                  t: "PTA & Group Workshops",
                  d: "Structured orientations for schools on teen mental health and collaborative stream choices.",
                },
              ].map((card) => (
                <div
                  key={card.t}
                  className="rounded-card-sm border border-sand bg-ivory p-5"
                >
                  <Users className="h-5 w-5 text-teal-primary mb-2" aria-hidden="true" />
                  <h3 className="font-serif text-lg font-medium text-ink">
                    {card.t}
                  </h3>
                  <p className="mt-1.5 text-muted leading-relaxed">{card.d}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Callout
              variant="caution"
              title="Scope of Wellbeing Counselling & Crisis Notice"
            >
              <p>
                ARS Wellness Center provides developmental, educational and
                emotional-wellbeing counselling—it is <strong>not</strong> an
                emergency psychiatric service or inpatient clinical treatment
                facility.
              </p>
              <div className="mt-3 flex items-start gap-2 rounded-lg border border-sand bg-ivory p-3 text-xs text-ink">
                <ShieldAlert className="h-4 w-4 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-semibold block">
                    If you or someone is in acute crisis:
                  </span>
                  <span className="text-muted">
                    Please contact local emergency medical services immediately.{" "}
                    {SITE_CONFIG.placeholders.crisisHelpline}
                  </span>
                </div>
              </div>
            </Callout>
          </div>
        </div>
      </SectionWrapper>

      <CTABand
        primaryLabel="Book Student / Parent Session"
        primaryHref="/contact#book"
        whatsappContext="Hello Saba, I would like to book a Student / Parent Counselling session at ARS Wellness Center."
      />
    </>
  );
}
