"use client";

import React, { useEffect, useState } from "react";
import { Building2, Calendar, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/content/config";
import { cn } from "@/lib/utils";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { GeneralEnquiryForm } from "@/components/forms/GeneralEnquiryForm";
import { InstitutionalForm } from "@/components/forms/InstitutionalForm";

type TabId = "book" | "general" | "proposal";

export function ContactWorkspace() {
  const [activeTab, setActiveTab] = useState<TabId>("book");

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace("#", "").toLowerCase();
      if (hash === "proposal") {
        setActiveTab("proposal");
      } else if (hash === "general" || hash === "enquiry") {
        setActiveTab("general");
      } else if (hash === "book") {
        setActiveTab("book");
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const tabs: Array<{ id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: "book", label: "Book a Consultation", icon: Calendar },
    { id: "general", label: "General Enquiry", icon: Mail },
    { id: "proposal", label: "Institutional Enquiry", icon: Building2 },
  ];

  return (
    <div id="book" className="scroll-mt-28">
      {/* Anchor alias for #proposal */}
      <span id="proposal" className="scroll-mt-28" aria-hidden="true" />

      <div
        role="tablist"
        aria-label="Contact & Booking Options"
        className="flex flex-wrap gap-2 rounded-card-sm border border-sand bg-parchment p-2 mb-7"
      >
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(t.id)}
              className={cn(
                "flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all",
                active
                  ? "bg-teal-primary text-ivory shadow-teal-rest"
                  : "text-ink hover:bg-ivory"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-card border border-sand bg-white p-6 sm:p-8 shadow-teal-rest">
        {activeTab === "book" && (
          <div role="tabpanel">
            <h2 className="heading-h3 text-ink mb-2">
              Book an Individual or Parent Consultation
            </h2>
            <p className="text-sm text-muted mb-6">
              Available online across India &amp; globally, or in person in Bengaluru.{" "}
              {SITE_CONFIG.placeholders.feeNote}
            </p>

            {SITE_CONFIG.bookingUrl ? (
              <div className="mb-8 overflow-hidden rounded-card-sm border border-sand bg-ivory">
                <iframe
                  src={SITE_CONFIG.bookingUrl}
                  title="ARS Wellness Center Appointment Scheduler"
                  className="h-[540px] w-full border-0"
                  loading="lazy"
                />
              </div>
            ) : (
              <div className="mb-7 rounded-card-sm border-l-[3px] border-gold border-y border-r border-y-sand border-r-sand bg-teal-mist p-4 text-xs text-muted">
                <span className="font-semibold text-teal-primary">
                  Direct Scheduling Placeholder:
                </span>{" "}
                Connect a Calendly or Cal.com link via{" "}
                <code className="font-mono text-ink">NEXT_PUBLIC_BOOKING_URL</code>{" "}
                to display an interactive calendar here, or use the consultation
                request form below.
              </div>
            )}

            <ConsultationForm />
          </div>
        )}

        {activeTab === "general" && (
          <div role="tabpanel">
            <h2 className="heading-h3 text-ink mb-2">Send a General Enquiry</h2>
            <p className="text-sm text-muted mb-6">
              Questions about psychometric assessments, parent workshops, speaking
              invitations or data requests.
            </p>
            <GeneralEnquiryForm />
          </div>
        )}

        {activeTab === "proposal" && (
          <div role="tabpanel">
            <h2 className="heading-h3 text-ink mb-2">
              Institutional Programme Proposal
            </h2>
            <p className="text-sm text-muted mb-6">
              For schools, PU/junior colleges, universities and Parent-Teacher
              Associations (PTA).
            </p>
            <InstitutionalForm />
          </div>
        )}
      </div>
    </div>
  );
}
