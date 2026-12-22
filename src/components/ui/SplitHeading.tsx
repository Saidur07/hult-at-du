"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ensureGsapRegistered, gsap, SplitText } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface SplitHeadingProps {
  as?: "h1" | "h2" | "h3" | "p";
  children: ReactNode;
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export function SplitHeading({
  as: Tag = "h2",
  children,
  className,
  immediate = false,
  delay = 0,
}: SplitHeadingProps) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    ensureGsapRegistered();

    let split: SplitText | null = null;
    const ctx = gsap.context(() => {
      split = SplitText.create(el, {
        type: "words",
        mask: "words",
      });

      const animVars: gsap.TweenVars = {
        yPercent: 110,
        opacity: 0,
        duration: 0.85,
        stagger: 0.05,
        delay,
        ease: "power3.out",
      };

      if (!immediate) {
        animVars.scrollTrigger = {
          trigger: el,
          start: "top 86%",
          once: true,
        };
      }

      gsap.from(split.words, animVars);
    }, el);

    return () => {
      split?.revert();
      ctx.revert();
    };
  }, [immediate, delay, reducedMotion]);

  return (
    <Tag ref={ref} className={cn(className)}>
      {children}
    </Tag>
  );
}
