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

const PROGRAMME_OPTIONS = [
  "Comprehensive Career Guidance (Classes VIII–XII)",
  "Psychometric Testing & Career Mapping",
  "Career Awareness & Higher Education Pathways",
  "Parent Engagement Sessions (PTA)",
  "Life Skills & Future Readiness Workshops",
  "Mental Health & Wellbeing Sessions",
];

const institutionalSchema = z.object({
  institutionName: z.string().trim().min(2, "Please enter the institution name."),
  institutionType: z.enum(["School", "Junior / PU College", "Degree College / University", "Educational Trust / PTA"]),
  designation: z.string().trim().min(2, "Please enter your role or designation."),
  contactPerson: z.string().trim().min(2, "Please enter contact person name."),
  phone: z
    .string()
    .trim()
    .regex(indianPhoneRegex, "Enter a valid 10-digit Indian mobile number."),
  email: z.string().trim().email("Enter a valid institutional email address."),
  city: z.string().trim().min(2, "Please enter city/location."),
  studentStrength: z.string().trim().min(1, "Enter approximate cohort size."),
  programmes: z.array(z.string()).min(1, "Select at least one programme of interest."),
  preferredFormat: z.enum(["On-Campus (Bengaluru / Outstation)", "Online Live", "Hybrid", "Single Workshop", "Annual Partnership"]),
  message: z.string().trim().min(10, "Please share brief institutional requirements."),
  consent: z.boolean().refine((v) => v === true, "Consent is required."),
  honeypot: z.string().max(0).optional(),
});

type InstitutionalValues = z.infer<typeof institutionalSchema>;

export function InstitutionalForm() {
  const [outcome, setOutcome] = useState<SubmitOutcome>({ state: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InstitutionalValues>({
    resolver: zodResolver(institutionalSchema),
    defaultValues: {
      institutionType: "School",
      preferredFormat: "Annual Partnership",
      programmes: ["Comprehensive Career Guidance (Classes VIII–XII)"],
      consent: false,
      honeypot: "",
    },
  });

  const onSubmit = async (data: InstitutionalValues) => {
    if (data.honeypot) return;
    setOutcome({ state: "submitting" });

    const bodyText = [
      `Institutional Proposal Request — ARS Wellness Center`,
      `Institution: ${data.institutionName} (${data.institutionType})`,
      `Contact: ${data.contactPerson} — ${data.designation}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `City: ${data.city}`,
      `Estimated Student Strength: ${data.studentStrength}`,
      `Programmes: ${data.programmes.join(", ")}`,
      `Preferred Format: ${data.preferredFormat}`,
      `Notes: ${data.message}`,
    ].join("\n");

    try {
      const res = await submitToConfiguredEndpoint({
        formType: "institutional-proposal",
        ...data,
      });
      if (res === "no-endpoint") {
        setOutcome({
          state: "fallback",
          mailtoSubject: `Institutional Proposal Request: ${data.institutionName}`,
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
        errorMessage: "Unable to send proposal request right now. Please try WhatsApp or email.",
      });
    }
  };

  if (outcome.state === "success" || outcome.state === "fallback") {
    return <FormStatusPanel outcome={outcome} onReset={() => setOutcome({ state: "idle" })} />;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="inst-honeypot">Leave empty</label>
        <input id="inst-honeypot" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="inst-name" label="School / College Name" required error={errors.institutionName?.message}>
          <input id="inst-name" type="text" className={inputBaseClass(Boolean(errors.institutionName))} {...register("institutionName")} />
        </FormField>

        <FormField id="inst-type" label="Institution Type" required error={errors.institutionType?.message}>
          <select id="inst-type" className={inputBaseClass(Boolean(errors.institutionType))} {...register("institutionType")}>
            <option value="School">School (CBSE / ICSE / IB / IGCSE / State)</option>
            <option value="Junior / PU College">Junior / PU College</option>
            <option value="Degree College / University">Degree College / University</option>
            <option value="Educational Trust / PTA">Educational Trust / PTA</option>
          </select>
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="inst-person" label="Contact Person Name" required error={errors.contactPerson?.message}>
          <input id="inst-person" type="text" className={inputBaseClass(Boolean(errors.contactPerson))} {...register("contactPerson")} />
        </FormField>

        <FormField id="inst-role" label="Designation / Role" required error={errors.designation?.message}>
          <input id="inst-role" type="text" placeholder="e.g. Principal, Academic Coordinator, Counsellor" className={inputBaseClass(Boolean(errors.designation))} {...register("designation")} />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <FormField id="inst-phone" label="Phone / WhatsApp" required error={errors.phone?.message}>
          <input id="inst-phone" type="tel" placeholder="+91 98XXXXXXXX" className={inputBaseClass(Boolean(errors.phone))} {...register("phone")} />
        </FormField>

        <FormField id="inst-email" label="Official Email" required error={errors.email?.message}>
          <input id="inst-email" type="email" className={inputBaseClass(Boolean(errors.email))} {...register("email")} />
        </FormField>

        <FormField id="inst-city" label="City" required error={errors.city?.message}>
          <input id="inst-city" type="text" placeholder="e.g. Bengaluru" className={inputBaseClass(Boolean(errors.city))} {...register("city")} />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="inst-strength" label="Approximate Student Cohort Size" required error={errors.studentStrength?.message}>
          <input id="inst-strength" type="text" placeholder="e.g. 250 students (Classes IX–XII)" className={inputBaseClass(Boolean(errors.studentStrength))} {...register("studentStrength")} />
        </FormField>

        <FormField id="inst-format" label="Preferred Delivery Format" required error={errors.preferredFormat?.message}>
          <select id="inst-format" className={inputBaseClass(Boolean(errors.preferredFormat))} {...register("preferredFormat")}>
            <option value="Annual Partnership">Annual Partnership</option>
            <option value="Single Workshop">Single Workshop / Seminar</option>
            <option value="On-Campus (Bengaluru / Outstation)">On-Campus</option>
            <option value="Online Live">Online Live</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </FormField>
      </div>

      <div>
        <p className="text-sm font-medium text-ink mb-2">
          Programmes of Interest <span className="text-terracotta">*</span>
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {PROGRAMME_OPTIONS.map((prog) => (
            <label
              key={prog}
              className="flex items-start gap-2.5 rounded-field border border-sand bg-ivory/70 px-3.5 py-2.5 text-xs sm:text-sm text-ink cursor-pointer hover:border-teal-primary"
            >
              <input
                type="checkbox"
                value={prog}
                className="mt-0.5 h-4 w-4 rounded border-sand text-teal-primary focus:ring-gold"
                {...register("programmes")}
              />
              <span>{prog}</span>
            </label>
          ))}
        </div>
        {errors.programmes && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-terracotta">
            {errors.programmes.message}
          </p>
        )}
      </div>

      <FormField id="inst-msg" label="Goals, Target Grades & Timeline" required error={errors.message?.message}>
        <textarea
          id="inst-msg"
          rows={4}
          placeholder="Share preferred academic term, grade levels and objectives…"
          className={inputBaseClass(Boolean(errors.message))}
          {...register("message")}
        />
      </FormField>

      <ConsentCheckbox id="inst-consent" error={errors.consent?.message} registerProps={register("consent")} />

      {outcome.state === "error" && (
        <FormStatusPanel outcome={outcome} onReset={() => setOutcome({ state: "idle" })} />
      )}

      <SubmitButton submitting={outcome.state === "submitting"} label="Request Institutional Proposal" />
    </form>
  );
}
