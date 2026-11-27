import React from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/content/config";
import { buildWhatsAppUrl } from "@/lib/utils";
import {
  BrandLogoMark,
  GoldSwooshDivider,
  LeafWatermark,
} from "@/components/visuals/BrandMarks";

export function Footer() {
  const socialLinks = [
    { name: "LinkedIn", href: SITE_CONFIG.socials.linkedin },
    { name: "Instagram", href: SITE_CONFIG.socials.instagram },
    { name: "YouTube", href: SITE_CONFIG.socials.youtube },
    { name: "Facebook", href: SITE_CONFIG.socials.facebook },
  ].filter((s) => Boolean(s.href));

  return (
    <footer
      data-temp="cool"
      className="relative overflow-hidden bg-teal-midnight text-ivory cool-grain"
    >
      {/* Signature Gold Wave Top Edge */}
      <GoldSwooshDivider className="bg-teal-midnight pt-2" />

      {/* Subtle Leaf Watermark */}
      <LeafWatermark
        variant="cool"
        className="absolute -bottom-24 -right-24 h-96 w-96 opacity-40"
      />

      <div className="relative mx-auto w-full max-w-studio px-5 sm:px-8 lg:px-10 pt-10 pb-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 pb-12 border-b border-teal-line">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandLogoMark variant="dark" className="h-11 w-11" />
              <div>
                <p className="font-serif text-xl font-medium text-ivory">
                  {SITE_CONFIG.name}
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-gold-light">
                  Bengaluru · Online &amp; In-Person
                </p>
              </div>
            </Link>
            <p className="mt-5 font-serif italic text-lg text-gold-light leading-relaxed max-w-sm">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
            <p className="mt-3 text-sm text-section-muted leading-relaxed max-w-sm">
              Psychology-led career guidance, psychometric assessment and higher
              education planning for students, parents and academic institutions.
            </p>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2">
            <h2 className="eyebrow text-gold mb-4">Services</h2>
            <ul className="space-y-2.5 text-sm text-section-muted">
              <li>
                <Link href="/psychometric-assessment" className="hover:text-gold transition-colors">
                  Psychometric Assessment
                </Link>
              </li>
              <li>
                <Link href="/career-counselling" className="hover:text-gold transition-colors">
                  Career Counselling
                </Link>
              </li>
              <li>
                <Link href="/higher-education" className="hover:text-gold transition-colors">
                  Higher Education
                </Link>
              </li>
              <li>
                <Link href="/student-parent-services" className="hover:text-gold transition-colors">
                  Student &amp; Parent Services
                </Link>
              </li>
              <li>
                <Link href="/schools-colleges" className="hover:text-gold transition-colors">
                  Schools &amp; Colleges
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Resources Column */}
          <div className="lg:col-span-3">
            <h2 className="eyebrow text-gold mb-4">Practice &amp; Resources</h2>
            <ul className="space-y-2.5 text-sm text-section-muted">
              <li>
                <Link href="/about" className="hover:text-gold transition-colors">
                  About ARS Wellness Center
                </Link>
              </li>
              <li>
                <Link href="/founder" className="hover:text-gold transition-colors">
                  Meet Saba Tasneem Ali
                </Link>
              </li>
              <li>
                <Link href="/our-process" className="hover:text-gold transition-colors">
                  Our 7-Step Process
                </Link>
              </li>
              <li>
                <Link href="/knowledge-hub" className="hover:text-gold transition-colors">
                  Knowledge Hub
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-gold transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-gold transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h2 className="eyebrow text-gold mb-4">Connect</h2>
            <ul className="space-y-3 text-sm text-section-muted">
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-gold transition-colors"
                >
                  <Phone className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-gold transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-gold transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                  <span>WhatsApp Consultation</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.locationDisplay}</span>
              </li>
            </ul>

            {socialLinks.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-3">
                {socialLinks.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-teal-line px-3.5 py-1 text-xs font-medium text-ivory hover:border-gold hover:text-gold transition-colors"
                  >
                    {soc.name}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Legal & Professional Scope Bar */}
        <div className="pt-7 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-xs text-section-muted">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-gold transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link
              href="/cancellation-refund-policy"
              className="hover:text-gold transition-colors"
            >
              Cancellation &amp; Refund Policy
            </Link>
            <Link href="/disclaimer" className="hover:text-gold transition-colors">
              Professional Scope &amp; Disclaimer
            </Link>
          </div>

          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
        </div>

        <p className="mt-4 text-[11px] leading-relaxed text-section-muted/80 max-w-4xl">
          Professional scope note: ARS Wellness Center provides educational, career
          guidance, psychometric interpretation and wellbeing counselling. It is not
          an emergency or clinical psychiatric facility; legal, immigration, visa-filing,
          financial or licensed admissions-representation services are performed by
          authorised third-party professionals.
        </p>
      </div>
    </footer>
  );
}
