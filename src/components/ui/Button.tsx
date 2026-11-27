import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonTemp = "warm" | "cool";

interface BaseProps {
  variant?: ButtonVariant;
  temp?: ButtonTemp;
  withArrow?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    external?: undefined;
  };

type ButtonAsLink = BaseProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
  "aria-label"?: string;
};

export type StudioButtonProps = ButtonAsButton | ButtonAsLink;

function getButtonStyles(variant: ButtonVariant, temp: ButtonTemp) {
  const base =
    "group inline-flex items-center justify-center gap-2.5 rounded-full min-h-[48px] md:min-h-[52px] px-7 py-3 text-[15px] font-semibold tracking-[0.02em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:shadow-gold-glow disabled:opacity-60 disabled:cursor-not-allowed";

  if (variant === "primary") {
    if (temp === "cool") {
      // Cool section -> Warm Champagne Gold CTA
      return cn(
        base,
        "bg-gold text-teal-midnight hover:bg-gold-hover active:bg-gold-active shadow-cool-rest"
      );
    }
    // Warm section -> Cool Deep Teal CTA
    return cn(
      base,
      "bg-teal-primary text-ivory hover:bg-teal-hover active:bg-teal-midnight shadow-teal-rest"
    );
  }

  if (variant === "outline") {
    if (temp === "cool") {
      return cn(
        base,
        "border-[1.5px] border-gold-light/70 text-ivory hover:bg-gold/15 hover:border-gold"
      );
    }
    return cn(
      base,
      "border-[1.5px] border-teal-primary text-teal-primary hover:bg-teal-primary hover:text-ivory"
    );
  }

  // ghost
  if (temp === "cool") {
    return cn(
      "group inline-flex items-center gap-2 text-[15px] font-semibold text-gold-light hover:text-gold underline-offset-4 hover:underline min-h-[44px]"
    );
  }
  return cn(
    "group inline-flex items-center gap-2 text-[15px] font-semibold text-teal-primary hover:text-teal-hover underline decoration-gold/0 hover:decoration-gold underline-offset-4 min-h-[44px]"
  );
}

export function StudioButton(props: StudioButtonProps) {
  const {
    variant = "primary",
    temp = "warm",
    withArrow = false,
    className,
    children,
  } = props;

  const styles = cn(getButtonStyles(variant, temp), className);

  const inner = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      )}
    </>
  );

  if ("href" in props && props.href) {
    if (props.external || props.href.startsWith("http") || props.href.startsWith("mailto:") || props.href.startsWith("tel:")) {
      return (
        <a
          href={props.href}
          target={props.href.startsWith("http") ? "_blank" : undefined}
          rel={props.href.startsWith("http") ? "noopener noreferrer" : undefined}
          onClick={props.onClick}
          aria-label={props["aria-label"]}
          className={styles}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link
        href={props.href}
        onClick={props.onClick}
        aria-label={props["aria-label"]}
        className={styles}
      >
        {inner}
      </Link>
    );
  }

  const {
    variant: _v,
    temp: _t,
    withArrow: _wa,
    className: _c,
    children: _ch,
    ...buttonProps
  } = props as ButtonAsButton;

  return (
    <button className={styles} {...buttonProps}>
      {inner}
    </button>
  );
}
