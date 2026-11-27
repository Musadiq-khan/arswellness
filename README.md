# ARS Wellness Center — Website

Psychology-led career guidance, psychometric career assessment, higher education planning (India & abroad), student & parent counselling, and institutional partnerships for schools and colleges — led by **Saba Tasneem Ali** in Bengaluru.

## Tech Stack
- **Framework**: Next.js 15 (App Router, static export via `output: "export"`) + TypeScript
- **Styling**: Tailwind CSS + custom temperature theme system (`data-temp="warm"` / `data-temp="cool"`)
- **Typography**: Self-hosted `@fontsource-variable/fraunces` & `@fontsource/plus-jakarta-sans`
- **Icons & Motion**: `lucide-react`, `framer-motion` (`LazyMotion`)
- **Forms & Validation**: `react-hook-form` + `zod`

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Build & Type/Lint Checks

```bash
npm run typecheck
npm run lint
npm run build
```

Static output is generated into `/out`.

## Environment Variables
Copy `.env.example` to `.env.local` and configure:
- `NEXT_PUBLIC_SITE_URL` — Canonical site URL (e.g. `https://arswellnesscenter.com`)
- `NEXT_PUBLIC_FORM_ENDPOINT` — Formspree, EmailJS, or serverless form endpoint (if unset, forms present a pre-filled `mailto:` and WhatsApp fallback)
- `NEXT_PUBLIC_BOOKING_URL` — Optional Calendly / Cal.com embed URL
- `NEXT_PUBLIC_MAPS_EMBED_URL` — Optional Google Maps embed URL
- `NEXT_PUBLIC_GA_ID` — Optional analytics measurement ID
- `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_YOUTUBE_URL`, `NEXT_PUBLIC_FACEBOOK_URL` — Social URLs (hidden automatically when empty)

## Owner Assets & Pre-Launch Checklist (`CONFIRM` / `TODO`)
1. **Founder Portraits (`/public/brand/`)**:
   - Add `/public/brand/founder.jpg` (high-resolution original portrait; never AI-generated)
   - Add `/public/brand/founder-desk.jpg` (candid consultation / desk photo)
   - Optional: replace `/public/brand/logo.svg` with final high-res vector logo
2. **Certificates Gallery**: Upload scanned qualification/credential images and update `CERTIFICATES_PLACEHOLDERS` in `src/content/config.ts`.
3. **Institutional Brochure PDF**: Replace placeholder `/public/downloads/ARS-School-College-Programme-Overview.pdf` with the designed institutional brochure.
4. **Verify `CONFIRM` items in `src/content/config.ts`**:
   - `"1,000+ students & families guided"` and `"Collaborated with leading schools & colleges"`
   - Email address `arswellnesscenter@gmail.com`
   - Office hours, studio neighbourhood/address, fee phrasing, and local crisis helpline numbers
5. **Reviews & Draft Articles**:
   - Replace `PLACEHOLDER_TESTIMONIALS` once verified, consented reviews are approved.
   - Review the 9 starter articles in `src/content/posts.ts` (`isDraft: true`) and legal draft pages (`/privacy-policy`, `/terms`, `/cancellation-refund-policy`, `/disclaimer`).
