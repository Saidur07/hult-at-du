"use client";

import { useEffect, useMemo, useRef } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface ScrubTextProps {
  text: string;
  className?: string;
}

export function ScrubText({ text, className }: ScrubTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const reducedMotion = useReducedMotion();

  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const wordEls = container.querySelectorAll<HTMLElement>("[data-scrub-word]");
      gsap.fromTo(
        wordEls,
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 84%",
            end: "bottom 58%",
            scrub: true,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <p ref={containerRef} className={cn(className)}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          data-scrub-word
          className={cn(
            "inline-block transition-opacity duration-200",
            reducedMotion ? "opacity-100" : "opacity-20"
          )}
        >
          {word}
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
}
