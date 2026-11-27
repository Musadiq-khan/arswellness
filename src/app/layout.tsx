import React from "react";
import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@/styles/globals.css";
import { SITE_CONFIG } from "@/content/config";
import {
  getFounderPersonSchema,
  getOrganizationSchema,
  getWebsiteSchema,
} from "@/lib/schema";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { MotionProvider } from "@/components/ui/MotionPrimitives";

export const viewport: Viewport = {
  themeColor: "#0F5B58",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Career Counsellor in Bangalore | ARS Wellness Center",
    template: "%s",
  },
  description:
    "Psychometric career assessment, career counselling and higher education guidance in Bengaluru and online, with Saba Tasneem Ali.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const globalSchemas = [
    getOrganizationSchema(),
    getFounderPersonSchema(),
    getWebsiteSchema(),
  ];

  return (
    <html lang="en-IN">
      <body className="min-h-screen flex flex-col bg-ivory text-ink antialiased selection:bg-turquoise/25 selection:text-teal-midnight">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {globalSchemas.map((schema, idx) => (
          <script
            key={idx}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}

        <MotionProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}
