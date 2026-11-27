"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { SITE_CONFIG } from "@/content/config";
import { buildWhatsAppUrl, cn, getContextualWhatsAppMessage } from "@/lib/utils";
import { BrandLogoMark } from "@/components/visuals/BrandMarks";
import { StudioButton } from "@/components/ui/Button";

const SERVICE_LINKS = [
  {
    title: "Psychometric Assessment",
    desc: "Aptitude, personality, interests & work values profiling",
    href: "/psychometric-assessment",
  },
  {
    title: "Career Counselling",
    desc: "Stream, subject, degree & career pathway guidance",
    href: "/career-counselling",
  },
  {
    title: "Higher Education",
    desc: "India & global shortlisting, SOP/CV & application support",
    href: "/higher-education",
  },
  {
    title: "Student & Parent Services",
    desc: "Academic focus, exam wellbeing & parent workshops",
    href: "/student-parent-services",
  },
];

export function Header() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const openBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Close dropdown on click outside or Esc
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        if (mobileOpen) {
          setMobileOpen(false);
          openBtnRef.current?.focus();
        }
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [mobileOpen]);

  // Focus trap and body scroll lock for mobile drawer
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const drawer = drawerRef.current;
    const focusables = drawer?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])'
    );
    focusables?.[0]?.focus();

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleTab);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleTab);
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const isServiceActive = SERVICE_LINKS.some((s) =>
    pathname.startsWith(s.href)
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-200",
        "bg-ivory/92 backdrop-blur-md",
        scrolled ? "border-b border-sand shadow-[0_2px_12px_rgba(15,76,74,0.05)]" : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-studio items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand Logo Lockup */}
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <BrandLogoMark variant="light" className="h-10 w-10 shrink-0" />
          <div className="leading-tight">
            <span className="block font-serif text-lg font-medium tracking-tight text-ink">
              {SITE_CONFIG.name}
            </span>
            <span className="hidden sm:block text-[10px] font-semibold uppercase tracking-[0.14em] text-teal-primary">
              Career Guidance · Bengaluru
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          <Link
            href="/"
            className={cn(
              "text-[15px] font-medium tracking-[0.01em] transition-colors hover:text-teal-primary",
              isActive("/") ? "text-teal-primary font-semibold" : "text-ink"
            )}
          >
            Home
          </Link>

          <Link
            href="/about"
            className={cn(
              "text-[15px] font-medium tracking-[0.01em] transition-colors hover:text-teal-primary",
              isActive("/about") || isActive("/founder")
                ? "text-teal-primary font-semibold"
                : "text-ink"
            )}
          >
            About
          </Link>

          {/* Services Mega Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={cn(
                "inline-flex items-center gap-1.5 text-[15px] font-medium tracking-[0.01em] transition-colors hover:text-teal-primary py-2",
                isServiceActive ? "text-teal-primary font-semibold" : "text-ink"
              )}
            >
              <span>Services</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  servicesOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div
                className="absolute left-1/2 top-full mt-3 w-[540px] -translate-x-1/2 rounded-card border border-sand bg-white p-5 shadow-teal-hover"
                role="menu"
              >
                <div className="mb-3 flex items-center justify-between border-b border-sand pb-2.5">
                  <span className="eyebrow text-teal-primary">
                    Guidance &amp; Counselling Services
                  </span>
                  <Link
                    href="/our-process"
                    className="text-xs font-semibold text-teal-primary hover:underline"
                  >
                    See 7-Step Process →
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {SERVICE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      className={cn(
                        "rounded-card-sm border border-transparent p-3.5 transition-colors hover:border-sand hover:bg-ivory",
                        isActive(item.href) && "bg-teal-mist/70 border-sand"
                      )}
                    >
                      <p className="font-serif text-base font-medium text-ink">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {item.desc}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/schools-colleges"
            className={cn(
              "text-[15px] font-medium tracking-[0.01em] transition-colors hover:text-teal-primary",
              isActive("/schools-colleges")
                ? "text-teal-primary font-semibold"
                : "text-ink"
            )}
          >
            Schools &amp; Colleges
          </Link>

          <Link
            href="/knowledge-hub"
            className={cn(
              "text-[15px] font-medium tracking-[0.01em] transition-colors hover:text-teal-primary",
              isActive("/knowledge-hub")
                ? "text-teal-primary font-semibold"
                : "text-ink"
            )}
          >
            Knowledge Hub
          </Link>

          <Link
            href="/contact"
            className={cn(
              "text-[15px] font-medium tracking-[0.01em] transition-colors hover:text-teal-primary",
              isActive("/contact")
                ? "text-teal-primary font-semibold"
                : "text-ink"
            )}
          >
            Contact
          </Link>
        </nav>

        {/* Right Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <StudioButton
              href="/contact#book"
              temp="warm"
              variant="primary"
              className="min-h-[44px] px-5 py-2.5 text-sm"
            >
              Book a Consultation
            </StudioButton>
          </div>

          <button
            ref={openBtnRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-sand bg-white text-ink lg:hidden hover:border-teal-primary"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Full-Height Mobile Teal Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-teal-midnight/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div
            ref={drawerRef}
            className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col justify-between overflow-y-auto bg-teal-midnight p-6 text-ivory shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-teal-line pb-5">
                <div className="flex items-center gap-2.5">
                  <BrandLogoMark variant="dark" className="h-9 w-9" />
                  <span className="font-serif text-lg font-medium text-ivory">
                    {SITE_CONFIG.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-teal-line text-ivory hover:border-gold hover:text-gold"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1">
                {[
                  { label: "Home", href: "/" },
                  { label: "About ARS", href: "/about" },
                  { label: "Meet Saba Tasneem Ali", href: "/founder" },
                  { label: "Psychometric Assessment", href: "/psychometric-assessment" },
                  { label: "Career Counselling", href: "/career-counselling" },
                  { label: "Higher Education", href: "/higher-education" },
                  { label: "Student & Parent Services", href: "/student-parent-services" },
                  { label: "Schools & Colleges", href: "/schools-colleges" },
                  { label: "Our 7-Step Process", href: "/our-process" },
                  { label: "Knowledge Hub", href: "/knowledge-hub" },
                  { label: "FAQ", href: "/faq" },
                  { label: "Contact & Booking", href: "/contact" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-xl px-3 py-2.5 font-serif text-xl transition-colors",
                      isActive(link.href)
                        ? "bg-teal-primary text-gold"
                        : "text-ivory hover:bg-teal-primary/50 hover:text-gold-light"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="mt-8 border-t border-teal-line pt-6 flex flex-col gap-3">
              <StudioButton
                href="/contact#book"
                temp="cool"
                variant="primary"
                className="w-full"
              >
                Book a Consultation
              </StudioButton>
              <StudioButton
                href={buildWhatsAppUrl(getContextualWhatsAppMessage(pathname))}
                external
                temp="cool"
                variant="outline"
                className="w-full"
              >
                <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                Chat on WhatsApp
              </StudioButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
