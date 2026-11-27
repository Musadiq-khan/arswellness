import { FOUNDER_INFO, SITE_CONFIG } from "@/content/config";

const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");

export function getOrganizationSchema() {
  const sameAs = Object.values(SITE_CONFIG.socials).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness", "Organization"],
    "@id": `${baseUrl}/#organization`,
    name: SITE_CONFIG.name,
    description:
      "Psychometric-based career guidance, personalised counselling and higher education planning in Bengaluru and online.",
    url: baseUrl,
    telephone: "+91-93411-44416",
    email: SITE_CONFIG.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_CONFIG.city,
      addressRegion: SITE_CONFIG.region,
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Bengaluru" },
      { "@type": "Country", name: "India" },
    ],
    founder: {
      "@id": `${baseUrl}/#founder`,
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function getFounderPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseUrl}/#founder`,
    name: FOUNDER_INFO.name,
    jobTitle: FOUNDER_INFO.shortTitle,
    description: FOUNDER_INFO.bioSummary,
    worksFor: {
      "@id": `${baseUrl}/#organization`,
    },
    hasCredential: FOUNDER_INFO.credentials.map((cred) => ({
      "@type": "EducationalOccupationalCredential",
      name: cred,
    })),
    knowsAbout: [...FOUNDER_INFO.expertise],
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: SITE_CONFIG.name,
    potentialAction: {
      "@type": "SearchAction",
      target: `${baseUrl}/knowledge-hub/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path === "/" ? "/" : `${item.path.replace(/\/$/, "")}/`}`,
    })),
  };
}

export function getFAQSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getServiceSchema(params: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    description: params.description,
    serviceType: params.serviceType,
    url: `${baseUrl}${params.path.replace(/\/$/, "")}/`,
    provider: {
      "@id": `${baseUrl}/#organization`,
    },
    areaServed: ["Bengaluru", "India"],
  };
}

export function getArticleSchema(params: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.title,
    description: params.description,
    datePublished: params.publishedAt,
    articleSection: params.category,
    mainEntityOfPage: `${baseUrl}/knowledge-hub/${params.slug}/`,
    author: {
      "@type": "Person",
      name: FOUNDER_INFO.name,
      jobTitle: FOUNDER_INFO.shortTitle,
    },
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
  };
}
