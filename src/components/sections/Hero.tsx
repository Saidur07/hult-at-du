"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { HERO_DATA, TICKIFY_URL } from "@/data/site";
import { StubButton } from "@/components/ui/StubButton";
import { Ticket } from "@/components/ui/Ticket";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useIsTouch } from "@/hooks/useIsTouch";
import { ensureGsapRegistered, gsap, SplitText } from "@/lib/gsap";

interface HeroProps {
  ready?: boolean;
}

export function Hero({ ready = true }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const buildingRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const ticketWrapRef = useRef<HTMLDivElement>(null);
  const introPlayed = useRef(false);

  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouch();

  // Orchestrated opening timeline (< 2.5s) after loader exits
  useEffect(() => {
    if (!ready || introPlayed.current) return;
    introPlayed.current = true;

    const section = sectionRef.current;
    if (!section) return;

    if (reducedMotion) {
      gsap.to(
        [
          eyebrowRef.current,
          headlineRef.current,
          descRef.current,
          ctasRef.current,
          ticketWrapRef.current,
        ],
        { opacity: 1, duration: 0.4, ease: "power2.out" }
      );
      return;
    }

    ensureGsapRegistered();

    let split: SplitText | null = null;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Hero layers scale 1.12 -> 1 with soft fade
      tl.fromTo(
        [skyRef.current, buildingRef.current],
        { scale: 1.12, opacity: 0 },
        { scale: 1, opacity: (i) => (i === 0 ? 0.22 : 0.26), duration: 1.1 },
        0
      );

      if (eyebrowRef.current) {
        tl.fromTo(
          eyebrowRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          0.15
        );
      }

      if (headlineRef.current) {
        split = SplitText.create(headlineRef.current, {
          type: "words",
          mask: "words",
        });
        tl.from(
          split.words,
          {
            yPercent: 110,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
          },
          0.25
        );
      }

      if (descRef.current) {
        tl.fromTo(
          descRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          0.55
        );
      }

      if (ctasRef.current) {
        tl.fromTo(
          ctasRef.current.children,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 },
          0.7
        );
      }

      if (ticketWrapRef.current) {
        tl.fromTo(
          ticketWrapRef.current,
          { y: -40, opacity: 0, rotate: -3 },
          { y: 0, opacity: 1, rotate: 0, duration: 0.85, ease: "back.out(1.4)" },
          0.45
        );
      }
    }, section);

    return () => {
      split?.revert();
      ctx.revert();
    };
  }, [ready, reducedMotion]);

  // Scroll parallax
  useEffect(() => {
    if (reducedMotion) return;
    ensureGsapRegistered();

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (skyRef.current) {
        gsap.to(skyRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (buildingRef.current) {
        gsap.to(buildingRef.current, {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (fgRef.current) {
        gsap.to(fgRef.current, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Cursor / device orientation depth parallax
  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    let nx = 0;
    let ny = 0;

    const apply = () => {
      rafId = 0;
      if (skyRef.current) {
        skyRef.current.style.transform = `translate3d(${(nx * 10).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 0) scale(1.06)`;
      }
      if (buildingRef.current) {
        buildingRef.current.style.transform = `translate3d(${(nx * 22).toFixed(1)}px, ${(ny * 14).toFixed(1)}px, 0) scale(1.04)`;
      }
      if (fgRef.current) {
        fgRef.current.style.transform = `translate3d(${(nx * -14).toFixed(1)}px, ${(ny * -10).toFixed(1)}px, 0)`;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isTouch) return;
      nx = e.clientX / window.innerWidth - 0.5;
      ny = e.clientY / window.innerHeight - 0.5;
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    };

    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      nx = Math.max(-0.5, Math.min(0.5, e.gamma / 45));
      ny = Math.max(-0.5, Math.min(0.5, (e.beta - 35) / 45));
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    if (isTouch && typeof window.DeviceOrientationEvent !== "undefined") {
      window.addEventListener("deviceorientation", onOrientation, { passive: true });
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("deviceorientation", onOrientation);
    };
  }, [reducedMotion, isTouch]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      data-section="hero"
      className="structural-grid-dark relative flex min-h-[100svh] items-center overflow-hidden bg-indigo pt-28 pb-20 text-white lg:pt-32 lg:pb-24"
    >
      {/* Layer 1: Sky & ambient backdrop */}
      <div
        ref={skyRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-20"
      >
        <Image
          src="/images/promo_poster.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top brightness-75 contrast-125"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(46,230,245,0.22),transparent_48%),radial-gradient(circle_at_15%_80%,rgba(240,53,156,0.26),transparent_48%),linear-gradient(180deg,rgba(27,27,107,0.75)_0%,rgba(11,11,36,0.92)_100%)]" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
        <div className="space-y-6 lg:col-span-7 lg:space-y-8">
          <p
            ref={eyebrowRef}
            className="text-base font-semibold tracking-wide text-cyan"
          >
            {HERO_DATA.eyebrow}
          </p>

          <h1
            ref={headlineRef}
            className="font-body text-[clamp(3.25rem,8.5vw,7.75rem)] font-bold leading-[0.9] tracking-[-0.04em] text-white"
          >
            {HERO_DATA.headlinePrefix}{" "}
            <span className="outline-word">{HERO_DATA.headlineOutline}</span>
          </h1>

          <p
            ref={descRef}
            className="max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl"
          >
            {HERO_DATA.description}
          </p>

          <div
            ref={ctasRef}
            className="flex flex-col items-stretch gap-4 pt-2 sm:flex-row sm:items-center sm:gap-5"
          >
            <StubButton
              href={TICKIFY_URL}
              external={TICKIFY_URL !== "#register"}
              variant="primary"
            >
              {HERO_DATA.primaryCta}
            </StubButton>
            <StubButton href="#promo-video" variant="secondary">
              {HERO_DATA.secondaryCta}
            </StubButton>
          </div>
        </div>

        {/* Hero Ticket */}
        <div
          ref={ticketWrapRef}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <Ticket
            gradient
            tilt
            maxTiltDeg={8}
            shiftGrain
            className="flex min-h-[420px] w-full max-w-[420px] flex-col justify-between p-8 text-white shadow-2xl sm:min-h-[480px] sm:p-10"
          >
            <div className="relative z-10 flex items-center justify-between border-b border-white/25 pb-5">
              <div className="flex items-center gap-3">
                <BrandLogo size="sm" />
                <span className="text-base font-semibold text-white">
                  {HERO_DATA.ticket.topLeft}
                </span>
              </div>
              <span className="text-base font-semibold text-white">
                {HERO_DATA.ticket.topRight}
              </span>
            </div>

            <div className="relative z-10 space-y-4 py-8">
              <p className="font-display text-2xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-[2.1rem]">
                {HERO_DATA.ticket.amount}
              </p>
              <p className="font-display text-2xl font-extrabold leading-[1.04] text-white sm:text-3xl">
                {HERO_DATA.ticket.tagline}
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-white/25 pt-5 text-base font-medium text-white/95">
              <span>{HERO_DATA.ticket.bottomLeft}</span>
              <span>{HERO_DATA.ticket.bottomRight}</span>
            </div>
          </Ticket>
        </div>
      </div>

      {/* Layer 2: Building silhouette cutout */}
      <div
        ref={buildingRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[44%] opacity-25 mix-blend-lighten"
        style={{
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 55%, transparent 100%)",
          maskImage:
            "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 55%, transparent 100%)",
        }}
      >
        <Image
          src="/images/image_1.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom"
        />
      </div>

      {/* Layer 3: Foreground depth gradient */}
      <div
        ref={fgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-24 bg-gradient-to-t from-ink/60 to-transparent"
      />
    </section>
  );
}
