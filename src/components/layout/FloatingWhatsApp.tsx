"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, getContextualWhatsAppMessage } from "@/lib/utils";

export function FloatingWhatsApp() {
  const pathname = usePathname() || "/";
  const href = buildWhatsAppUrl(getContextualWhatsAppMessage(pathname));

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ARS Wellness Center on WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-teal-primary text-white shadow-teal-hover ring-2 ring-ivory/80 transition-transform duration-200 hover:scale-105 hover:bg-teal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:shadow-gold-glow"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
    </a>
  );
}
