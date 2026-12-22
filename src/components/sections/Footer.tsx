"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from "@/data/site";
import { StubButton } from "@/components/ui/StubButton";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useIsTouch } from "@/hooks/useIsTouch";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useInView } from "@/hooks/useInView";

export function Footer() {
  const [dhakaTime, setDhakaTime] = useState<string>("--:--:--");
  const wordmarkWrapRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLParagraphElement>(null);
  const spotPosRef = useRef({
    x: 50,
    y: 50,
    targetX: 50,
    targetY: 50,
    r: 0,
    targetR: 0,
  });

  const [spot, setSpot] = useState({ x: 50, y: 50, r: 0 });
  const [fontSizePx, setFontSizePx] = useState(140);

  const isTouch = useIsTouch();
  const reducedMotion = useReducedMotion();
  const inView = useInView(wordmarkWrapRef, { threshold: 0.3, once: true });
  const autoSweptRef = useRef(false);

  // Live Dhaka clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Dhaka",
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }).format(new Date());
        setDhakaTime(now);
      } catch {
        setDhakaTime("--:--:--");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Fit-text ResizeObserver so "Hult at DU" spans the full container width on ONE line at every viewport
  useEffect(() => {
    const wrap = wordmarkWrapRef.current;
    const probe = measureRef.current;
    if (!wrap || !probe) return;

    const fit = () => {
      const availW = wrap.clientWidth;
      if (availW <= 0) return;
      const baseSize = 100;
      probe.style.fontSize = `${baseSize}px`;
      const naturalW = probe.getBoundingClientRect().width;
      if (naturalW <= 0) return;
      const fitted = Math.max(36, Math.min(320, (availW * 0.96 * baseSize) / naturalW));
      setFontSizePx(Math.floor(fitted));
    };

    fit();
    document.fonts?.ready.then(fit, fit);
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  // Lerped circular spotlight following cursor over wordmark
  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const tick = () => {
      const s = spotPosRef.current;
      s.x += (s.targetX - s.x) * 0.16;
      s.y += (s.targetY - s.y) * 0.16;
      s.r += (s.targetR - s.r) * 0.16;

      setSpot({ x: s.x, y: s.y, r: s.r });

      if (
        Math.abs(s.targetX - s.x) > 0.1 ||
        Math.abs(s.targetY - s.y) > 0.1 ||
        Math.abs(s.targetR - s.r) > 0.5
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const el = wordmarkWrapRef.current;
    if (!el) return;

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      spotPosRef.current.targetX = ((e.clientX - rect.left) / rect.width) * 100;
      spotPosRef.current.targetY = ((e.clientY - rect.top) / rect.height) * 100;
      spotPosRef.current.targetR = Math.max(120, Math.min(220, rect.width * 0.16));
      startLoop();
    };

    const onPointerLeave = () => {
      spotPosRef.current.targetR = 0;
      startLoop();
    };

    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerleave", onPointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reducedMotion]);

  // Gentle auto-sweep once on touch when scrolled into view
  useEffect(() => {
    if (!isTouch || reducedMotion || !inView || autoSweptRef.current) return;
    autoSweptRef.current = true;
    const start = performance.now();
    let rafId = 0;
    const sweep = (now: number) => {
      const t = Math.min(1, (now - start) / 1400);
      setSpot({ x: t * 100, y: 50, r: t < 0.9 ? 140 : 0 });
      if (t < 1) rafId = window.requestAnimationFrame(sweep);
    };
    rafId = window.requestAnimationFrame(sweep);
    return () => window.cancelAnimationFrame(rafId);
  }, [isTouch, reducedMotion, inView]);

  return (
    <footer
      data-section="footer"
      className="overflow-hidden bg-ink pt-16 pb-0 text-white lg:pt-24"
    >
      <div className="mx-auto max-w-[1440px] space-y-10 px-4 sm:px-10 lg:space-y-14 lg:px-14">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/15 pb-8 sm:flex-row sm:flex-wrap sm:items-center sm:pb-10">
          <div className="flex items-center gap-3">
            <BrandLogo size="md" />
            <p className="font-display text-xl font-extrabold text-white sm:text-2xl">
              {SITE_CONFIG.brand}
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-base text-white/85 sm:gap-x-8"
          >
            {SITE_CONFIG.footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-12 items-center hover:text-cyan"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <StubButton href="#top" variant="secondary" size="sm">
            Back to top
          </StubButton>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 text-base text-white/80 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
          <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-cyan">
            {SITE_CONFIG.email}
          </a>
          <span>{SITE_CONFIG.location}</span>
          <span id="dhaka-clock" className="tabular-nums" suppressHydrationWarning>
            Dhaka {dhakaTime}
          </span>
        </div>

        {/* Centered Single-Line Fit-Text Outlined Wordmark in Hanken Grotesk bold (matching Navbar) */}
        <div
          ref={wordmarkWrapRef}
          className="relative flex w-full justify-center overflow-hidden pt-2 select-none"
        >
          {/* Hidden measurement node */}
          <p
            ref={measureRef}
            aria-hidden="true"
            className="pointer-events-none invisible absolute top-0 left-0 font-body font-bold leading-[0.82] tracking-[-0.04em] whitespace-nowrap"
          >
            Hult at DU
          </p>

          <p
            className="outline-word -mb-[0.14em] text-center font-body font-bold leading-[0.84] tracking-[-0.04em] whitespace-nowrap text-white/85"
            style={{ fontSize: `${fontSizePx}px` }}
          >
            Hult at DU
          </p>

          {spot.r > 1 ? (
            <p
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-2 -mb-[0.14em] bg-gradient-to-r from-pink via-violet to-cyan bg-clip-text text-center font-body font-bold leading-[0.84] tracking-[-0.04em] whitespace-nowrap text-transparent"
              style={{
                fontSize: `${fontSizePx}px`,
                WebkitMaskImage: `radial-gradient(circle ${spot.r.toFixed(0)}px at ${spot.x.toFixed(1)}% ${spot.y.toFixed(1)}%, #000 0%, rgba(0,0,0,0.9) 65%, transparent 100%)`,
                maskImage: `radial-gradient(circle ${spot.r.toFixed(0)}px at ${spot.x.toFixed(1)}% ${spot.y.toFixed(1)}%, #000 0%, rgba(0,0,0,0.9) 65%, transparent 100%)`,
              }}
            >
              Hult at DU
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
