import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: string;
  temp?: "warm" | "cool";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  temp = "warm",
  align = "left",
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto text-center max-w-2xl" : "max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "eyebrow mb-3",
            temp === "cool" ? "text-gold-light" : "text-teal-primary"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "heading-h2",
          temp === "cool" ? "text-ivory" : "text-ink"
        )}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "mt-4 text-base md:text-lg leading-relaxed max-w-measure",
            align === "center" && "mx-auto",
            temp === "cool" ? "text-section-muted" : "text-muted"
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
