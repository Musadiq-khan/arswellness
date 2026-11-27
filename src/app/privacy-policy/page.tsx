import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/content/config";
import { LegalPageLayout } from "@/components/sections/LegalPageLayout";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | ARS Wellness Center",
  description:
    "How ARS Wellness Center handles enquiry forms, guardian consent for minors and psychometric confidentiality.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      breadcrumbLabel="Privacy Policy"
      standfirst="How ARS Wellness Center collects, protects and uses information submitted through consultations, assessments and institutional enquiries."
      lastUpdated="[Draft — Confirm Launch Date]"
      sections={[
        {
          id: "information-collected",
          heading: "1. Information Collected Through Forms",
          paragraphs: [
            "When you submit a consultation request, general enquiry, testimonial submission or institutional proposal form on this website, we collect only the contact and academic-stage details you voluntarily provide (such as name, phone number, email address, student grade/stage and enquiry notes).",
          ],
        },
        {
          id: "minors-data",
          heading: "2. Minors' Data & Guardian Consent",
          paragraphs: [
            "Because career guidance and student counselling frequently serve minors (learners under 18 years of age), submissions and assessment participation for minors require verifiable parent or legal-guardian consent. Parents or guardians may review or request deletion of their child's enquiry records at any time.",
          ],
        },
        {
          id: "assessment-confidentiality",
          heading: "3. Psychometric Assessment & Counselling Confidentiality",
          paragraphs: [
            "Psychometric assessment responses, interpretation notes and counselling discussions are treated as confidential professional records. They are not sold, rented or shared with third-party advertisers, universities or marketing brokers.",
            "In institutional (school or college) programmes, individual student details remain confidential unless explicit consent or recognised duty-of-care safety obligations require involvement of parents or designated pastoral authorities.",
          ],
        },
        {
          id: "third-party-tools",
          heading: "4. Third-Party Services & Analytics",
          paragraphs: [
            "Form forwarding, appointment scheduling (when enabled via Calendly/Cal.com) or optional analytics operate strictly through configured third-party providers governed by their respective privacy safeguards. No unnecessary tracking cookies are required to browse static pages.",
          ],
        },
        {
          id: "data-requests",
          heading: "5. Access, Correction & Deletion Requests",
          paragraphs: [
            `To request access to, correction of, or deletion of personal data held by ARS Wellness Center, please write to ${SITE_CONFIG.email} or call ${SITE_CONFIG.phoneDisplay}.`,
          ],
        },
      ]}
    />
  );
}
