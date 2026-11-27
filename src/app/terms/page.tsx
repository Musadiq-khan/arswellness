import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/content/config";
import { LegalPageLayout } from "@/components/sections/LegalPageLayout";

export const metadata = buildPageMetadata({
  title: "Terms & Conditions | ARS Wellness Center",
  description:
    "Terms governing the use of ARS Wellness Center website, career counselling sessions, psychometric assessments and institutional programmes.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      breadcrumbLabel="Terms & Conditions"
      standfirst="Terms governing website use, guidance consultations, psychometric assessments and educational materials."
      lastUpdated="[Draft — Confirm Launch Date]"
      sections={[
        {
          id: "scope-of-guidance",
          heading: "1. Nature of Services",
          paragraphs: [
            "ARS Wellness Center provides career guidance, psychometric assessment interpretation, higher-education planning and developmental/emotional wellbeing counselling. All guidance is advisory and educational; final academic, institutional and career decisions remain the responsibility of the student and family.",
          ],
        },
        {
          id: "no-guarantees",
          heading: "2. No Admission or Outcome Guarantees",
          paragraphs: [
            "Psychometric assessments and counselling sessions inform decision-making; they do not predict or guarantee admissions, examination scores, scholarships, visas or employment outcomes.",
          ],
        },
        {
          id: "intellectual-property",
          heading: "3. Intellectual Property",
          paragraphs: [
            "All original articles, frameworks, workshop materials and visual assets published on this website belong to ARS Wellness Center unless otherwise attributed and may not be reproduced commercially without written permission.",
          ],
        },
        {
          id: "governing-law",
          heading: "4. Governing Law & Contact",
          paragraphs: [
            `These terms are governed by the laws of India, with jurisdiction in Bengaluru, Karnataka. Questions may be directed to ${SITE_CONFIG.email}.`,
          ],
        },
      ]}
    />
  );
}
