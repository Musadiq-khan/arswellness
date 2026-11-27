"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}

export function FormField({
  id,
  label,
  error,
  required,
  hint,
  children,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-medium text-ink flex items-center gap-1"
      >
        <span>{label}</span>
        {required && (
          <span className="text-terracotta" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p className="text-xs text-muted">{hint}</p>
      )}
      {error && (
        <p
          role="alert"
          className="text-xs font-medium text-terracotta"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export const inputBaseClass = (hasError?: boolean) =>
  cn(
    "w-full rounded-field border-[1.5px] bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/65 transition-colors",
    "focus:outline-none focus:border-teal-primary focus:ring-2 focus:ring-gold/40",
    hasError ? "border-terracotta" : "border-sand"
  );
