"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Mail, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/content/config";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/utils";
import { StudioButton } from "@/components/ui/Button";

export interface SubmitOutcome {
  state: "idle" | "submitting" | "success" | "fallback" | "error";
  mailtoSubject?: string;
  mailtoBody?: string;
  whatsappText?: string;
  errorMessage?: string;
}

export function FormStatusPanel({
  outcome,
  onReset,
}: {
  outcome: SubmitOutcome;
  onReset: () => void;
}) {
  if (outcome.state === "idle" || outcome.state === "submitting") {
    return null;
  }

  if (outcome.state === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-card-sm border border-moss/30 bg-teal-mist p-6 text-ink"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 text-moss shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-xl font-medium text-ink">
              Thank you — your message has been received.
            </h3>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Saba Tasneem Ali or the ARS Wellness Center team will respond
              shortly. For urgent scheduling, you can also message us directly on
              WhatsApp.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <StudioButton
                href={buildWhatsAppUrl(outcome.whatsappText)}
                external
                temp="warm"
                variant="outline"
                className="min-h-[44px] px-5 py-2 text-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Open WhatsApp
              </StudioButton>
              <button
                type="button"
                onClick={onReset}
                className="text-sm font-semibold text-teal-primary hover:underline px-3 py-2"
              >
                Send another message
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (outcome.state === "fallback") {
    const mailtoHref = buildMailtoUrl(
      outcome.mailtoSubject || "Enquiry — ARS Wellness Center",
      outcome.mailtoBody || ""
    );
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-card-sm border-l-[3px] border-gold border-y border-r border-y-sand border-r-sand bg-teal-mist p-6 text-ink"
      >
        <h3 className="font-serif text-xl font-medium text-ink">
          Direct email &amp; WhatsApp delivery ready
        </h3>
        <p className="mt-2 text-sm text-muted leading-relaxed">
          Automated form forwarding is not configured in this environment yet
          (<code className="font-mono text-xs text-ink">NEXT_PUBLIC_FORM_ENDPOINT</code>).
          Your details have been validated—send them in one click via email or
          WhatsApp:
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <StudioButton
            href={mailtoHref}
            external
            temp="warm"
            variant="primary"
            className="min-h-[44px] px-5 py-2 text-sm"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Send via Email
          </StudioButton>
          <StudioButton
            href={buildWhatsAppUrl(outcome.whatsappText)}
            external
            temp="warm"
            variant="outline"
            className="min-h-[44px] px-5 py-2 text-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send via WhatsApp
          </StudioButton>
          <button
            type="button"
            onClick={onReset}
            className="text-sm font-semibold text-muted hover:text-ink px-2 py-2"
          >
            Edit details
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="rounded-card-sm border border-terracotta/40 bg-[#FDF3F2] p-5 text-ink"
    >
      <p className="text-sm font-semibold text-terracotta">
        We couldn&apos;t submit the form right now.
      </p>
      <p className="mt-1 text-sm text-muted">
        {outcome.errorMessage ||
          `Please try again or write directly to ${SITE_CONFIG.email}.`}
      </p>
    </div>
  );
}

export function SubmitButton({
  submitting,
  label,
}: {
  submitting: boolean;
  label: string;
}) {
  return (
    <button
      type="submit"
      disabled={submitting}
      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-teal-primary text-ivory min-h-[52px] px-8 py-3 text-[15px] font-semibold tracking-[0.02em] shadow-teal-rest hover:bg-teal-hover active:bg-teal-midnight transition-colors disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:shadow-gold-glow"
    >
      {submitting && (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      )}
      <span>{submitting ? "Submitting…" : label}</span>
    </button>
  );
}

export function ConsentCheckbox({
  id,
  error,
  registerProps,
}: {
  id: string;
  error?: string;
  registerProps: React.InputHTMLAttributes<HTMLInputElement>;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-start gap-3 cursor-pointer">
        <input
          id={id}
          type="checkbox"
          className="mt-1 h-4 w-4 rounded border-sand text-teal-primary focus:ring-gold"
          {...registerProps}
        />
        <span className="text-xs leading-relaxed text-muted">
          I consent to ARS Wellness Center processing my enquiry details in
          accordance with the{" "}
          <Link
            href="/privacy-policy"
            className="font-semibold text-teal-primary underline underline-offset-2"
          >
            Privacy Policy
          </Link>
          . (If the student is a minor, this submission is made by or with
          guardian consent.)
        </span>
      </label>
      {error && (
        <p role="alert" className="mt-1 text-xs font-medium text-terracotta">
          {error}
        </p>
      )}
    </div>
  );
}

export const indianPhoneRegex = /^(?:\+?91[\s-]?)?[6-9]\d{9}$/;

export async function submitToConfiguredEndpoint(
  payload: Record<string, unknown>
): Promise<"ok" | "no-endpoint"> {
  if (!SITE_CONFIG.formEndpoint) {
    return "no-endpoint";
  }
  const res = await fetch(SITE_CONFIG.formEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(`Submission failed with status ${res.status}`);
  }
  return "ok";
}
