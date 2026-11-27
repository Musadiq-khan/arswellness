import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Globe,
  HeartHandshake,
  Radar,
  Sparkles,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS = {
  compass: Compass,
  radar: Radar,
  "heart-handshake": HeartHandshake,
  users: Users,
  globe: Globe,
  sparkles: Sparkles,
} as const;

export type ServiceIconName = keyof typeof ICONS;

interface ServiceCardProps {
  href: string;
  title: string;
  description: string;
  icon: ServiceIconName;
  temp?: "warm" | "cool";
  indexLabel?: string;
}

export function ServiceCard({
  href,
  title,
  description,
  icon,
  temp = "warm",
  indexLabel,
}: ServiceCardProps) {
  const Icon = ICONS[icon];

  return (
    <Link
      href={href}
      className={cn(
        "group relative flex h-full flex-col justify-between rounded-card border p-7 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
        temp === "cool"
          ? "border-teal-line bg-teal-midnight/70 text-ivory hover:border-gold/60 shadow-cool-rest"
          : "border-sand bg-white text-ink shadow-teal-rest hover:shadow-teal-hover hover:border-teal-primary/35"
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <div
            className={cn(
              "flex h-14 w-14 items-center justify-center rounded-full border transition-colors duration-200",
              temp === "cool"
                ? "border-gold bg-transparent text-gold group-hover:bg-gold/10"
                : "border-sand bg-teal-mist text-teal-primary group-hover:bg-teal-primary group-hover:text-ivory group-hover:border-teal-primary"
            )}
          >
            <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
          </div>
          {indexLabel && (
            <span
              className={cn(
                "text-[11px] font-semibold tracking-[0.14em]",
                temp === "cool" ? "text-gold-light/75" : "text-muted/75"
              )}
            >
              {indexLabel}
            </span>
          )}
        </div>

        <h3
          className={cn(
            "heading-h3 mt-6",
            temp === "cool" ? "text-ivory" : "text-ink"
          )}
        >
          {title}
        </h3>
        <p
          className={cn(
            "mt-3 text-[15px] leading-relaxed line-clamp-3",
            temp === "cool" ? "text-section-muted" : "text-muted"
          )}
        >
          {description}
        </p>
      </div>

      <div
        className={cn(
          "mt-6 inline-flex items-center gap-2 text-sm font-semibold",
          temp === "cool" ? "text-gold" : "text-teal-primary"
        )}
      >
        <span>Learn more</span>
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
