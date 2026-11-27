import React from "react";
import { Award, CheckCircle2, Quote } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";
import { FOUNDER_INFO } from "@/content/config";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CredentialChip } from "@/components/ui/CredentialChip";
import { StudioButton } from "@/components/ui/Button";
import { FounderArchFrame } from "@/components/visuals/FounderArchFrame";
import { CertificatesGallery } from "@/components/ui/CertificatesGallery";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = buildPageMetadata({
  title: "Saba Tasneem Ali – Counselling Psychologist | ARS",
  description:
    "19+ years of experience in career guidance and counselling. Meet Saba Tasneem Ali, founder of ARS Wellness Center, Bengaluru.",
  path: "/founder",
  keywords: [
    "Saba Tasneem Ali",
    "Counselling Psychologist Bengaluru",
    "International Career Coach ICC",
  ],
});

export default function FounderPage() {
  const schema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Meet Saba Tasneem Ali", path: "/founder" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageHeader
        temp="warm"
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Meet the Founder" },
        ]}
        eyebrow="Founder & Principal Psychologist"
        title={
          <>
            Saba Tasneem <em className="italic text-turquoise-deep">Ali</em>
          </>
        }
        standfirst={FOUNDER_INFO.bioSummary}
        actions={
          <StudioButton href="/contact#book" temp="warm" variant="primary" withArrow>
            Book a Session with Saba
          </StudioButton>
        }
      />

      {/* STICKY SIDEBAR BIO + QUALIFICATIONS (WARM: Ivory) */}
      <SectionWrapper temp="warm" surface="ivory">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Sticky Bio Sidebar */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-6">
              <FounderArchFrame
                src="/brand/founder.jpg"
                variant="hero"
                showFloatingCard={false}
              />
              <div className="rounded-card border border-sand bg-parchment p-6">
                <p className="eyebrow text-teal-primary mb-3">Designations</p>
                <ul className="space-y-2 text-sm font-medium text-ink">
                  {FOUNDER_INFO.designations.map((d) => (
                    <li key={d} className="flex items-center gap-2">
                      <CheckCircle2
                        className="h-4 w-4 text-teal-primary shrink-0"
                        aria-hidden="true"
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          {/* Main Profile Content */}
          <div className="lg:col-span-7 space-y-12">
            <div>
              <SectionHeading
                eyebrow="Professional Biography"
                title="Psychology-first guidance across academic milestones"
              />
              <div className="mt-5 space-y-4 text-base text-muted leading-relaxed max-w-measure">
                <p>
                  Saba Tasneem Ali brings {FOUNDER_INFO.experienceDisplay} years
                  of professional experience across mental wellbeing and career
                  guidance—empowering school students, undergraduates, parents
                  and young adults to make thoughtful, confident and future-ready
                  decisions.
                </p>
                <p>
                  Trained academically with an MSc in Counselling Psychology, a
                  Bachelor of Education (B.Ed.) and a BA in Psychology, and
                  certified as an International Career Coach (ICC Certified) and
                  Career Counsellor, she bridges psychological understanding with
                  structured educational planning across Indian and global
                  pathways.
                </p>
                <p className="text-xs italic text-muted/85">
                  Note: Specific alma mater institutions, years and non-supplied
                  awards are intentionally omitted unless verified and supplied by
                  the founder.
                </p>
              </div>
            </div>

            {/* Qualifications Timeline */}
            <div>
              <h2 className="heading-h2 text-ink mb-6">
                Qualifications &amp; Professional Standing
              </h2>
              <div className="space-y-3">
                {FOUNDER_INFO.credentials.map((cred) => (
                  <div
                    key={cred}
                    className="flex items-center gap-4 rounded-card-sm border border-sand bg-white p-4 shadow-teal-rest"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sand bg-teal-mist text-teal-primary">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-serif text-base md:text-lg font-medium text-ink">
                      {cred}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Areas of Expertise */}
            <div>
              <h2 className="heading-h2 text-ink mb-6">Key Areas of Expertise</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {FOUNDER_INFO.expertise.map((area) => (
                  <div
                    key={area}
                    className="rounded-card-sm border border-sand bg-parchment/80 p-5"
                  >
                    <CredentialChip label={area} className="mb-2" />
                    <p className="text-xs text-muted leading-relaxed">
                      Individual consultations, structured psychometric debriefs
                      and institutional workshops.
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Philosophy Pull-Quote (Editable Placeholder) */}
            <div className="rounded-card border-l-[3px] border-gold border-y border-r border-y-sand border-r-sand bg-teal-mist p-7">
              <Quote className="h-6 w-6 text-gold mb-3" aria-hidden="true" />
              <blockquote className="font-serif text-xl italic text-ink leading-relaxed">
                {FOUNDER_INFO.philosophyQuote.text}
              </blockquote>
              <p className="mt-3 text-xs font-medium text-teal-primary">
                — {FOUNDER_INFO.name} (Editable placeholder — supply client&apos;s own
                quote before launch)
              </p>
            </div>

            {/* Certificates Lightbox Gallery */}
            <div>
              <SectionHeading
                eyebrow="Credentials Gallery"
                title="Qualifications & Certifications"
                lead="Click any credential card to inspect. Placeholder frames are shown until official document scans are uploaded."
                className="mb-6"
              />
              <CertificatesGallery />
            </div>
          </div>
        </div>
      </SectionWrapper>

      <CTABand
        primaryLabel="Consult with Saba"
        primaryHref="/contact#book"
      />
    </>
  );
}
