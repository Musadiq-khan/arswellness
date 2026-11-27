import React from "react";
import { AlertCircle, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface CalloutProps {
  title: string;
  children: React.ReactNode;
  variant?: "practice" | "caution";
  temp?: "warm" | "cool";
  className?: string;
}

export function Callout({
  title,
  children,
  variant = "practice",
  temp = "warm",
  className = "",
}: CalloutProps) {
  const Icon = variant === "caution" ? AlertCircle : ShieldCheck;

  return (
    <aside
      role="note"
      className={cn(
        "rounded-r-card-sm border-l-[3px] border-gold p-5 md:p-6",
        temp === "cool"
          ? "bg-teal-midnight/80 border-y border-r border-y-teal-line border-r-teal-line text-ivory"
          : "bg-teal-mist border-y border-r border-y-sand border-r-sand text-ink",
        className
      )}
    >
      <div className="flex items-start gap-3.5">
        <Icon
          className={cn(
            "mt-0.5 h-5 w-5 shrink-0",
            temp === "cool" ? "text-gold" : "text-teal-primary"
          )}
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <div>
          <p
            className={cn(
              "text-sm font-semibold tracking-wide",
              temp === "cool" ? "text-gold-light" : "text-teal-primary"
            )}
          >
            {title}
          </p>
          <div
            className={cn(
              "mt-1.5 text-sm leading-relaxed",
              temp === "cool" ? "text-section-muted" : "text-muted"
            )}
          >
            {children}
          </div>
        </div>
      </div>
    </aside>
  );
}
