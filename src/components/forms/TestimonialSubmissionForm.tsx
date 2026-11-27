"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormField, inputBaseClass } from "./FormField";
import {
  FormStatusPanel,
  SubmitButton,
  SubmitOutcome,
  submitToConfiguredEndpoint,
} from "./FormShared";
import Link from "next/link";

const reviewSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  role: z.enum(["Parent", "Student", "School / College Administrator", "Young Adult"]),
  email: z.string().trim().email("Enter a valid email for verification."),
  engagement: z.string().trim().min(3, "Please state the service or programme."),
  reflection: z.string().trim().min(20, "Please share at least 20 characters about your experience."),
  publishConsent: z
    .boolean()
    .refine((v) => v === true, "Publication & verification consent is required."),
  honeypot: z.string().max(0).optional(),
});

type ReviewValues = z.infer<typeof reviewSchema>;

export function TestimonialSubmissionForm() {
  const [outcome, setOutcome] = useState<SubmitOutcome>({ state: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReviewValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      role: "Parent",
      publishConsent: false,
      honeypot: "",
    },
  });

  const onSubmit = async (data: ReviewValues) => {
    if (data.honeypot) return;
    setOutcome({ state: "submitting" });

    const bodyText = [
      `Moderated Experience Submission — ARS Wellness Center`,
      `Name: ${data.name}`,
      `Role: ${data.role}`,
      `Email: ${data.email}`,
      `Service/Programme: ${data.engagement}`,
      `Reflection: ${data.reflection}`,
      `Consented to moderated publication: Yes`,
    ].join("\n");

    try {
      const res = await submitToConfiguredEndpoint({
        formType: "testimonial-submission",
        ...data,
      });
      if (res === "no-endpoint") {
        setOutcome({
          state: "fallback",
          mailtoSubject: `Verified Experience Submission: ${data.name}`,
          mailtoBody: bodyText,
          whatsappText: bodyText,
        });
      } else {
        setOutcome({ state: "success", whatsappText: bodyText });
        reset();
      }
    } catch {
      setOutcome({
        state: "error",
        errorMessage: "Unable to submit right now. Please try emailing us directly.",
      });
    }
  };

  if (outcome.state === "success" || outcome.state === "fallback") {
    return <FormStatusPanel outcome={outcome} onReset={() => setOutcome({ state: "idle" })} />;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="rev-honeypot">Leave empty</label>
        <input id="rev-honeypot" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="rev-name" label="Your Name" required error={errors.name?.message}>
          <input id="rev-name" type="text" className={inputBaseClass(Boolean(errors.name))} {...register("name")} />
        </FormField>

        <FormField id="rev-role" label="Your Role" required error={errors.role?.message}>
          <select id="rev-role" className={inputBaseClass(Boolean(errors.role))} {...register("role")}>
            <option value="Parent">Parent</option>
            <option value="Student">Student</option>
            <option value="School / College Administrator">School / College Administrator</option>
            <option value="Young Adult">Young Adult</option>
          </select>
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="rev-email" label="Email (for verification only, not published)" required error={errors.email?.message}>
          <input id="rev-email" type="email" className={inputBaseClass(Boolean(errors.email))} {...register("email")} />
        </FormField>

        <FormField id="rev-service" label="Service or Programme Attended" required error={errors.engagement?.message}>
          <input id="rev-service" type="text" placeholder="e.g. Psychometric Assessment & Class 10 Counselling" className={inputBaseClass(Boolean(errors.engagement))} {...register("engagement")} />
        </FormField>
      </div>

      <FormField id="rev-text" label="Your Experience" required error={errors.reflection?.message}>
        <textarea id="rev-text" rows={4} className={inputBaseClass(Boolean(errors.reflection))} {...register("reflection")} />
      </FormField>

      <div>
        <label htmlFor="rev-consent" className="flex items-start gap-3 cursor-pointer">
          <input
            id="rev-consent"
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-sand text-teal-primary focus:ring-gold"
            {...register("publishConsent")}
          />
          <span className="text-xs leading-relaxed text-muted">
            I confirm this reflection is genuine and grant permission for ARS Wellness
            Center to verify and publish it (only verified, consented reviews are
            published). View our{" "}
            <Link href="/privacy-policy" className="font-semibold text-teal-primary underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.publishConsent && (
          <p role="alert" className="mt-1 text-xs font-medium text-terracotta">
            {errors.publishConsent.message}
          </p>
        )}
      </div>

      <SubmitButton submitting={outcome.state === "submitting"} label="Submit for Moderation" />
    </form>
  );
}
