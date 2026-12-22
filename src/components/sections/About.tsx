"use client";

import { useEffect, useRef } from "react";
import { ABOUT_DATA } from "@/data/site";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ScrubText } from "@/components/ui/ScrubText";
import { Counter } from "@/components/ui/Counter";
import { PerfEdge } from "@/components/ui/PerfEdge";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Draggable, ensureGsapRegistered, gsap } from "@/lib/gsap";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLParagraphElement>(null);
  const stickerBoardRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    ensureGsapRegistered();

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (stickerBoardRef.current) {
        const stickers =
          stickerBoardRef.current.querySelectorAll<HTMLElement>("[data-sticker]");
        stickers.forEach((sticker) => {
          Draggable.create(sticker, {
            type: "x,y",
            bounds: stickerBoardRef.current,
            onDragEnd() {
              gsap.to(sticker, {
                scale: 1.06,
                duration: 0.14,
                yoyo: true,
                repeat: 1,
                ease: "power2.out",
              });
            },
          });
        });
      }

      if (rowsRef.current) {
        gsap.from(rowsRef.current.children, {
          y: 24,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rowsRef.current,
            start: "top 86%",
            once: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="about"
      data-section="about"
      className="structural-grid-light relative overflow-hidden bg-white py-28 text-ink lg:py-36"
    >
      <PerfEdge colorClass="text-white" />

      {/* Giant drifting outlined word IDEAS */}
      <p
        ref={watermarkRef}
        aria-hidden="true"
        className="outline-word pointer-events-none absolute top-14 right-0 select-none font-display text-[clamp(6rem,18vw,16rem)] font-extrabold leading-none tracking-tighter text-ink/10"
      >
        {ABOUT_DATA.watermarkWord}
      </p>

      <div className="relative z-10 mx-auto max-w-[1440px] space-y-16 px-6 sm:px-10 lg:space-y-20 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <SplitHeading
              as="h2"
              className="font-display text-[clamp(2.25rem,6.5vw,5.25rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-ink"
            >
              {ABOUT_DATA.headlineBefore}{" "}
              <span className="outline-word">{ABOUT_DATA.headlineOutline}</span>{" "}
              {ABOUT_DATA.headlineAfter}
            </SplitHeading>

            <ScrubText
              text={ABOUT_DATA.paragraph}
              className="max-w-2xl text-lg leading-relaxed text-ink sm:text-xl"
            />
          </div>

          {/* Right Side: Designed Draggable Stickers + $1,000,000 Counter Card */}
          <div className="space-y-8 lg:col-span-5">
            <div
              ref={stickerBoardRef}
              aria-label="Interactive campus stickers"
              className="relative flex min-h-[140px] flex-wrap items-center justify-start gap-3 p-2 lg:justify-end"
            >
              <div
                data-sticker
                data-cursor="Drag"
                className="inline-flex -rotate-6 cursor-grab items-center gap-2 rounded-xl bg-cyan px-4 py-2 font-display text-base font-extrabold text-ink shadow-md active:cursor-grabbing"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                </svg>
                <span>Ticket stub</span>
              </div>

              <div
                data-sticker
                data-cursor="Drag"
                className="inline-flex rotate-3 cursor-grab items-center gap-2 rounded-full bg-pink px-4 py-2 font-display text-base font-extrabold text-white shadow-md active:cursor-grabbing"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M9 18h6M10 22h4M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
                </svg>
                <span>Bright idea</span>
              </div>

              <div
                data-sticker
                data-cursor="Drag"
                className="inline-flex -rotate-3 cursor-grab items-center rounded-xl bg-ink px-4 py-2 font-display text-base font-extrabold text-white shadow-md active:cursor-grabbing"
              >
                DU 2026–27
              </div>

              <div
                data-sticker
                data-cursor="Drag"
                className="inline-flex rotate-6 cursor-grab items-center rounded-full bg-indigo px-4 py-2 font-display text-base font-extrabold text-cyan shadow-md active:cursor-grabbing"
              >
                $1M Coin
              </div>

              <div
                data-sticker
                data-cursor="Drag"
                className="inline-flex -rotate-2 cursor-grab items-center rounded-xl border-2 border-ink bg-white px-4 py-2 font-display text-base font-extrabold text-ink shadow-md active:cursor-grabbing"
              >
                Admit one team
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-3xl border border-ink/15 bg-lavender p-8 sm:p-10">
              <p className="font-display text-[clamp(2rem,3.6vw,3.5rem)] font-extrabold leading-none tracking-tight text-indigo">
                <Counter target={ABOUT_DATA.statTarget} prefix="$" />
              </p>
              <p className="mt-4 text-lg font-medium text-ink">
                {ABOUT_DATA.statCaption}
              </p>
            </div>
          </div>
        </div>

        {/* Five ruled rows */}
        <div
          ref={rowsRef}
          className="divide-y divide-ink/15 border-y border-ink/15"
        >
          {ABOUT_DATA.rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-8"
            >
              <p className="font-display text-xl font-bold text-ink sm:col-span-4">
                {row.label}
              </p>
              <p className="text-lg text-ink/90 sm:col-span-8">{row.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
