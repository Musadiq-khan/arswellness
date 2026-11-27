import React from "react";

export function RoadmapIllustration() {
  const milestones = [
    { step: "01", title: "Self-Discovery", detail: "Profile & psychometric clarity" },
    { step: "02", title: "Stream & Subjects", detail: "NEP-aligned combinations" },
    { step: "03", title: "Degree Clusters", detail: "India & global eligibility" },
    { step: "04", title: "Skill Readiness", detail: "Projects, internships & habits" },
    { step: "05", title: "Applications", detail: "Balanced shortlist & SOPs" },
  ];

  return (
    <div className="rounded-card border border-teal-line bg-teal-midnight p-6 sm:p-8 text-ivory shadow-cool-rest cool-grain">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-teal-line pb-4 mb-6">
        <span className="eyebrow text-gold-light">Illustrative Career Roadmap</span>
        <span className="text-xs text-section-muted">Tailored per student</span>
      </div>

      <div className="relative grid gap-4 sm:grid-cols-5">
        {milestones.map((m, idx) => (
          <div
            key={m.step}
            className="relative rounded-card-sm border border-teal-line bg-teal-primary/35 p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-serif text-lg text-gold font-medium">
                {m.step}
              </span>
              {idx < milestones.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden sm:block h-px w-6 bg-gold/60"
                />
              )}
            </div>
            <p className="font-serif text-base font-medium text-ivory">
              {m.title}
            </p>
            <p className="mt-1 text-xs text-section-muted leading-relaxed">
              {m.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
