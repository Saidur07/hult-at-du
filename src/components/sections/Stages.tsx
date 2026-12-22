"use client";

import { useEffect, useRef, useState } from "react";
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
  const [scrollProgress, setScrollProgress] = useState(0);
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
          onUpdate: (self) => {
            setScrollProgress(self.progress);
          },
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

  const activeIndex = Math.min(
    STAGES_DATA.stages.length - 1,
    Math.round(scrollProgress * (STAGES_DATA.stages.length - 1))
  );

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
              className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-extrabold leading-[0.92] tracking-[-0.04em] text-white"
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
        {/* Rebuilt Right-Edge Stage Indicator with 4 ticks, fill, and traveling stub */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 z-40 flex -translate-y-1/2 items-center gap-2 lg:right-8 lg:gap-3"
        >
          <div className="flex h-44 flex-col justify-between text-right lg:h-56">
            {STAGES_DATA.stages.map((st, idx) => (
              <span
                key={st.numeral}
                className={cn(
                  "font-display text-base font-extrabold transition-colors duration-200",
                  idx === activeIndex ? "text-cyan" : "text-white/40"
                )}
              >
                {st.numeral}
              </span>
            ))}
          </div>

          <div className="relative h-44 w-1 overflow-visible rounded-full bg-white/25 lg:h-56">
            {/* Filled progress line */}
            <div
              className="absolute top-0 left-0 w-full origin-top rounded-full bg-cyan"
              style={{
                height: "100%",
                transform: `scaleY(${Math.max(0.08, scrollProgress)})`,
              }}
            />

            {/* 4 Tick marks */}
            {STAGES_DATA.stages.map((st, idx) => {
              const topPct = (idx / (STAGES_DATA.stages.length - 1)) * 100;
              return (
                <span
                  key={st.numeral}
                  className={cn(
                    "absolute left-1/2 h-0.5 w-3 -translate-x-1/2 transition-colors",
                    idx <= activeIndex ? "bg-cyan" : "bg-white/40"
                  )}
                  style={{ top: `${topPct}%` }}
                />
              );
            })}

            {/* Traveling ticket stub marker */}
            <div
              className="absolute left-1/2 h-6 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-cyan shadow-md lg:h-7 lg:w-3.5"
              style={{ top: `${scrollProgress * 100}%` }}
            />
          </div>
        </div>

        {STAGES_DATA.stages.map((stage, idx) => {
          const isWhite = stage.theme === "white";
          const isPink = stage.theme === "pink";
          return (
            <article
              key={stage.numeral}
              data-stage-panel
              className={cn(
                "sticky top-0 flex min-h-[82svh] items-center overflow-hidden px-6 py-20 pr-16 sm:px-10 sm:pr-20 lg:absolute lg:inset-0 lg:min-h-[100svh] lg:px-14 lg:pr-28",
                THEME_STYLES[stage.theme]
              )}
              style={{ zIndex: idx + 1 }}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute right-14 bottom-4 select-none font-display text-[clamp(8rem,24vw,20rem)] font-extrabold leading-none tracking-tighter",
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
                <h3 className="font-display text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold leading-[0.94] tracking-[-0.03em]">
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
