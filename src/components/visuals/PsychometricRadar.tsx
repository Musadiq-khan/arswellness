import React from "react";

interface PsychometricRadarProps {
  className?: string;
}

/**
 * Four-axis Psychometric Profile Radar SVG.
 * Follows the Cool-Page / Warm-Accent visual rule from the reference video:
 * Midnight/Deep Teal base with luminous Champagne Gold strokes and focal nodes.
 */
export function PsychometricRadar({ className = "" }: PsychometricRadarProps) {
  return (
    <div
      className={`relative rounded-card border border-teal-line bg-teal-midnight/85 p-6 md:p-8 shadow-cool-rest ${className}`}
    >
      <div className="flex items-center justify-between border-b border-teal-line pb-3 mb-4">
        <span className="eyebrow text-gold-light">Illustrative Profile Map</span>
        <span className="text-[11px] font-medium text-section-muted">
          4 Core Dimensions
        </span>
      </div>

      <svg
        viewBox="0 0 420 360"
        className="w-full h-auto"
        role="img"
        aria-label="Four-axis psychometric profile radar showing Aptitude, Interests, Personality, and Work Values"
      >
        <defs>
          <radialGradient id="goldPolygonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C9A24B" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#C9A24B" stopOpacity="0.06" />
          </radialGradient>
        </defs>

        {/* Concentric diamond / octagonal rings */}
        {[120, 90, 60, 30].map((r, idx) => (
          <polygon
            key={r}
            points={`210,${180 - r} ${210 + r},180 210,${180 + r} ${210 - r},180`}
            fill="none"
            stroke="#1E5C59"
            strokeWidth={idx === 0 ? "1.4" : "1"}
            strokeDasharray={idx % 2 === 1 ? "3 4" : undefined}
          />
        ))}

        {/* Diagonal secondary reference ring */}
        <circle
          cx="210"
          cy="180"
          r="95"
          fill="none"
          stroke="#2BB3AE"
          strokeOpacity="0.16"
          strokeWidth="1"
        />

        {/* Primary four axes */}
        <line x1="210" y1="52" x2="210" y2="308" stroke="#1E5C59" strokeWidth="1.25" />
        <line x1="82" y1="180" x2="338" y2="180" stroke="#1E5C59" strokeWidth="1.25" />

        {/* Luminous Champagne Gold Radar Polygon (Warm focal on Cool canvas) */}
        <polygon
          points="210,78 308,180 210,272 118,180"
          fill="url(#goldPolygonGlow)"
          stroke="#C9A24B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Subtle inner pale gold specular highlight */}
        <polygon
          points="210,104 282,180 210,248 144,180"
          fill="none"
          stroke="#E9D9A8"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Focal Gold Nodes */}
        {[
          { cx: 210, cy: 78 },
          { cx: 308, cy: 180 },
          { cx: 210, cy: 272 },
          { cx: 118, cy: 180 },
        ].map((pt, i) => (
          <g key={i}>
            <circle cx={pt.cx} cy={pt.cy} r="9" fill="#C9A24B" fillOpacity="0.22" />
            <circle
              cx={pt.cx}
              cy={pt.cy}
              r="4.5"
              fill="#C9A24B"
              stroke="#FBF7EE"
              strokeWidth="1.5"
            />
          </g>
        ))}

        {/* Center origin */}
        <circle cx="210" cy="180" r="3" fill="#E9D9A8" />

        {/* Axis Labels */}
        <text
          x="210"
          y="28"
          textAnchor="middle"
          fill="#FBF7EE"
          fontSize="14"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          APTITUDE
        </text>
        <text
          x="210"
          y="44"
          textAnchor="middle"
          fill="#C9A24B"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Cognitive Strengths
        </text>

        <text
          x="350"
          y="176"
          textAnchor="start"
          fill="#FBF7EE"
          fontSize="14"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          INTERESTS
        </text>
        <text
          x="350"
          y="193"
          textAnchor="start"
          fill="#C9A24B"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Curiosity Domains
        </text>

        <text
          x="210"
          y="334"
          textAnchor="middle"
          fill="#FBF7EE"
          fontSize="14"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          PERSONALITY
        </text>
        <text
          x="210"
          y="350"
          textAnchor="middle"
          fill="#C9A24B"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Work Style &amp; Resilience
        </text>

        <text
          x="70"
          y="176"
          textAnchor="end"
          fill="#FBF7EE"
          fontSize="14"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          VALUES
        </text>
        <text
          x="70"
          y="193"
          textAnchor="end"
          fill="#C9A24B"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Work Motivators
        </text>
      </svg>

      <p className="mt-3 text-center text-xs text-section-muted">
        Illustrative 4-axis visual — individual profiles are interpreted one-to-one by Saba Tasneem Ali.
      </p>
    </div>
  );
}
