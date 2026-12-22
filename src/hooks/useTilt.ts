"use client";

import { useEffect, type RefObject } from "react";
import { useReducedMotion } from "./useReducedMotion";
import { useIsTouch } from "./useIsTouch";

interface UseTiltOptions {
  maxDeg?: number;
  shiftGrain?: boolean;
}

export function useTilt<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { maxDeg = 8, shiftGrain = false }: UseTiltOptions = {}
) {
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouch();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion || isTouch) return;

    let rafId = 0;
    let targetRx = 0;
    let targetRy = 0;
    let grainX = 0;
    let grainY = 0;

    const apply = () => {
      rafId = 0;
      el.style.transform = `perspective(900px) rotateX(${targetRx.toFixed(2)}deg) rotateY(${targetRy.toFixed(2)}deg)`;
      if (shiftGrain) {
        el.style.setProperty("--grain-x", `${grainX.toFixed(1)}%`);
        el.style.setProperty("--grain-y", `${grainY.toFixed(1)}%`);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetRy = nx * maxDeg * 2;
      targetRx = -ny * maxDeg * 2;
      grainX = nx * 24;
      grainY = ny * 24;
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    };

    const onLeave = () => {
      targetRx = 0;
      targetRy = 0;
      grainX = 0;
      grainY = 0;
      el.style.transition = "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    };

    const onEnter = () => {
      el.style.transition = "transform 120ms ease-out";
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.style.transform = "";
    };
  }, [ref, maxDeg, shiftGrain, reducedMotion, isTouch]);
}
