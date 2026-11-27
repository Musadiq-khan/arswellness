import React from "react";

export function BrandLogoMark({
  className = "h-10 w-10",
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  const stemStroke = variant === "dark" ? "#FBF7EE" : "#0F5B58";
  const ringStroke = "#C9A24B";
  const leftLeaf = variant === "dark" ? "#2BB3AE" : "#0F5B58";
  const rightLeaf = variant === "dark" ? "#C9A24B" : "#2BB3AE";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="29"
        stroke={ringStroke}
        strokeWidth="1.25"
        strokeOpacity="0.75"
      />
      <path
        d="M32 47C32 36 32 28 32 21"
        stroke={stemStroke}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle
        cx="32"
        cy="15.5"
        r="3.4"
        fill={variant === "dark" ? "#C9A24B" : "#2BB3AE"}
      />
      <path
        d="M32 39C23 38 17 31 18 22C25 23 31 29 32 39Z"
        fill={leftLeaf}
        fillOpacity="0.92"
      />
      <path
        d="M32 34C40 33 46 27 45 19C38 20 33 25 32 34Z"
        fill={rightLeaf}
        fillOpacity="0.9"
      />
      <path
        d="M16 48.5C22.5 52.5 41.5 52.5 48 48.5"
        stroke={ringStroke}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LeafWatermark({
  className = "",
  variant = "warm",
}: {
  className?: string;
  variant?: "warm" | "cool";
}) {
  const stroke = variant === "cool" ? "#C9A24B" : "#0F5B58";
  const fill = variant === "cool" ? "#2BB3AE" : "#2BB3AE";
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none motion-safe:animate-watermark-drift ${className}`}
    >
      <circle
        cx="210"
        cy="210"
        r="190"
        stroke={stroke}
        strokeWidth="1"
        strokeOpacity="0.16"
        strokeDasharray="6 8"
      />
      <path
        d="M210 340V125"
        stroke={stroke}
        strokeWidth="3"
        strokeOpacity="0.18"
        strokeLinecap="round"
      />
      <circle cx="210" cy="95" r="14" fill={stroke} fillOpacity="0.12" />
      <path
        d="M210 275C130 268 84 212 92 142C154 150 200 198 210 275Z"
        fill={stroke}
        fillOpacity="0.08"
      />
      <path
        d="M210 236C284 230 326 180 318 118C262 124 220 168 210 236Z"
        fill={fill}
        fillOpacity="0.09"
      />
      <path
        d="M96 346C150 374 270 374 324 346"
        stroke="#C9A24B"
        strokeWidth="2"
        strokeOpacity="0.22"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GoldSwooshDivider({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 44"
        fill="none"
        preserveAspectRatio="none"
        className={`w-full h-7 md:h-10 ${flip ? "rotate-180" : ""}`}
      >
        <path
          d="M0 36C360 4 1080 4 1440 36"
          stroke="#C9A24B"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
        <path
          d="M0 40C420 14 1020 14 1440 40"
          stroke="#E9D9A8"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
      </svg>
    </div>
  );
}
