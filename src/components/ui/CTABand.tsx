import React from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/content/config";
import { buildWhatsAppUrl } from "@/lib/utils";
import { StudioButton } from "./Button";
import { SectionWrapper } from "./SectionWrapper";

interface CTABandProps {
  eyebrow?: string;
  heading?: React.ReactNode;
  subtext?: string;
  primaryLabel?: string;
  primaryHref?: string;
  whatsappContext?: string;
}

export function CTABand({
  eyebrow = "Begin With Clarity",
  heading = (
    <>
      &ldquo;Empowering young minds to discover, decide and{" "}
      <em className="italic text-gold">design</em> their future.&rdquo;
    </>
  ),
  subtext = "Book a one-to-one consultation online or in Bengaluru, or connect directly to discuss school and college programmes.",
  primaryLabel = "Book a Consultation",
  primaryHref = "/contact#book",
  whatsappContext,
}: CTABandProps) {
  return (
    <SectionWrapper temp="cool" surface="deep-teal">
      <div className="relative rounded-card border border-gold/30 bg-teal-midnight/75 px-6 py-10 sm:px-10 md:px-14 md:py-14 shadow-cool-rest">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow text-gold-light mb-3">{eyebrow}</p>
            <h2 className="heading-h2 font-serif text-ivory">{heading}</h2>
            <p className="mt-4 text-base md:text-lg text-section-muted max-w-measure">
              {subtext}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
            <div className="flex flex-wrap gap-3.5">
              <StudioButton href={primaryHref} temp="cool" variant="primary" withArrow>
                {primaryLabel}
              </StudioButton>
              <StudioButton
                href={buildWhatsAppUrl(whatsappContext)}
                external
                temp="cool"
                variant="outline"
              >
                <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                WhatsApp
              </StudioButton>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-section-muted">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
