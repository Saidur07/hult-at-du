"use client";

import { useEffect, useRef } from "react";
import { STAGES_DATA } from "@/data/site";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { PerfEdge } from "@/components/ui/PerfEdge";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const THEME_STYLES = {
  pink: "bg-pink text-white",
  indigo: "bg-indigo text-white",
  white: "bg-white text-ink",
  ink: "bg-ink text-white",
} as const;

export function Stages() {
  const sectionRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    ensureGsapRegistered();

    const stack = stackRef.current;
    if (!stack) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-stage-panel]", stack);
      if (panels.length < 2) return;

      gsap.set(panels.slice(1), { yPercent: 100 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stack,
          start: "top top",
          end: `+=${(panels.length - 1) * 100}%`,
          pin: true,
          scrub: 0.5,
        },
      });

      panels.slice(1).forEach((panel, i) => {
        tl.to(panel, { yPercent: 0, ease: "none", duration: 1 }, i);
      });

      return () => {
        tl.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="stages"
      data-section="stages"
      className="relative bg-ink text-white"
    >
      <PerfEdge colorClass="text-ink" />

      {/* Section Intro Header */}
      <div className="mx-auto max-w-[1440px] px-6 pt-24 pb-12 sm:px-10 lg:px-14 lg:pt-32 lg:pb-16">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SplitHeading
              as="h2"
              className="font-display text-[clamp(1.9rem,8.5vw,4.75rem)] font-extrabold leading-[0.92] tracking-[-0.04em] text-white"
            >
              {STAGES_DATA.headlinePrefix}{" "}
              <span className="outline-word">{STAGES_DATA.headlineOutline}</span>
            </SplitHeading>
          </div>
          <p className="text-lg text-white/85 lg:col-span-5">
            {STAGES_DATA.subtitle}
          </p>
        </div>
      </div>

      {/* Stacked Layers: GSAP pin on >=1024px, CSS position:sticky on mobile */}
      <div
        ref={stackRef}
        className="relative lg:h-[100svh] lg:overflow-hidden"
      >
        {STAGES_DATA.stages.map((stage, idx) => {
          const isWhite = stage.theme === "white";
          const isPink = stage.theme === "pink";
          return (
            <article
              key={stage.numeral}
              data-stage-panel
              className={cn(
                "sticky top-0 flex min-h-[82svh] items-center overflow-hidden px-6 py-20 sm:px-10 lg:absolute lg:inset-0 lg:min-h-[100svh] lg:px-14",
                THEME_STYLES[stage.theme]
              )}
              style={{ zIndex: idx + 1 }}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute right-4 bottom-4 select-none font-display text-[clamp(8rem,24vw,20rem)] font-extrabold leading-none tracking-tighter sm:right-14",
                  isWhite
                    ? "text-ink/10"
                    : isPink
                      ? "text-white/20"
                      : "text-white/10"
                )}
              >
                {stage.numeral}
              </span>

              <div className="relative z-10 mx-auto w-full max-w-[1440px] space-y-6">
                <p
                  className={cn(
                    "text-base font-semibold",
                    isWhite ? "text-indigo" : isPink ? "text-ink" : "text-cyan"
                  )}
                >
                  {stage.label}
                </p>
                <h3 className="font-display text-[clamp(2rem,8vw,5.5rem)] font-extrabold leading-[0.94] tracking-[-0.03em]">
                  {stage.titlePrefix}{" "}
                  <span className="outline-word">{stage.titleOutline}</span>
                </h3>
                <p
                  className={cn(
                    "max-w-2xl text-lg leading-relaxed sm:text-2xl",
                    isWhite
                      ? "text-ink/90"
                      : isPink
                        ? "font-medium text-white"
                        : "text-white/90"
                  )}
                >
                  {stage.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
