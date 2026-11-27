import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { getFAQSchema } from "@/lib/schema";
import {
  CORE_SERVICES,
  FOUNDER_INFO,
  IMPACT_METRICS,
  SCHOOL_PROGRAMMES,
  WHY_CHOOSE_ARS,
} from "@/content/config";
import { FAQS } from "@/content/faqs";
import { KNOWLEDGE_ARTICLES } from "@/content/posts";
import { buildWhatsAppUrl } from "@/lib/utils";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StudioButton } from "@/components/ui/Button";
import { CredentialChip } from "@/components/ui/CredentialChip";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { StatBlock } from "@/components/ui/StatBlock";
import { StepTimeline } from "@/components/ui/StepTimeline";
import { Callout } from "@/components/ui/Callout";
import { TestimonialCarousel } from "@/components/ui/TestimonialCarousel";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { CTABand } from "@/components/ui/CTABand";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { FounderArchFrame } from "@/components/visuals/FounderArchFrame";
import { PsychometricRadar } from "@/components/visuals/PsychometricRadar";
import { GoldSwooshDivider, LeafWatermark } from "@/components/visuals/BrandMarks";

export const metadata = buildPageMetadata({
  title: "Career Counsellor in Bangalore | ARS Wellness Center",
  description:
    "Psychometric career assessment, career counselling and higher education guidance in Bengaluru and online, with Saba Tasneem Ali.",
  path: "/",
  keywords: [
    "career counselling after Class 10",
    "career counselling after Class 12",
    "online career counselling India",
    "overseas education consultant",
  ],
});

export default function HomePage() {
  const homeFaqs = FAQS.filter((f) => f.showOnHome);
  const latestPosts = KNOWLEDGE_ARTICLES.slice(0, 3);
  const faqSchema = getFAQSchema(homeFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. HERO (WARM: Warm Ivory base + Cool Turquoise/Deep-Teal focal accent) */}
      <section
        data-temp="warm"
        data-surface="ivory"
        className="relative overflow-hidden bg-ivory pt-8 pb-16 md:pt-14 md:pb-24 lg:pt-16 lg:pb-28"
      >
        <LeafWatermark
          variant="warm"
          className="absolute -left-24 top-8 h-[420px] w-[420px] opacity-65"
        />

        <div className="relative mx-auto w-full max-w-studio px-5 sm:px-8 lg:px-10">
          {/* Editorial corner micro-indices inspired by the reference video */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-sand pb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
            <span>01 / Psychology-Led Career Practice</span>
            <span>Bengaluru · Online &amp; In-Person</span>
          </div>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Portrait first on mobile, right 5 cols on desktop */}
            <div className="order-1 lg:order-2 lg:col-span-5">
              <FounderArchFrame
                src="/brand/founder.jpg"
                variant="hero"
                showFloatingCard
              />
            </div>

            {/* Left 7 cols */}
            <div className="order-2 lg:order-1 lg:col-span-7">
              <FadeUp>
                <p className="eyebrow text-teal-primary mb-4">
                  Psychometric-Based Career Guidance · Bengaluru
                </p>
                <h1 className="heading-display text-ink">
                  Discover Your Potential.{" "}
                  <span className="block sm:inline">
                    Design Your{" "}
                    <em className="italic font-normal text-turquoise-deep">
                      Future.
                    </em>
                  </span>
                </h1>
                <p className="mt-6 text-lg md:text-xl leading-relaxed text-muted max-w-measure">
                  Scientific psychometric assessments, personalised career guidance
                  and global higher education planning—guided by a Counselling
                  Psychologist with 19+ years of experience.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5">
                  <StudioButton
                    href="/contact#book"
                    temp="warm"
                    variant="primary"
                    withArrow
                    className="w-full sm:w-auto"
                  >
                    Book a Consultation
                  </StudioButton>
                  <StudioButton
                    href="/schools-colleges"
                    temp="warm"
                    variant="outline"
                    className="w-full sm:w-auto"
                  >
                    For Schools &amp; Colleges
                  </StudioButton>
                  <a
                    href={buildWhatsAppUrl(
                      "Hello Saba, I would like to book a consultation at ARS Wellness Center."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] px-3 text-sm font-semibold text-teal-primary hover:text-teal-hover underline decoration-gold/60 underline-offset-4"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp +91 93411 44416
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap gap-2.5">
                  <CredentialChip label="19+ Years Experience" />
                  <CredentialChip label="MSc Counselling Psychology" />
                  <CredentialChip label="ICC Certified International Career Coach" />
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP (WARM: Parchment + Gold Hairlines, scroll-snap on mobile) */}
      <section
        data-temp="warm"
        data-surface="parchment"
        aria-label="Credentials and Consultation Modes"
        className="border-y border-sand bg-parchment py-5"
      >
        <div className="mx-auto w-full max-w-studio px-5 sm:px-8 lg:px-10">
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 md:grid md:grid-cols-4 md:gap-0 md:divide-x md:divide-gold/50 no-scrollbar">
            {[
              {
                label: "19+ Years of Experience",
                sub: "Counselling psychology & career coaching",
              },
              {
                label: "Member, Counsellor Council of India",
                sub: "Verified CCI professional standing",
              },
              {
                label: "ICC Certified Career Coach",
                sub: "International higher-education perspective",
              },
              {
                label: "Online & In-Person, Bengaluru",
                sub: "Accessible across India & globally",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="snap-start shrink-0 w-[260px] md:w-auto md:px-6 first:md:pl-0 last:md:pr-0"
              >
                <p className="font-serif text-base font-medium text-ink">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs text-muted">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FOUNDER INTRODUCTION (WARM: Parchment Split Layout) */}
      <SectionWrapper temp="warm" surface="parchment">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <FadeUp>
              <FounderArchFrame
                src="/brand/founder-desk.jpg"
                variant="candid"
                showFloatingCard={false}
              />
            </FadeUp>
          </div>
          <div className="lg:col-span-7">
            <FadeUp delay={0.08}>
              <SectionHeading
                eyebrow="Meet Your Guide"
                title={
                  <>
                    A psychologist&apos;s lens on{" "}
                    <em className="italic text-turquoise-deep">career</em>{" "}
                    decisions
                  </>
                }
              />
              <div className="mt-6 space-y-4 text-base md:text-lg text-muted max-w-measure">
                <p>
                  {FOUNDER_INFO.bioSummary} Rather than rushing students into
                  popular trends, Saba Tasneem Ali creates a calm, structured
                  space where aptitude, curiosity and emotional readiness are
                  examined together.
                </p>
                <p>
                  Through ARS Wellness Center in Bengaluru—and online across
                  India—she supports teenagers navigating Class 10 and 12
                  milestones, undergraduates planning global study, parents
                  seeking grounded perspective, and schools building structured
                  career programmes.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {FOUNDER_INFO.credentials.map((cred) => (
                  <CredentialChip key={cred} label={cred} />
                ))}
              </div>

              <div className="mt-8">
                <StudioButton href="/founder" temp="warm" variant="primary" withArrow>
                  Meet Saba
                </StudioButton>
              </div>
            </FadeUp>
          </div>
        </div>
      </SectionWrapper>

      {/* 4. CORE SERVICES (WARM: Ivory, 6 Service Cards 3x2) */}
      <SectionWrapper temp="warm" surface="ivory">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="What We Do"
            title={
              <>
                Guidance for every stage of the{" "}
                <em className="italic text-turquoise-deep">journey</em>
              </>
            }
            lead="Psychometric assessment, career counselling, higher education planning and student-parent wellbeing under one cohesive practice."
          />
          <StudioButton href="/our-process" temp="warm" variant="outline" withArrow>
            Our 7-Step Process
          </StudioButton>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_SERVICES.map((service, idx) => (
            <FadeUp key={service.title} delay={idx * 0.04}>
              <ServiceCard
                href={service.slug}
                title={service.title}
                description={service.shortDesc}
                icon={service.icon}
                indexLabel={`0${idx + 1}`}
                temp="warm"
              />
            </FadeUp>
          ))}
        </div>
      </SectionWrapper>

      {/* 5. PSYCHOMETRIC SPOTLIGHT (COOL ANCHOR BAND: Midnight Teal + Gold Focal) */}
      <SectionWrapper temp="cool" surface="midnight">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <FadeUp>
              <PsychometricRadar />
            </FadeUp>
          </div>

          <div className="lg:col-span-6">
            <FadeUp delay={0.08}>
              <SectionHeading
                temp="cool"
                eyebrow="Psychometric Spotlight"
                title={
                  <>
                    Clarity backed by{" "}
                    <em className="italic text-gold">structured</em> assessment
                  </>
                }
                lead="Move beyond guesswork and peer pressure with scientifically validated, age-appropriate profiling interpreted one-to-one by a Counselling Psychologist."
              />

              <ul className="mt-7 space-y-4">
                {[
                  "Evaluates Aptitude, Personality, Interests and Work Values together—never in isolation.",
                  "Age-appropriate batteries tailored for Classes 8–10, Classes 11–12, undergraduates and young adults.",
                  "Every assessment includes a dedicated one-to-one report debriefing with the student and parents.",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3.5">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold text-gold">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-[15px] md:text-base text-section-muted leading-relaxed">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <Callout
                temp="cool"
                title="Responsible Practice Standard"
                className="mt-7"
              >
                An assessment informs decisions; it does not decide your future.
                It is one evidence-based input alongside academic history,
                personal aspiration and family conversation.
              </Callout>

              <div className="mt-8">
                <StudioButton
                  href="/psychometric-assessment"
                  temp="cool"
                  variant="primary"
                  withArrow
                >
                  Explore the Assessment
                </StudioButton>
              </div>
            </FadeUp>
          </div>
        </div>
      </SectionWrapper>

      {/* 6. CAREER GUIDANCE PROCESS (WARM: Ivory, 7 Steps) */}
      <SectionWrapper temp="warm" surface="ivory">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="How It Works"
            title={
              <>
                A clear path,{" "}
                <em className="italic text-turquoise-deep">step by step.</em>
              </>
            }
            lead="Acknowledge where you stand, reflect on structured insights, and strive forward with an actionable roadmap."
          />
          <StudioButton href="/our-process" temp="warm" variant="outline" withArrow>
            See the Full Process
          </StudioButton>
        </div>

        <StepTimeline compact temp="warm" />
      </SectionWrapper>

      {/* 7. WHY CHOOSE ARS (WARM: Parchment, 2x3 Grid) */}
      <SectionWrapper temp="warm" surface="parchment">
        <SectionHeading
          eyebrow="Why Choose ARS Wellness Center"
          title={
            <>
              Calm authority meets{" "}
              <em className="italic text-turquoise-deep">student-first</em> rigour
            </>
          }
          className="mb-12"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ARS.map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.04}>
              <div className="h-full rounded-card border border-sand bg-ivory p-7 shadow-teal-rest">
                <span className="font-serif text-2xl text-teal-primary font-medium">
                  0{i + 1}
                </span>
                <div className="my-3 h-px w-12 bg-gold/75" aria-hidden="true" />
                <h3 className="heading-h3 text-ink">{item.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </SectionWrapper>

      {/* 8. STUDENTS & PARENTS (WARM: Ivory, Dual Cards) */}
      <SectionWrapper temp="warm" surface="ivory">
        <SectionHeading
          eyebrow="Families & Learners"
          title={
            <>
              Designed for <em className="italic text-turquoise-deep">both</em>{" "}
              generations at the table
            </>
          }
          lead="Career decisions succeed when students feel understood and parents feel well-informed."
          className="mb-12"
        />

        <div className="grid gap-7 lg:grid-cols-2">
          <div className="rounded-card border border-sand bg-white p-8 md:p-10 shadow-teal-rest flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-sand bg-teal-mist text-teal-primary">
                  <GraduationCap className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <p className="eyebrow text-teal-primary">For Students</p>
                  <h3 className="heading-h3 text-ink">Clarity Without Confusion</h3>
                </div>
              </div>
              <ul className="space-y-3 text-[15px] text-muted">
                {[
                  "Stream and subject choices after Class 10 matched to your natural strengths",
                  "Undergraduate course, interdisciplinary degree and career-cluster mapping",
                  "Support for exam stress, study focus, motivation and transition anxiety",
                  "Personalised roadmap covering skills, portfolios and global study pathways",
                ].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-teal-primary shrink-0 mt-1" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-7">
              <StudioButton href="/student-parent-services" temp="warm" variant="outline" withArrow>
                Explore Student Support
              </StudioButton>
            </div>
          </div>

          <div className="rounded-card border border-sand bg-white p-8 md:p-10 shadow-teal-rest flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-sand bg-teal-mist text-teal-primary">
                  <Sparkles className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <p className="eyebrow text-teal-primary">For Parents</p>
                  <h3 className="heading-h3 text-ink">Grounded Perspective &amp; Peace of Mind</h3>
                </div>
              </div>
              <ul className="space-y-3 text-[15px] text-muted">
                {[
                  "Objective psychometric insights to ease family debates around streams and careers",
                  "Realistic visibility into emerging fields in India and international education",
                  "Guidance on supporting teenagers through board pressure without burnout",
                  "Dedicated parent consultations and interactive PTA orientation workshops",
                ].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-teal-primary shrink-0 mt-1" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-7">
              <StudioButton href="/student-parent-services#parents" temp="warm" variant="outline" withArrow>
                Explore Parent Guidance
              </StudioButton>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* 9. SCHOOLS & COLLEGES TEASER (COOL: Deep Teal + Champagne Gold Accent) */}
      <SectionWrapper temp="cool" surface="deep-teal">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              temp="cool"
              eyebrow="Institutional Partnerships · B2B"
              title={
                <>
                  A career guidance partner for your{" "}
                  <em className="italic text-gold">institution.</em>
                </>
              }
              lead="Customised career guidance, psychometric testing and student-wellbeing programmes for schools, junior colleges, universities and parent bodies."
            />
            <div className="mt-8 flex flex-wrap gap-3.5">
              <StudioButton
                href="/schools-colleges#proposal"
                temp="cool"
                variant="primary"
                withArrow
              >
                Request a Proposal
              </StudioButton>
              <StudioButton
                href="/schools-colleges"
                temp="cool"
                variant="outline"
              >
                Explore Programmes
              </StudioButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid gap-3 sm:grid-cols-2">
              {SCHOOL_PROGRAMMES.map((prog) => (
                <div
                  key={prog.id}
                  className="rounded-card-sm border border-gold/35 bg-teal-midnight/75 p-4 text-ivory"
                >
                  <div className="flex items-start gap-2.5">
                    <Building2
                      className="h-4 w-4 text-gold shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-medium leading-snug">
                      {prog.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* 10. EXPERIENCE & CREDIBILITY (WARM: Ivory, StatBlocks + Gold Hairlines) */}
      <SectionWrapper temp="warm" surface="ivory">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end mb-10">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Experience & Credentials"
              title={
                <>
                  Built on nearly two decades of{" "}
                  <em className="italic text-turquoise-deep">counselling</em>{" "}
                  practice
                </>
              }
            />
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-2 lg:justify-end">
            <CredentialChip label="Member – CCI" />
            <CredentialChip label="ICC Certified" />
            <CredentialChip label="MSc Counselling Psychology" />
          </div>
        </div>

        {/* CONFIRM WITH CLIENT markers preserved in config.ts and comments below */}
        <div className="rounded-card border border-sand bg-white p-7 sm:p-10 shadow-teal-rest">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-gold/60">
            {IMPACT_METRICS.map((metric, idx) => (
              <div
                key={metric.id}
                className={idx > 0 ? "lg:pl-8" : ""}
              >
                {/* CONFIRM WITH CLIENT: metrics flagged confirmRequired in src/content/config.ts */}
                <StatBlock
                  value={metric.value}
                  suffix={metric.suffix}
                  displayLabel={metric.displayLabel}
                  caption={metric.caption}
                  temp="warm"
                />
                {metric.confirmRequired && (
                  <p className="mt-1 text-[11px] font-medium text-muted/80">
                    [Pending final owner confirmation]
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* 11. TESTIMONIALS (WARM: Parchment, Transparent Placeholder Carousel) */}
      <SectionWrapper temp="warm" surface="parchment">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Reflections & Stories"
            title={
              <>
                Words from families &amp;{" "}
                <em className="italic text-turquoise-deep">educators</em>
              </>
            }
            lead="We publish only genuine, written-consented reviews—never fabricated quotes."
          />
          <StudioButton href="/testimonials" temp="warm" variant="outline" withArrow>
            Share Your Experience
          </StudioButton>
        </div>

        <TestimonialCarousel />
      </SectionWrapper>

      {/* 12. KNOWLEDGE HUB PREVIEW (WARM: Ivory, 3 Latest Posts) */}
      <SectionWrapper temp="warm" surface="ivory">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Knowledge Hub"
            title={
              <>
                Thoughtful reading for{" "}
                <em className="italic text-turquoise-deep">informed</em> choices
              </>
            }
            lead="Guides on stream selection, psychometric assessment, higher education and student wellbeing."
          />
          <StudioButton href="/knowledge-hub" temp="warm" variant="outline" withArrow>
            Visit the Knowledge Hub
          </StudioButton>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {latestPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/knowledge-hub/${post.slug}`}
              className="group flex flex-col justify-between rounded-card border border-sand bg-white p-7 shadow-teal-rest transition-all duration-300 hover:-translate-y-1 hover:shadow-teal-hover"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-teal-mist border border-sand px-3 py-1 font-semibold text-teal-primary">
                    {post.category}
                  </span>
                  <span className="text-muted">{post.readingTime}</span>
                </div>
                <h3 className="heading-h3 mt-5 text-ink group-hover:text-teal-primary transition-colors">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-primary">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Read article</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </SectionWrapper>

      <GoldSwooshDivider />

      {/* 13. FAQ ACCORDION (WARM: Parchment, 6 Questions) */}
      <SectionWrapper temp="warm" surface="parchment">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Common Questions"
              title={
                <>
                  Answers before we{" "}
                  <em className="italic text-turquoise-deep">begin</em>
                </>
              }
              lead="Clear details on psychometric testing, age stages, overseas guidance scope and institutional partnerships."
            />
            <div className="mt-7">
              <StudioButton href="/faq" temp="warm" variant="outline" withArrow>
                View All FAQs
              </StudioButton>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={homeFaqs} temp="warm" />
          </div>
        </div>
      </SectionWrapper>

      {/* 14. FINAL CTA BAND (COOL) */}
      <CTABand />
    </>
  );
}
