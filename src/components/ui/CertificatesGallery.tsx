"use client";

import React, { useEffect, useState } from "react";
import { Award, Eye, X } from "lucide-react";
import { CERTIFICATES_PLACEHOLDERS } from "@/content/config";

export function CertificatesGallery() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = CERTIFICATES_PLACEHOLDERS.find((c) => c.id === selectedId);

  useEffect(() => {
    if (!selectedId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId]);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        {CERTIFICATES_PLACEHOLDERS.map((cert) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => setSelectedId(cert.id)}
            className="group text-left rounded-card border border-sand bg-white p-6 shadow-teal-rest transition-all hover:-translate-y-0.5 hover:shadow-teal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-sand bg-teal-mist text-teal-primary">
                <Award className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-parchment px-2.5 py-1 text-[11px] font-medium text-muted">
                <Eye className="h-3 w-3" aria-hidden="true" />
                Preview
              </span>
            </div>
            <h3 className="mt-4 font-serif text-lg font-medium text-ink group-hover:text-teal-primary">
              {cert.title}
            </h3>
            <p className="mt-1 text-xs text-muted">{cert.subtitle}</p>
            <p className="mt-2 text-[11px] font-medium text-teal-primary">
              {cert.status}
            </p>
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-teal-midnight/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelectedId(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-card border border-sand bg-ivory p-8 text-ink shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="Close certificate preview"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-sand bg-white text-ink hover:border-teal-primary"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="eyebrow text-teal-primary">Credential Placeholder</span>
            <h3 className="heading-h3 text-ink mt-2">{selected.title}</h3>
            <div className="mt-6 flex aspect-[4/3] flex-col items-center justify-center rounded-card-sm border border-dashed border-gold bg-parchment/70 p-6 text-center">
              <Award className="h-10 w-10 text-teal-primary mb-3" aria-hidden="true" />
              <p className="font-serif text-base text-ink">
                Official Credential Scan Pending Upload
              </p>
              <p className="mt-2 text-xs text-muted max-w-xs">
                Replace this placeholder with the scanned certificate file in{" "}
                <code className="font-mono text-ink">/public/brand/</code>.
                Never fabricate or auto-generate certificates.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
