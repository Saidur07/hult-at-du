"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { NATIONALS_DATA, TICKIFY_URL } from "@/data/site";
import { StubButton } from "@/components/ui/StubButton";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { PerfEdge } from "@/components/ui/PerfEdge";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const Globe = dynamic(() => import("@/components/three/Globe"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="h-[360px] w-[360px] rounded-full border border-white/15 sm:h-[460px] sm:w-[460px] lg:h-[520px] lg:w-[520px]"
    />
  ),
});

function StaticGlobeFallback() {
  return (
    <svg
      viewBox="0 0 520 520"
      className="h-[340px] w-[340px] sm:h-[440px] sm:w-[440px] lg:h-[500px] lg:w-[500px]"
      fill="none"
      aria-label="Global path from Dhaka to London and Global Finals"
    >
      <circle cx="260" cy="260" r="195" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
      <circle cx="260" cy="260" r="140" stroke="rgba(255,255,255,0.16)" strokeDasharray="6 6" />
      <ellipse cx="260" cy="260" rx="195" ry="75" stroke="rgba(255,255,255,0.18)" />
      <ellipse cx="260" cy="260" rx="75" ry="195" stroke="rgba(255,255,255,0.18)" />
      <path d="M335 235 Q270 100 190 185" stroke="#2EE6F5" strokeWidth="3" />
      <circle cx="335" cy="235" r="6" fill="#2EE6F5" />
      <circle cx="190" cy="185" r="6" fill="#F0359C" />
    </svg>
  );
}

export function Nationals() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { rootMargin: "200px", once: true });
  const reducedMotion = useReducedMotion();
  const lowPower = useSyncExternalStore(
    () => () => {},
    () =>
      typeof navigator !== "undefined" &&
      Boolean(navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2),
    () => false
  );
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion || lowPower) return;
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / total));
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion, lowPower]);

  const showStatic = reducedMotion || lowPower;

  return (
    <section
      ref={sectionRef}
      id="nationals"
      data-section="nationals"
      className="structural-grid-dark relative overflow-hidden bg-ink py-28 text-white lg:py-36"
    >
      <PerfEdge colorClass="text-ink" />

      {/* Structural orbit rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-end opacity-25"
      >
        <svg viewBox="0 0 800 800" className="h-[820px] w-[820px] translate-x-24" fill="none">
          <circle cx="400" cy="400" r="180" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <circle
            cx="400"
            cy="400"
            r="280"
            stroke="rgba(46,230,245,0.28)"
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <circle cx="400" cy="400" r="380" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
          <line x1="0" y1="400" x2="800" y2="400" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <line x1="400" y1="0" x2="400" y2="800" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
        <div className="space-y-8 lg:col-span-6">
          <SplitHeading
            as="h2"
            className="font-display text-[clamp(2.75rem,6vw,5.25rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-white"
          >
            {NATIONALS_DATA.headlinePrefix}{" "}
            <span className="outline-word">{NATIONALS_DATA.headlineOutline}</span>{" "}
            {NATIONALS_DATA.headlineSuffix}
          </SplitHeading>

          <p className="max-w-xl text-lg leading-relaxed text-white/90">
            {NATIONALS_DATA.description}
          </p>

          <div>
            <StubButton
              href={TICKIFY_URL}
              external={TICKIFY_URL !== "#register"}
              variant="primary"
            >
              {NATIONALS_DATA.cta}
            </StubButton>
          </div>
        </div>

        <div className="flex items-center justify-center lg:col-span-6">
          {showStatic ? (
            <StaticGlobeFallback />
          ) : inView ? (
            <Globe scrollProgress={scrollProgress} />
          ) : (
            <StaticGlobeFallback />
          )}
        </div>
      </div>
    </section>
  );
}
