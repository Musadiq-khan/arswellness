import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/content/config";
import { LegalPageLayout } from "@/components/sections/LegalPageLayout";

export const metadata = buildPageMetadata({
  title: "Professional Scope & Disclaimer | ARS Wellness Center",
  description:
    "Clear distinction between career counselling, wellbeing counselling and overseas education consultancy at ARS Wellness Center.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      title="Professional Scope & Disclaimer"
      breadcrumbLabel="Professional Scope & Disclaimer"
      standfirst="Transparent boundaries distinguishing career counselling, emotional wellbeing support and higher-education guidance."
      lastUpdated="[Draft — Confirm Launch Date]"
      sections={[
        {
          id: "career-counselling-scope",
          heading: "1. Career Counselling & Psychometric Assessment",
          paragraphs: [
            "Career counselling and psychometric interpretation at ARS Wellness Center provide structured educational and career clarity. Assessments inform decisions; they are never a prediction, diagnosis or guarantee of future career success.",
          ],
        },
        {
          id: "wellbeing-vs-clinical",
          heading: "2. Psychological Wellbeing vs. Emergency / Clinical Care",
          paragraphs: [
            "Personal, academic and emotional wellbeing counselling addresses developmental concerns such as exam stress, study focus, motivation and life transitions. It is not emergency psychiatric care, medical diagnosis or inpatient clinical treatment.",
            `If you or someone you know is experiencing an acute mental health emergency, please seek immediate medical assistance or contact a crisis helpline (${SITE_CONFIG.placeholders.crisisHelpline}).`,
          ],
        },
        {
          id: "overseas-boundaries",
          heading: "3. Higher Education & Overseas Guidance Boundaries",
          paragraphs: [
            "Higher education and overseas consultancy at ARS Wellness Center covers academic exploration, course and university shortlisting, SOP/CV guidance and pre-departure orientation. Any legal, immigration, visa-filing, financial advisory or formal admissions-representation services requiring licensed or authorised professionals are performed exclusively by those third parties.",
          ],
        },
      ]}
    />
  );
}
