import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CredentialChipProps {
  label: string;
  temp?: "warm" | "cool";
  className?: string;
}

export function CredentialChip({
  label,
  temp = "warm",
  className = "",
}: CredentialChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-medium",
        temp === "cool"
          ? "border-gold/40 bg-teal-midnight/60 text-ivory"
          : "border-sand bg-teal-mist text-ink",
        className
      )}
    >
      <Check
        className={cn(
          "h-3.5 w-3.5 shrink-0",
          temp === "cool" ? "text-gold" : "text-teal-primary"
        )}
        strokeWidth={2.25}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
