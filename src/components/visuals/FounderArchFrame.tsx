"use client";

import React, { useState } from "react";
import { FOUNDER_INFO } from "@/content/config";
import { BrandLogoMark } from "./BrandMarks";

interface FounderArchFrameProps {
  src?: string;
  alt?: string;
  variant?: "hero" | "candid";
  showFloatingCard?: boolean;
  className?: string;
}

/**
 * Signature Arch-Top Portrait Frame.
 * Displays the real photograph when /public/brand/founder.jpg (or founder-desk.jpg) is supplied.
 * Never fabricates or generates a human face—when no file is present, renders an editorial
 * architectural arch placeholder clearly marked TODO: REPLACE WITH ORIGINAL.
 */
export function FounderArchFrame({
  src = "/brand/founder.jpg",
  alt = `${FOUNDER_INFO.name} — ${FOUNDER_INFO.shortTitle}`,
  variant = "hero",
  showFloatingCard = true,
  className = "",
}: FounderArchFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className={`relative mx-auto w-full max-w-[420px] ${className}`}>
      {/* Subtle cool radial glow behind arch on warm canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-5 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(43,179,174,0.16),rgba(15,91,88,0.04)_55%,transparent_75%)]"
      />

      {/* Thin offset champagne-gold editorial hairline arch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -top-3 bottom-3 left-3 arch-frame border border-gold/55"
      />

      <div className="relative overflow-hidden arch-frame border border-sand bg-parchment shadow-teal-rest aspect-[4/5]">
        {!imgFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            width={680}
            height={850}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          /* Intentional editorial placeholder (NO fake human face) using the video's warm-base / cool-focal contrast */
          <div className="relative flex h-full w-full flex-col items-center justify-between bg-gradient-to-b from-ivory via-parchment to-[#EAE1CD] p-6 md:p-8 text-center">
            {/* Corner studio micro-label */}
            <div className="flex w-full items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              <span>{variant === "hero" ? "Founder Portrait" : "Studio Portrait"}</span>
              <span>Bengaluru</span>
            </div>

            {/* Distinct Cool Focal Accent inside the Warm Arch (Video principle: Cool Focal on Warm Page) */}
            <div className="relative my-auto flex flex-col items-center">
              <div className="relative flex h-36 w-36 md:h-44 md:w-44 items-center justify-center rounded-full bg-teal-primary shadow-teal-hover ring-4 ring-turquoise/25">
                <div className="absolute inset-2 rounded-full border border-turquoise/45" />
                <div className="flex flex-col items-center text-ivory">
                  <BrandLogoMark variant="dark" className="h-14 w-14 mb-1.5" />
                  <span className="font-serif text-lg tracking-wide text-ivory">
                    S. T. A.
                  </span>
                </div>
              </div>
              <p className="mt-5 font-serif text-xl font-medium text-ink">
                {FOUNDER_INFO.name}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-teal-primary">
                {FOUNDER_INFO.experienceDisplay} Years Experience
              </p>
            </div>

            {/* Clear developer/owner replacement notice */}
            <div className="w-full rounded-xl border border-sand bg-ivory/90 px-3.5 py-2.5 text-[11px] leading-snug text-muted">
              <span className="font-semibold text-teal-primary">
                TODO: Replace with original portrait
              </span>
              <span className="block mt-0.5 text-[10px]">
                Add <code className="font-mono text-ink">/public{src}</code> (no AI faces used)
              </span>
            </div>
          </div>
        )}
      </div>

      {showFloatingCard && (
        <div className="relative -mt-8 mx-4 md:mx-0 md:absolute md:-bottom-5 md:-left-6 md:right-8 rounded-card-sm border border-sand bg-white/95 backdrop-blur-sm px-5 py-3.5 shadow-teal-rest">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-serif text-base font-medium text-ink leading-tight">
                {FOUNDER_INFO.name}
              </p>
              <p className="mt-0.5 text-xs text-muted">
                {FOUNDER_INFO.shortTitle}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-teal-mist border border-sand px-3 py-1 text-[11px] font-semibold text-teal-primary">
              {FOUNDER_INFO.experienceDisplay} yrs
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
