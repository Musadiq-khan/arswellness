import React from "react";
import { CountUpNumber } from "./MotionPrimitives";
import { cn } from "@/lib/utils";

interface StatBlockProps {
  value?: number;
  suffix?: string;
  displayLabel: string;
  caption: string;
  temp?: "warm" | "cool";
  className?: string;
}

export function StatBlock({
  value,
  suffix = "",
  displayLabel,
  caption,
  temp = "warm",
  className = "",
}: StatBlockProps) {
  return (
    <div className={cn("flex flex-col justify-between py-2", className)}>
      <div
        className={cn(
          "font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium leading-none tracking-tight",
          temp === "cool" ? "text-gold" : "text-teal-primary"
        )}
      >
        {typeof value === "number" ? (
          <CountUpNumber target={value} suffix={suffix} />
        ) : (
          <span>{displayLabel}</span>
        )}
      </div>
      <p
        className={cn(
          "mt-3 text-sm leading-relaxed",
          temp === "cool" ? "text-section-muted" : "text-muted"
        )}
      >
        {caption}
      </p>
    </div>
  );
}
