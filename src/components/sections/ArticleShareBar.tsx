"use client";

import React, { useState } from "react";
import { Check, Copy, MessageCircle, Share2 } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

export function ArticleShareBar({
  title,
  slug,
}: {
  title: string;
  slug: string;
}) {
  const [copied, setCopied] = useState(false);

  const getUrl = () =>
    typeof window !== "undefined"
      ? window.location.href
      : `https://arswellnesscenter.com/knowledge-hub/${slug}/`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(getUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored cleanly
    }
  };

  const urlEncoded = encodeURIComponent(
    `https://arswellnesscenter.com/knowledge-hub/${slug}/`
  );
  const titleEncoded = encodeURIComponent(title);

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-muted mr-1">
        <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
        Share
      </span>

      <button
        type="button"
        onClick={copyLink}
        className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-white px-3.5 py-1.5 text-xs font-medium text-ink hover:border-teal-primary"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy link</span>
          </>
        )}
      </button>

      <a
        href={buildWhatsAppUrl(
          `Thought you might find this guide helpful: "${title}" — https://arswellnesscenter.com/knowledge-hub/${slug}/`
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-white px-3.5 py-1.5 text-xs font-medium text-ink hover:border-teal-primary"
      >
        <MessageCircle className="h-3.5 w-3.5 text-teal-primary" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${urlEncoded}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-sand bg-white px-3.5 py-1.5 text-xs font-medium text-ink hover:border-teal-primary"
      >
        LinkedIn
      </a>

      <a
        href={`https://twitter.com/intent/tweet?text=${titleEncoded}&url=${urlEncoded}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-sand bg-white px-3.5 py-1.5 text-xs font-medium text-ink hover:border-teal-primary"
      >
        X
      </a>
    </div>
  );
}
