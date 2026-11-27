import React from "react";
import { AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export function LegalPageLayout({
  title,
  standfirst,
  breadcrumbLabel,
  lastUpdated,
  sections,
}: {
  title: string;
  standfirst: string;
  breadcrumbLabel: string;
  lastUpdated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHeader
        temp="warm"
        breadcrumbs={[{ label: breadcrumbLabel }]}
        eyebrow={`Legal & Policy · Last Updated ${lastUpdated}`}
        title={title}
        standfirst={standfirst}
      />

      <SectionWrapper temp="warm" surface="ivory">
        <div
          role="note"
          className="mb-10 flex items-start gap-3 rounded-card-sm border-l-[3px] border-gold border-y border-r border-y-sand border-r-sand bg-parchment p-5 text-sm text-ink"
        >
          <AlertTriangle
            className="h-5 w-5 text-gold shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold">
              Draft pending review by the business owner / legal advisor
            </p>
            <p className="mt-1 text-xs text-muted">
              This policy text is a structured India-appropriate draft prepared
              for ARS Wellness Center and must be reviewed and confirmed by the
              owner or qualified legal counsel before public launch.
            </p>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <nav
              aria-label="Table of Contents"
              className="lg:sticky lg:top-28 rounded-card border border-sand bg-parchment p-6"
            >
              <p className="eyebrow text-teal-primary mb-3">Contents</p>
              <ul className="space-y-2 text-sm">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="block rounded-lg px-2.5 py-1.5 font-medium text-ink hover:bg-ivory hover:text-teal-primary"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="lg:col-span-8 max-w-measure space-y-8">
            {sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-28">
                <h2 className="heading-h3 text-ink mb-3">{sec.heading}</h2>
                <div className="space-y-3 text-[15px] leading-relaxed text-muted">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
