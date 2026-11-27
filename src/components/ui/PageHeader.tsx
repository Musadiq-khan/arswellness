import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: React.ReactNode;
  standfirst: string;
  temp?: "warm" | "cool";
  actions?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  standfirst,
  temp = "warm",
  actions,
  rightSlot,
}: PageHeaderProps) {
  return (
    <header
      data-temp={temp}
      data-surface={temp === "warm" ? "mist" : "midnight"}
      className={cn(
        "relative overflow-hidden border-b",
        temp === "cool"
          ? "cool-grain cool-topo border-teal-line pt-10 pb-14 md:pt-14 md:pb-20"
          : "border-sand pt-10 pb-12 md:pt-14 md:pb-16"
      )}
    >
      <div className="mx-auto w-full max-w-studio px-5 sm:px-8 lg:px-10">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
            <li>
              <Link
                href="/"
                className={cn(
                  "hover:underline underline-offset-4",
                  temp === "cool" ? "text-section-muted hover:text-gold" : "text-muted hover:text-teal-primary"
                )}
              >
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="flex items-center gap-1.5">
                <ChevronRight
                  className={cn(
                    "h-3.5 w-3.5",
                    temp === "cool" ? "text-gold/60" : "text-muted/60"
                  )}
                  aria-hidden="true"
                />
                {crumb.href && idx < breadcrumbs.length - 1 ? (
                  <Link
                    href={crumb.href}
                    className={cn(
                      "hover:underline underline-offset-4",
                      temp === "cool" ? "text-section-muted hover:text-gold" : "text-muted hover:text-teal-primary"
                    )}
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span
                    aria-current="page"
                    className={cn(
                      "font-semibold",
                      temp === "cool" ? "text-gold-light" : "text-teal-primary"
                    )}
                  >
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div
          className={cn(
            "grid gap-10 items-center",
            rightSlot ? "lg:grid-cols-12" : "grid-cols-1"
          )}
        >
          <div className={rightSlot ? "lg:col-span-7" : "max-w-3xl"}>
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
            <h1
              className={cn(
                "heading-display",
                temp === "cool" ? "text-ivory" : "text-ink"
              )}
            >
              {title}
            </h1>
            <div className="my-5 h-[1px] w-24 bg-gold/80" aria-hidden="true" />
            <p
              className={cn(
                "text-base md:text-lg leading-relaxed max-w-measure",
                temp === "cool" ? "text-section-muted" : "text-muted"
              )}
            >
              {standfirst}
            </p>
            {actions && <div className="mt-7 flex flex-wrap gap-3.5">{actions}</div>}
          </div>

          {rightSlot && <div className="lg:col-span-5">{rightSlot}</div>}
        </div>
      </div>
    </header>
  );
}
