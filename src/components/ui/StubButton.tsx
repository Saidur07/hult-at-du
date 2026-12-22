"use client";

import { useRef, type ReactNode } from "react";
import { useMagnetic } from "@/hooks/useMagnetic";
import { cn } from "@/lib/utils";

interface StubButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  size?: "md" | "sm";
  external?: boolean;
  className?: string;
  ariaLabel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function StubButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  external = false,
  className,
  ariaLabel,
  type = "button",
  disabled = false,
}: StubButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  useMagnetic(ref, 14);

  const classes = cn(
    "stub-btn group",
    variant === "primary" ? "stub-btn-primary" : "stub-btn-secondary",
    size === "sm" && "stub-btn-sm",
    disabled && "pointer-events-none opacity-60",
    className
  );

  const content = (
    <span className="relative inline-flex overflow-hidden leading-none">
      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-label={ariaLabel}
        onClick={onClick}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
      className={classes}
    >
      {content}
    </button>
  );
}
