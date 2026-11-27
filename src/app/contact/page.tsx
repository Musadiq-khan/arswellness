import React from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/content/config";
import { buildWhatsAppUrl } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ContactWorkspace } from "@/components/sections/ContactWorkspace";

export const metadata = buildPageMetadata({
  title: "Book a Career Consultation | ARS Wellness Center",
  description:
    "Call, WhatsApp or book a career guidance consultation online or in Bengaluru with Saba Tasneem Ali.",
  path: "/contact",
  keywords: [
    "book career counsellor Bangalore",
    "ARS Wellness Center contact",
    "psychometric assessment appointment Bengaluru",
  ],
});

export default function ContactPage() {
  const schema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  const socialLinks = [
    { name: "LinkedIn", href: SITE_CONFIG.socials.linkedin },
    { name: "Instagram", href: SITE_CONFIG.socials.instagram },
    { name: "YouTube", href: SITE_CONFIG.socials.youtube },
    { name: "Facebook", href: SITE_CONFIG.socials.facebook },
  ].filter((s) => Boolean(s.href));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageHeader
        temp="warm"
        breadcrumbs={[{ label: "Contact & Booking" }]}
        eyebrow="Get In Touch"
        title={
          <>
            Start a <em className="italic text-turquoise-deep">thoughtful</em>{" "}
            conversation
          </>
        }
        standfirst="Book a one-to-one student or parent consultation, send a general question, or request a customised proposal for your school or college."
      />

      <SectionWrapper temp="warm" surface="ivory">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Info Column */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-card border border-sand bg-parchment p-7 space-y-5">
              <h2 className="heading-h3 text-ink">Direct Contact</h2>

              <div className="space-y-4 text-sm">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-start gap-3 text-ink hover:text-teal-primary transition-colors"
                >
                  <Phone className="h-4 w-4 text-teal-primary shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block font-semibold">Phone</span>
                    <span className="text-muted">{SITE_CONFIG.phoneDisplay}</span>
                  </div>
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-ink hover:text-teal-primary transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-teal-primary shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block font-semibold">WhatsApp</span>
                    <span className="text-muted">Message {SITE_CONFIG.phoneDisplay}</span>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-start gap-3 text-ink hover:text-teal-primary transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-teal-primary shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block font-semibold">Email</span>
                    <span className="text-muted">{SITE_CONFIG.email}</span>
                  </div>
                </a>

                <div className="flex items-start gap-3 text-ink">
                  <MapPin className="h-4 w-4 text-teal-primary shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block font-semibold">Location &amp; Mode</span>
                    <span className="text-muted block">
                      {SITE_CONFIG.locationDisplay}
                    </span>
                    <span className="text-xs text-muted/85 block mt-1">
                      {SITE_CONFIG.placeholders.addressDetail}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-ink">
                  <Clock className="h-4 w-4 text-teal-primary shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block font-semibold">Consultation Hours</span>
                    <span className="text-xs text-muted">
                      {SITE_CONFIG.placeholders.officeHours}
                    </span>
                  </div>
                </div>
              </div>

              {socialLinks.length > 0 && (
                <div className="border-t border-sand pt-4">
                  <p className="eyebrow text-teal-primary mb-2.5">Social</p>
                  <div className="flex flex-wrap gap-2">
                    {socialLinks.map((s) => (
                      <a
                        key={s.name}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-sand bg-ivory px-3.5 py-1 text-xs font-medium text-ink hover:border-teal-primary"
                      >
                        {s.name}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Map Embed or Placeholder */}
            <div className="overflow-hidden rounded-card border border-sand bg-white shadow-teal-rest">
              {SITE_CONFIG.mapsEmbedUrl ? (
                <iframe
                  src={SITE_CONFIG.mapsEmbedUrl}
                  title="ARS Wellness Center Bengaluru Map"
                  className="h-60 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex h-52 flex-col items-center justify-center bg-teal-mist p-6 text-center">
                  <MapPin className="h-7 w-7 text-teal-primary mb-2" aria-hidden="true" />
                  <p className="font-serif text-base font-medium text-ink">
                    Bengaluru, Karnataka, India
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Add <code className="font-mono">NEXT_PUBLIC_MAPS_EMBED_URL</code>{" "}
                    to display an interactive Google Map.
                  </p>
                </div>
              )}
            </div>
          </aside>

          {/* Right Tabbed Forms */}
          <div className="lg:col-span-8">
            <ContactWorkspace />
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
