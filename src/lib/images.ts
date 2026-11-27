// Single centralised image asset map so every visual slot can be swapped easily.
// CRITICAL: Do NOT generate or fabricate founder or testimonial faces.
// Founder portrait slots are flagged TODO: REPLACE WITH ORIGINAL until /public/brand/founder.jpg is supplied.

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  isPlaceholder: boolean;
  todoNote?: string;
}

export const IMAGES: Record<string, ImageAsset> = {
  founderHero: {
    // TODO: REPLACE WITH ORIGINAL — Place clean, high-resolution portrait at /public/brand/founder.jpg
    src: "/brand/founder.jpg",
    alt: "Saba Tasneem Ali, Counselling Psychologist and International Career Coach at ARS Wellness Center",
    width: 680,
    height: 850,
    isPlaceholder: true,
    todoNote: "TODO: REPLACE WITH ORIGINAL — Supply /public/brand/founder.jpg",
  },
  founderCandid: {
    // TODO: REPLACE WITH ORIGINAL — Place candid desk/consultation photograph at /public/brand/founder-desk.jpg
    src: "/brand/founder-desk.jpg",
    alt: "Saba Tasneem Ali in her counselling study at ARS Wellness Center, Bengaluru",
    width: 720,
    height: 840,
    isPlaceholder: true,
    todoNote: "TODO: REPLACE WITH ORIGINAL — Supply /public/brand/founder-desk.jpg",
  },
  logoMark: {
    // TODO: Optional — Supply /public/brand/logo.svg or /public/brand/logo.png
    src: "/brand/logo.svg",
    alt: "ARS Wellness Center leaf-and-figure emblem",
    width: 160,
    height: 48,
    isPlaceholder: false,
  },
  ogBanner: {
    src: "/images/og-ars-wellness.svg",
    alt: "ARS Wellness Center — Psychometric-Based Career Guidance & Counselling in Bengaluru",
    width: 1200,
    height: 630,
    isPlaceholder: false,
  },
};
