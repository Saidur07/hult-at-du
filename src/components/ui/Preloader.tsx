"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const reducedMotion = useReducedMotion();
  const doneRef = useRef(false);

  useEffect(() => {
    if (doneRef.current) return;

    const root = document.getElementById("ssr-preloader");
    const curtain = document.getElementById("ssr-preloader-curtain");
    const pctEl = document.getElementById("ssr-preloader-pct");
    const barEl = document.getElementById("ssr-preloader-bar");

    if (!root || !pctEl || !barEl) {
      doneRef.current = true;
      onComplete?.();
      return;
    }

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const unlockScroll = () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };

    const startTime = performance.now();
    const minDuration = reducedMotion ? 650 : 1400;
    const maxDuration = reducedMotion ? 1000 : 3000;

    let totalChecks = 2;
    let completedChecks = 0;
    let rafId = 0;
    let finishTimer = 0;
    let displayed = 0;

    const markOneDone = () => {
      completedChecks = Math.min(totalChecks, completedChecks + 1);
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(markOneDone, markOneDone);
    } else {
      markOneDone();
    }

    const onLoad = () => markOneDone();
    if (document.readyState === "complete") {
      markOneDone();
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    const heroImgs = Array.from(
      document.querySelectorAll<HTMLImageElement>(
        "#hero img, #ssr-preloader-logo"
      )
    );
    if (heroImgs.length > 0) {
      totalChecks += heroImgs.length;
      heroImgs.forEach((img) => {
        if (img.complete && img.naturalWidth > 0) {
          if (typeof img.decode === "function") {
            img.decode().then(markOneDone, markOneDone);
          } else {
            markOneDone();
          }
        } else {
          const onDone = () => {
            if (typeof img.decode === "function") {
              img.decode().then(markOneDone, markOneDone);
            } else {
              markOneDone();
            }
          };
          img.addEventListener("load", onDone, { once: true });
          img.addEventListener("error", onDone, { once: true });
        }
      });
    }

    const render = (val: number) => {
      const clamped = Math.max(0, Math.min(100, Math.round(val)));
      pctEl.textContent = `${String(clamped).padStart(3, "0")}%`;
      barEl.style.transform = `scaleX(${(clamped / 100).toFixed(4)})`;
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const timeRatio = Math.min(1, elapsed / minDuration);
      const assetRatio = totalChecks > 0 ? completedChecks / totalChecks : 1;
      const allAssetsReady = completedChecks >= totalChecks;

      const rawTarget = allAssetsReady
        ? Math.min(100, timeRatio * 100)
        : Math.min(92, Math.max(assetRatio * 88, timeRatio * 75));

      const target = elapsed >= maxDuration ? 100 : rawTarget;
      displayed = Math.max(displayed, displayed + (target - displayed) * 0.22);
      if (target === 100 && displayed > 98.5) displayed = 100;

      render(displayed);

      const readyToExit =
        (elapsed >= minDuration && allAssetsReady && displayed >= 99.5) ||
        (elapsed >= maxDuration && displayed >= 99.5);

      if (readyToExit) {
        render(100);
        doneRef.current = true;
        if (reducedMotion) {
          root.classList.add("is-reduced-exit");
        } else {
          curtain?.classList.add("is-wiping");
          root.classList.add("is-exiting");
        }
        unlockScroll();
        onComplete?.();
        finishTimer = window.setTimeout(
          () => {
            root.classList.add("is-done");
            curtain?.classList.add("is-done");
          },
          reducedMotion ? 350 : 800
        );
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(finishTimer);
      window.removeEventListener("load", onLoad);
      unlockScroll();
    };
  }, [reducedMotion, onComplete]);

  return null;
}
