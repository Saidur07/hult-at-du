"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import type Lenis from "lenis";
import { useIsTouch } from "@/hooks/useIsTouch";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface CustomScrollbarProps {
  lenisRef?: RefObject<Lenis | null>;
}

const SECTION_LABELS: Record<string, string> = {
  hero: "Top",
  "promo-video": "Promo",
  about: "About",
  stages: "Stages",
  sdgs: "SDGs",
  journey: "Journey",
  nationals: "Nationals",
  prizes: "Prizes",
  team: "Team",
  handbook: "Handbook",
  partners: "Partners",
  "final-cta": "Register",
  footer: "Footer",
};

export function CustomScrollbar({ lenisRef }: CustomScrollbarProps) {
  const isTouch = useIsTouch();
  const reducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const idleTimerRef = useRef<number>(0);

  const [scrollPct, setScrollPct] = useState(0);
  const [thumbHeightPct, setThumbHeightPct] = useState(12);
  const [visible, setVisible] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [activeLabel, setActiveLabel] = useState("Top");

  useEffect(() => {
    const updateMetrics = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      setScrollPct(pct);
      setThumbHeightPct(
        Math.max(6, Math.min(40, (window.innerHeight / doc.scrollHeight) * 100))
      );

      // Detect current section label for drag tooltip
      const mid = window.innerHeight * 0.4;
      const sections = document.querySelectorAll<HTMLElement>("[data-section]");
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= mid && rect.bottom >= mid) {
          const key = sec.dataset.section || "";
          if (SECTION_LABELS[key]) setActiveLabel(SECTION_LABELS[key]);
          break;
        }
      }

      if (!isTouch) {
        setVisible(true);
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = window.setTimeout(() => {
          setVisible(false);
        }, 1200);
      }
    };

    updateMetrics();
    window.addEventListener("scroll", updateMetrics, { passive: true });
    window.addEventListener("resize", updateMetrics);
    return () => {
      window.clearTimeout(idleTimerRef.current);
      window.removeEventListener("scroll", updateMetrics);
      window.removeEventListener("resize", updateMetrics);
    };
  }, [isTouch]);

  const jumpToClientY = (clientY: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const targetY = frac * maxScroll;

    if (lenisRef?.current) {
      lenisRef.current.scrollTo(targetY, { duration: 0.35 });
    } else {
      window.scrollTo({ top: targetY, behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: PointerEvent) => jumpToClientY(e.clientY);
    const onUp = () => setDragging(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dragging]);

  const thumbTopPct = scrollPct * (100 - thumbHeightPct);

  return (
    <>
      {/* 2px hot pink reading-progress hairline at top of viewport */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[70] h-[2px] w-full bg-transparent"
      >
        <div
          className="h-full w-full origin-left bg-pink"
          style={{ transform: `scaleX(${scrollPct.toFixed(4)})` }}
        />
      </div>

      {/* Custom scrollbar on non-touch desktop */}
      {!isTouch ? (
        <div
          ref={trackRef}
          aria-hidden="true"
          onPointerEnter={() => setVisible(true)}
          onClick={(e) => jumpToClientY(e.clientY)}
          className={cn(
            "fixed top-0 right-1 z-[70] h-full w-1.5 cursor-pointer transition-opacity duration-300",
            visible || dragging ? "opacity-100" : "opacity-0"
          )}
        >
          <div
            onPointerDown={(e) => {
              e.stopPropagation();
              setDragging(true);
            }}
            style={{
              height: `${thumbHeightPct}%`,
              top: `${thumbTopPct}%`,
            }}
            className="absolute inset-x-0 rounded-full border border-white/80 bg-pink shadow-sm"
          >
            {dragging ? (
              <div className="glass-surface pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 rounded-xl px-3 py-1.5 text-base font-semibold whitespace-nowrap text-white">
                {activeLabel}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
