import React from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id?: string;
  temp: "warm" | "cool";
  surface?: "ivory" | "parchment" | "mist" | "midnight" | "deep-teal";
  compact?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Enforces the Warm-Page/Cool-Accent & Cool-Page/Warm-Accent temperature system
 * via data-temp and data-surface attributes in one place.
 */
export function SectionWrapper({
  id,
  temp,
  surface,
  compact = false,
  className = "",
  children,
}: SectionWrapperProps) {
  const resolvedSurface =
    surface || (temp === "warm" ? "ivory" : "midnight");

  return (
    <section
      id={id}
      data-temp={temp}
      data-surface={resolvedSurface}
      className={cn(
        "relative overflow-x-clip",
        temp === "cool" && "cool-grain cool-topo",
        compact ? "py-10 md:py-14" : "section-pad",
        className
      )}
    >
      <div className="mx-auto w-full max-w-studio px-5 sm:px-8 lg:px-10">
        {children}
      </div>
    </section>
  );
}
