import React from "react";
import { cn } from "@/lib/utils";
import { PROCESS_STEPS } from "@/content/config";

interface StepTimelineProps {
  compact?: boolean;
  temp?: "warm" | "cool";
}

export function StepTimeline({
  compact = false,
  temp = "warm",
}: StepTimelineProps) {
  if (compact) {
    // Homepage 7-step horizontal connected view (desktop) / vertical timeline (mobile)
    return (
      <div className="relative">
        {/* Horizontal dashed gold connector on desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-7 left-6 right-6 border-t border-dashed border-gold/75"
        />
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-7 relative">
          {PROCESS_STEPS.map((item) => (
            <li
              key={item.step}
              className="relative flex flex-col items-start rounded-card-sm border border-sand bg-white/80 p-5 lg:p-4 shadow-teal-rest"
            >
              <span
                className={cn(
                  "relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-gold bg-ivory font-serif text-xl font-medium text-teal-primary"
                )}
              >
                0{item.step}
              </span>
              <h3 className="mt-4 font-serif text-base font-medium text-ink leading-snug">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {item.shortDesc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  // Full vertical timeline for /our-process
  return (
    <ol className="relative space-y-6 before:absolute before:left-6 before:top-4 before:bottom-4 before:w-px before:border-l before:border-dashed before:border-gold/70">
      {PROCESS_STEPS.map((item) => (
        <li
          key={item.step}
          className="relative pl-16 sm:pl-20"
        >
          <span
            className={cn(
              "absolute left-0 top-1 flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-gold font-serif text-xl font-medium",
              temp === "cool"
                ? "bg-teal-midnight text-gold"
                : "bg-ivory text-teal-primary"
            )}
          >
            0{item.step}
          </span>

          <div className="rounded-card border border-sand bg-white p-6 sm:p-8 shadow-teal-rest">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="heading-h3 text-ink">{item.title}</h3>
              <span className="rounded-full bg-teal-mist border border-sand px-3 py-1 text-xs font-medium text-teal-primary">
                {item.durationPlaceholder}
              </span>
            </div>
            <p className="mt-2 text-sm font-medium text-teal-primary">
              {item.shortDesc}
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 border-t border-sand pt-4 text-sm">
              <div>
                <p className="eyebrow text-muted mb-1">What Happens</p>
                <p className="text-muted leading-relaxed">{item.whatHappens}</p>
              </div>
              <div>
                <p className="eyebrow text-muted mb-1">What You Receive</p>
                <p className="text-ink font-medium leading-relaxed">
                  {item.whatYouReceive}
                </p>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
