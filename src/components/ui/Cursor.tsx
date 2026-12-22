"use client";

import { useEffect, useRef, useState } from "react";
import { useIsTouch } from "@/hooks/useIsTouch";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export function Cursor() {
  const isTouch = useIsTouch();
  const reducedMotion = useReducedMotion();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isTouch || reducedMotion) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;

    const render = () => {
      curX += (targetX - curX) * 0.24;
      curY += (targetY - curY) * 0.24;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
      if (Math.abs(targetX - curX) > 0.2 || Math.abs(targetY - curY) > 0.2) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const tagged = target?.closest<HTMLElement>("[data-cursor]");
      const nextLabel = tagged?.dataset.cursor || "";
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));

      if (!rafId) rafId = window.requestAnimationFrame(render);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [isTouch, reducedMotion]);

  if (isTouch || reducedMotion) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-[90] flex items-center justify-center rounded-full transition-[width,height,background-color,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
        !visible && "opacity-0",
        label
          ? "h-20 w-20 bg-cyan text-ink shadow-lg"
          : "h-3 w-3 bg-cyan/90 mix-blend-difference"
      )}
    >
      {label ? (
        <span className="font-display text-base font-extrabold tracking-tight text-ink">
          {label}
        </span>
      ) : null}
    </div>
  );
}
