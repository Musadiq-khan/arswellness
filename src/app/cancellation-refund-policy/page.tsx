import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/content/config";
import { LegalPageLayout } from "@/components/sections/LegalPageLayout";

export const metadata = buildPageMetadata({
  title: "Cancellation & Refund Policy | ARS Wellness Center",
  description:
    "Draft rescheduling, cancellation and psychometric assessment refund policy for ARS Wellness Center consultations.",
  path: "/cancellation-refund-policy",
});

export default function CancellationRefundPage() {
  return (
    <LegalPageLayout
      title="Cancellation & Refund Policy"
      breadcrumbLabel="Cancellation & Refund Policy"
      standfirst="Draft guidelines for rescheduling, cancelling individual consultations, psychometric assessment links and institutional bookings."
      lastUpdated="[Draft — Pending Owner Confirmation]"
      sections={[
        {
          id: "rescheduling",
          heading: "1. Rescheduling Individual Consultations",
          paragraphs: [
            "[CONFIRM WINDOW WITH OWNER — e.g., Sessions may be rescheduled once at no additional charge when requested at least 24 hours before the scheduled appointment via WhatsApp or email.]",
          ],
        },
        {
          id: "psychometric-licenses",
          heading: "2. Psychometric Assessment Links",
          paragraphs: [
            "[CONFIRM WITH OWNER — Once a third-party psychometric assessment licence/link has been generated or activated by the student, that assessment fee is typically non-refundable, though interpretation debriefs can be rescheduled.]",
          ],
        },
        {
          id: "institutional-bookings",
          heading: "3. School & College Programmes",
          paragraphs: [
            "Cancellation and rescheduling terms for workshops, cohort testing and annual institutional partnerships are governed by the signed institutional proposal.",
          ],
        },
        {
          id: "contact-refunds",
          heading: "4. Requesting Changes",
          paragraphs: [
            `To reschedule or request clarification on a booking, contact ${SITE_CONFIG.phoneDisplay} or email ${SITE_CONFIG.email}.`,
          ],
        },
      ]}
    />
  );
}
