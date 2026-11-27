"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormField, inputBaseClass } from "./FormField";
import {
  ConsentCheckbox,
  FormStatusPanel,
  indianPhoneRegex,
  SubmitButton,
  SubmitOutcome,
  submitToConfiguredEndpoint,
} from "./FormShared";

const consultationSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  phone: z
    .string()
    .trim()
    .regex(
      indianPhoneRegex,
      "Enter a valid 10-digit Indian mobile number (with or without +91)."
    ),
  email: z.string().trim().email("Enter a valid email address."),
  studentGrade: z.string().min(1, "Select student class / stage."),
  mode: z.enum(["Online", "In-Person (Bengaluru)"]),
  preferredDateTime: z.string().trim().optional(),
  service: z.string().min(1, "Select a service of interest."),
  message: z.string().trim().min(10, "Please share a brief note (at least 10 characters)."),
  consent: z.boolean().refine((v) => v === true, "Consent is required to submit."),
  honeypot: z.string().max(0).optional(),
});

type ConsultationValues = z.infer<typeof consultationSchema>;

export function ConsultationForm() {
  const [outcome, setOutcome] = useState<SubmitOutcome>({ state: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ConsultationValues>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      mode: "Online",
      service: "Psychometric Assessment & Career Guidance",
      consent: false,
      honeypot: "",
    },
  });

  const onSubmit = async (data: ConsultationValues) => {
    if (data.honeypot) return;
    setOutcome({ state: "submitting" });

    const bodyText = [
      `Consultation Request — ARS Wellness Center`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Student Class/Stage: ${data.studentGrade}`,
      `Mode: ${data.mode}`,
      `Service: ${data.service}`,
      `Preferred Date/Time: ${data.preferredDateTime || "Flexible"}`,
      `Notes: ${data.message}`,
    ].join("\n");

    try {
      const result = await submitToConfiguredEndpoint({
        formType: "consultation-booking",
        ...data,
      });

      if (result === "no-endpoint") {
        setOutcome({
          state: "fallback",
          mailtoSubject: `Consultation Request: ${data.name} (${data.service})`,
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
        errorMessage: "Unable to send right now. Please try WhatsApp or email.",
      });
    }
  };

  if (outcome.state === "success" || outcome.state === "fallback") {
    return (
      <FormStatusPanel
        outcome={outcome}
        onReset={() => setOutcome({ state: "idle" })}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="consult-honeypot">Leave empty</label>
        <input id="consult-honeypot" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="consult-name" label="Full Name (Parent or Student)" required error={errors.name?.message}>
          <input
            id="consult-name"
            type="text"
            placeholder="e.g. Ananya Rao"
            className={inputBaseClass(Boolean(errors.name))}
            {...register("name")}
          />
        </FormField>

        <FormField id="consult-phone" label="Phone / WhatsApp Number" required error={errors.phone?.message}>
          <input
            id="consult-phone"
            type="tel"
            placeholder="+91 98XXXXXXXX"
            className={inputBaseClass(Boolean(errors.phone))}
            {...register("phone")}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="consult-email" label="Email Address" required error={errors.email?.message}>
          <input
            id="consult-email"
            type="email"
            placeholder="you@example.com"
            className={inputBaseClass(Boolean(errors.email))}
            {...register("email")}
          />
        </FormField>

        <FormField id="consult-grade" label="Student Class / Academic Stage" required error={errors.studentGrade?.message}>
          <select
            id="consult-grade"
            className={inputBaseClass(Boolean(errors.studentGrade))}
            {...register("studentGrade")}
          >
            <option value="">Select stage…</option>
            <option value="Class 8–9">Class 8–9</option>
            <option value="Class 10">Class 10 (Stream Selection)</option>
            <option value="Class 11–12">Class 11–12 (Course &amp; University Planning)</option>
            <option value="Undergraduate / Graduate">Undergraduate / Graduate</option>
            <option value="Young Adult / Working Professional">Young Adult / Career Transition</option>
            <option value="Parent Only Enquiry">Parent Enquiry</option>
          </select>
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="consult-mode" label="Preferred Mode" required error={errors.mode?.message}>
          <select id="consult-mode" className={inputBaseClass(Boolean(errors.mode))} {...register("mode")}>
            <option value="Online">Online (Video Consultation)</option>
            <option value="In-Person (Bengaluru)">In-Person (Bengaluru)</option>
          </select>
        </FormField>

        <FormField id="consult-datetime" label="Preferred Day / Time Window" error={errors.preferredDateTime?.message}>
          <input
            id="consult-datetime"
            type="text"
            placeholder="e.g. Weekday evenings or Saturday morning"
            className={inputBaseClass(Boolean(errors.preferredDateTime))}
            {...register("preferredDateTime")}
          />
        </FormField>
      </div>

      <FormField id="consult-service" label="Service of Interest" required error={errors.service?.message}>
        <select id="consult-service" className={inputBaseClass(Boolean(errors.service))} {...register("service")}>
          <option value="Psychometric Assessment & Career Guidance">
            Psychometric Assessment &amp; Career Guidance
          </option>
          <option value="Stream / Course Selection Counselling">
            Stream / Course Selection Counselling
          </option>
          <option value="Higher Education Planning (India & Abroad)">
            Higher Education Planning (India &amp; Abroad)
          </option>
          <option value="Student Academic & Emotional Wellbeing">
            Student Academic &amp; Emotional Wellbeing
          </option>
          <option value="Parent Guidance Session">Parent Guidance Session</option>
        </select>
      </FormField>

      <FormField id="consult-msg" label="How can we help?" required error={errors.message?.message}>
        <textarea
          id="consult-msg"
          rows={4}
          placeholder="Briefly share the student's current board/course and what clarity you are seeking…"
          className={inputBaseClass(Boolean(errors.message))}
          {...register("message")}
        />
      </FormField>

      <ConsentCheckbox
        id="consult-consent"
        error={errors.consent?.message}
        registerProps={register("consent")}
      />

      {outcome.state === "error" && (
        <FormStatusPanel outcome={outcome} onReset={() => setOutcome({ state: "idle" })} />
      )}

      <SubmitButton submitting={outcome.state === "submitting"} label="Request Consultation" />
    </form>
  );
}
