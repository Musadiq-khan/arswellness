import React from "react";
import { cn } from "@/lib/utils";

export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-card-sm bg-parchment/80 border border-sand/60",
        className
      )}
    />
  );
}
