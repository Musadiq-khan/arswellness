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

const generalSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  phone: z
    .string()
    .trim()
    .regex(indianPhoneRegex, "Enter a valid 10-digit Indian mobile number."),
  email: z.string().trim().email("Enter a valid email address."),
  topic: z.string().min(1, "Select a topic."),
  message: z.string().trim().min(10, "Please enter your message (at least 10 characters)."),
  consent: z.boolean().refine((v) => v === true, "Consent is required."),
  honeypot: z.string().max(0).optional(),
});

type GeneralValues = z.infer<typeof generalSchema>;

export function GeneralEnquiryForm() {
  const [outcome, setOutcome] = useState<SubmitOutcome>({ state: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<GeneralValues>({
    resolver: zodResolver(generalSchema),
    defaultValues: {
      topic: "General Question",
      consent: false,
      honeypot: "",
    },
  });

  const onSubmit = async (data: GeneralValues) => {
    if (data.honeypot) return;
    setOutcome({ state: "submitting" });

    const bodyText = [
      `General Enquiry — ARS Wellness Center`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Topic: ${data.topic}`,
      `Message: ${data.message}`,
    ].join("\n");

    try {
      const res = await submitToConfiguredEndpoint({
        formType: "general-enquiry",
        ...data,
      });
      if (res === "no-endpoint") {
        setOutcome({
          state: "fallback",
          mailtoSubject: `General Enquiry: ${data.topic} (${data.name})`,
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
    return <FormStatusPanel outcome={outcome} onReset={() => setOutcome({ state: "idle" })} />;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="gen-honeypot">Leave empty</label>
        <input id="gen-honeypot" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="gen-name" label="Your Name" required error={errors.name?.message}>
          <input id="gen-name" type="text" className={inputBaseClass(Boolean(errors.name))} {...register("name")} />
        </FormField>

        <FormField id="gen-phone" label="Phone / WhatsApp" required error={errors.phone?.message}>
          <input id="gen-phone" type="tel" placeholder="+91 98XXXXXXXX" className={inputBaseClass(Boolean(errors.phone))} {...register("phone")} />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="gen-email" label="Email Address" required error={errors.email?.message}>
          <input id="gen-email" type="email" className={inputBaseClass(Boolean(errors.email))} {...register("email")} />
        </FormField>

        <FormField id="gen-topic" label="Enquiry Topic" required error={errors.topic?.message}>
          <select id="gen-topic" className={inputBaseClass(Boolean(errors.topic))} {...register("topic")}>
            <option value="General Question">General Question</option>
            <option value="Psychometric Assessment Query">Psychometric Assessment Query</option>
            <option value="Parent Workshop / PTA">Parent Workshop / PTA</option>
            <option value="Speaking / Media Invitation">Speaking / Media Invitation</option>
            <option value="Data & Privacy Request">Data &amp; Privacy Request</option>
          </select>
        </FormField>
      </div>

      <FormField id="gen-message" label="Message" required error={errors.message?.message}>
        <textarea id="gen-message" rows={4} className={inputBaseClass(Boolean(errors.message))} {...register("message")} />
      </FormField>

      <ConsentCheckbox id="gen-consent" error={errors.consent?.message} registerProps={register("consent")} />

      {outcome.state === "error" && (
        <FormStatusPanel outcome={outcome} onReset={() => setOutcome({ state: "idle" })} />
      )}

      <SubmitButton submitting={outcome.state === "submitting"} label="Send Enquiry" />
    </form>
  );
}
