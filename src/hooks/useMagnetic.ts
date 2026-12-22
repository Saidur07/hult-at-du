"use client";

import { useEffect, type RefObject } from "react";
import { useReducedMotion } from "./useReducedMotion";
import { useIsTouch } from "./useIsTouch";

export function useMagnetic<T extends HTMLElement>(
  ref: RefObject<T | null>,
  strength = 14
) {
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouch();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion || isTouch) return;

    let rafId = 0;
    let dx = 0;
    let dy = 0;

    const apply = () => {
      rafId = 0;
      el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      dx = Math.max(-1, Math.min(1, nx)) * strength;
      dy = Math.max(-1, Math.min(1, ny)) * strength;
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    };

    const onLeave = () => {
      dx = 0;
      dy = 0;
      el.style.transition = "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)";
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    };

    const onEnter = () => {
      el.style.transition = "transform 100ms ease-out";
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
  }, [ref, strength, reducedMotion, isTouch]);
}
