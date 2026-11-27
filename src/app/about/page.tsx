import React from "react";
import { CheckCircle2, Compass, HeartHandshake, Sparkles } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";
import { FOUNDER_INFO, SITE_CONFIG } from "@/content/config";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StudioButton } from "@/components/ui/Button";
import { FounderArchFrame } from "@/components/visuals/FounderArchFrame";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = buildPageMetadata({
  title: "About ARS Wellness Center | Bengaluru",
  description:
    "Discover the philosophy behind ARS Wellness Center—Acknowledge, Reflect and Strive for a Greater Self—led by Saba Tasneem Ali in Bengaluru.",
  path: "/about",
});

const APPROACH_PRINCIPLES = [
  {
    title: "Evidence-Based",
    desc: "Rooted in counselling psychology and validated, age-appropriate psychometric instruments rather than informal guesswork.",
  },
  {
    title: "Student-Centred",
    desc: "Respecting every young person's individual temperament, pace, curiosity and academic context.",
  },
  {
    title: "Family-Inclusive",
    desc: "Inviting parents into constructive, transparent dialogue that eases tension around major choices.",
  },
  {
    title: "Practical & Grounded",
    desc: "Translating insight into realistic subjects, degrees, skills and timelines across India and global pathways.",
  },
];

export default function AboutPage() {
  const schema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About ARS Wellness Center", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageHeader
        temp="warm"
        breadcrumbs={[{ label: "About" }]}
        eyebrow="Our Story & Philosophy"
        title={
          <>
            Where psychology meets{" "}
            <em className="italic text-turquoise-deep">purposeful</em> career
            design
          </>
        }
        standfirst={`${SITE_CONFIG.name} is a Bengaluru-based psychology-led career guidance practice helping learners and institutions navigate pivotal transitions with calm authority.`}
      />

      {/* ACKNOWLEDGE -> REFLECT -> STRIVE TRIPTYCH (WARM: Ivory) */}
      <SectionWrapper temp="warm" surface="ivory">
        <SectionHeading
          eyebrow="Our Guiding Tagline"
          title={
            <>
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </>
          }
          lead="Three deliberate movements that shape every consultation and workshop at ARS Wellness Center."
          className="mb-12"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              word: "Acknowledge",
              num: "01",
              icon: HeartHandshake,
              desc: "Honour where the student stands right now—their real strengths, current uncertainties, emotional load and family context without judgment.",
            },
            {
              word: "Reflect",
              num: "02",
              icon: Compass,
              desc: "Examine objective psychometric insights across aptitude, personality, interests and work values alongside honest self-reflection.",
            },
            {
              word: "Strive",
              num: "03",
              icon: Sparkles,
              desc: "Step forward with a structured, future-ready academic and personal roadmap for a greater, more grounded self.",
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.word}
                className="rounded-card border border-sand bg-white p-8 shadow-teal-rest"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-sand bg-teal-mist text-teal-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-serif text-2xl text-gold font-medium">
                    {pillar.num}
                  </span>
                </div>
                <h2 className="heading-h3 text-ink">{pillar.word}</h2>
                <p className="mt-3 text-[15px] text-muted leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* VISION & MISSION (WARM: Parchment, marked editable drafts) */}
      <SectionWrapper temp="warm" surface="parchment">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-card border border-sand bg-ivory p-8">
            <span className="eyebrow text-teal-primary">Vision (Draft — Editable)</span>
            <h2 className="heading-h3 text-ink mt-2">
              Confident, Self-Aware Decision Makers
            </h2>
            <p className="mt-3 text-[15px] text-muted leading-relaxed">
              To cultivate a generation of students and young adults who choose
              educational and career pathways rooted in psychological clarity,
              emotional resilience and authentic capability rather than fear or
              conformity.
            </p>
          </div>
          <div className="rounded-card border border-sand bg-ivory p-8">
            <span className="eyebrow text-teal-primary">Mission (Draft — Editable)</span>
            <h2 className="heading-h3 text-ink mt-2">
              Accessible, Ethical Guidance
            </h2>
            <p className="mt-3 text-[15px] text-muted leading-relaxed">
              To deliver rigorous psychometric interpretation, empathetic
              one-to-one counselling and customisable school and college
              programmes across Bengaluru, India and online communities.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* OUR APPROACH + FOUNDER TEASER (WARM: Ivory) */}
      <SectionWrapper temp="warm" surface="ivory">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Our Approach"
              title="Four principles guiding every conversation"
              className="mb-8"
            />
            <div className="grid gap-5 sm:grid-cols-2">
              {APPROACH_PRINCIPLES.map((p) => (
                <div
                  key={p.title}
                  className="rounded-card-sm border border-sand bg-white p-6 shadow-teal-rest"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <CheckCircle2
                      className="h-4 w-4 text-teal-primary shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-lg font-medium text-ink">
                      {p.title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <StudioButton href="/founder" temp="warm" variant="primary" withArrow>
                Meet {FOUNDER_INFO.name}
              </StudioButton>
              <StudioButton href="/our-process" temp="warm" variant="outline">
                See Our 7-Step Process
              </StudioButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <FounderArchFrame
              src="/brand/founder-desk.jpg"
              variant="candid"
              showFloatingCard
            />
          </div>
        </div>
      </SectionWrapper>

      <CTABand />
    </>
  );
}
