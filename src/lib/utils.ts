import { SITE_CONFIG } from "@/content/config";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello Saba, I would like to enquire about career guidance / counselling at ARS Wellness Center.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export function getContextualWhatsAppMessage(pathname: string): string {
  if (pathname.startsWith("/schools-colleges")) {
    return "Hello Saba, I am reaching out regarding Career Guidance & Student Development programmes for our institution.";
  }
  if (pathname.startsWith("/psychometric-assessment")) {
    return "Hello Saba, I would like to learn more about booking a Psychometric Career Assessment at ARS Wellness Center.";
  }
  if (pathname.startsWith("/higher-education")) {
    return "Hello Saba, I would like to enquire about Higher Education planning (India / Abroad) at ARS Wellness Center.";
  }
  if (pathname.startsWith("/career-counselling")) {
    return "Hello Saba, I would like to book a Career Counselling session at ARS Wellness Center.";
  }
  if (pathname.startsWith("/student-parent-services")) {
    return "Hello Saba, I would like to enquire about Student & Parent Counselling services at ARS Wellness Center.";
  }
  return "Hello Saba, I would like to book a consultation at ARS Wellness Center, Bengaluru.";
}
