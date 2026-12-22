"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FINAL_CTA_DATA, TICKIFY_URL } from "@/data/site";
import { StubButton } from "@/components/ui/StubButton";
import { PerfEdge } from "@/components/ui/PerfEdge";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useInView } from "@/hooks/useInView";
import { useTilt } from "@/hooks/useTilt";
import { Draggable, ensureGsapRegistered, gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const PARTICLE_COUNT = 26;

function DecorativeBarcode({ vertical = false }: { vertical?: boolean }) {
  const widths = [3, 1, 2, 1, 3, 2, 1, 2, 3, 1, 1, 3, 2, 1, 2, 3, 1, 2];
  return (
    <svg
      viewBox={vertical ? "0 0 84 44" : "0 0 44 120"}
      className={vertical ? "h-11 w-24" : "h-28 w-11"}
      aria-hidden="true"
      fill="currentColor"
    >
      {widths.reduce<{ els: React.ReactNode[]; pos: number }>(
        (acc, w, i) => {
          acc.els.push(
            vertical ? (
              <rect key={i} x={acc.pos} y={0} width={w} height={44} rx={0.5} />
            ) : (
              <rect key={i} x={0} y={acc.pos} width={44} height={w} rx={0.5} />
            )
          );
          acc.pos += w + (i % 3 === 0 ? 3 : 2);
          return acc;
        },
        { els: [], pos: 0 }
      ).els}
    </svg>
  );
}

export function FinalCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const ticketRef = useRef<HTMLDivElement>(null);
  const stubRef = useRef<HTMLDivElement>(null);
  const stampRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const inView = useInView(sectionRef, { threshold: 0.2, once: true });

  useTilt(ticketRef, { maxDeg: 8, shiftGrain: true });

  const [torn, setTorn] = useState(false);
  const [pulseCta, setPulseCta] = useState(false);
  const [isMobileVertical, setIsMobileVertical] = useState(false);
  const [particles, setParticles] = useState<
    Array<{ id: number; x: number; y: number; rot: number; color: string; delay: number }>
  >([]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobileVertical(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Tilted "Admit one team" band
  useEffect(() => {
    if (reducedMotion || !bandRef.current || !sectionRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.to(bandRef.current, {
        xPercent: -24,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Nudge stub once on first view
  useEffect(() => {
    if (!inView || torn || reducedMotion || !stubRef.current) return;
    ensureGsapRegistered();
    gsap.fromTo(
      stubRef.current,
      isMobileVertical ? { y: 0 } : { x: 0 },
      isMobileVertical
        ? { y: 12, duration: 0.35, yoyo: true, repeat: 1, ease: "power2.inOut", delay: 0.3 }
        : { x: 12, duration: 0.35, yoyo: true, repeat: 1, ease: "power2.inOut", delay: 0.3 }
    );
  }, [inView, torn, reducedMotion, isMobileVertical]);

  const triggerTear = () => {
    if (torn) return;
    setTorn(true);
    setPulseCta(true);
    window.setTimeout(() => setPulseCta(false), 950);

    if (!reducedMotion) {
      const colors = ["#2EE6F5", "#F0359C", "#7B5CF0", "#FFFFFF"];
      setParticles(
        Array.from({ length: PARTICLE_COUNT }, (_, id) => ({
          id,
          x: (id - PARTICLE_COUNT / 2) * 14 + ((id % 3) - 1) * 10,
          y: 120 + (id % 4) * 28,
          rot: (id * 47) % 360,
          color: colors[id % colors.length] ?? "#FFFFFF",
          delay: (id % 5) * 0.04,
        }))
      );

      if (stampRef.current) {
        gsap.fromTo(
          stampRef.current,
          { scale: 2.2, opacity: 0, rotate: -18 },
          {
            scale: 1,
            opacity: 1,
            rotate: -8,
            duration: 0.36,
            ease: "back.out(2)",
          }
        );
      }
    }
  };

  // GSAP Draggable on stub (right on desktop/tablet, downward on mobile)
  useEffect(() => {
    const stub = stubRef.current;
    if (!stub || torn || reducedMotion) return;
    ensureGsapRegistered();

    const instances = Draggable.create(stub, {
      type: isMobileVertical ? "y" : "x",
      bounds: isMobileVertical ? { minY: 0, maxY: 120 } : { minX: 0, maxX: 150 },
      onDragEnd() {
        const dist = isMobileVertical ? this.y : this.x;
        if (dist > 64) {
          gsap.to(stub, {
            x: isMobileVertical ? 20 : 170,
            y: isMobileVertical ? 140 : 30,
            opacity: 0,
            rotate: 14,
            duration: 0.28,
            ease: "power2.in",
            onComplete: triggerTear,
          });
        } else {
          gsap.to(stub, { x: 0, y: 0, duration: 0.25, ease: "power2.out" });
        }
      },
    });

    return () => {
      instances.forEach((inst) => inst.kill());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [torn, reducedMotion, isMobileVertical]);

  return (
    <section
      ref={sectionRef}
      id="register"
      data-section="final-cta"
      className="relative overflow-hidden bg-magenta py-24 text-white lg:py-32"
    >
      <PerfEdge colorClass="text-magenta" />

      {/* Tilted Admit one team band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-8 -left-12 w-[130%] -rotate-3 overflow-hidden border-y border-white/25 bg-ink/40 py-2.5"
      >
        <div
          ref={bandRef}
          className="flex gap-10 whitespace-nowrap font-display text-lg font-extrabold tracking-wide text-cyan"
        >
          {Array.from({ length: 12 }, (_, idx) => (
            <span key={idx}>{FINAL_CTA_DATA.bandText} · 2026–27</span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] space-y-10 px-4 pt-10 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-white">
              {FINAL_CTA_DATA.headlinePrefix}{" "}
              <span className="outline-word text-cyan">
                {FINAL_CTA_DATA.headlineOutline}
              </span>
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-white/95 sm:text-xl">
              {FINAL_CTA_DATA.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
            <StubButton
              href={TICKIFY_URL}
              external={TICKIFY_URL !== "#register"}
              variant="primary"
              className={cn(
                pulseCta && "scale-105 ring-4 ring-cyan/60 transition-all"
              )}
            >
              Register on Tickify
            </StubButton>
            <StubButton
              onClick={triggerTear}
              variant="secondary"
              disabled={torn}
            >
              {torn ? "Ticket admitted" : "Tear it"}
            </StubButton>
          </div>
        </div>

        {/* Premium Physical Admission Ticket */}
        <div className="relative mx-auto w-full max-w-[880px]">
          <div
            ref={ticketRef}
            className="poster-gradient relative flex flex-col overflow-hidden rounded-3xl border border-white/35 text-white shadow-[0_28px_60px_rgba(11,11,36,0.45),0_6px_0_rgba(11,11,36,0.28)] will-change-transform sm:flex-row"
          >
            {/* Moving sheen highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(120deg,transparent_20%,rgba(255,255,255,0.22)_50%,transparent_80%)] opacity-60"
            />

            {/* Main Ticket Body */}
            <div className="relative z-10 flex flex-1 flex-col justify-between gap-6 border-white/35 p-6 sm:border-r-2 sm:border-dashed sm:p-9">
              {/* Top embossed header with real logo + holographic foil seal */}
              <div className="flex items-start justify-between gap-4 border-b border-white/30 pb-5">
                <div className="flex items-center gap-3">
                  <span className="relative inline-flex h-12 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-md">
                    <Image
                      src="/logos/ef-hult-prize.png"
                      alt="EF Hult Prize"
                      fill
                      sizes="64px"
                      className="object-contain p-1"
                    />
                  </span>
                  <div>
                    <p className="font-display text-lg font-extrabold leading-tight sm:text-xl">
                      Hult Prize at DU
                    </p>
                    <p className="text-base text-white/90">Admit one team</p>
                  </div>
                </div>

                {/* Holographic foil seal */}
                <div
                  title="Official 2026–27 foil seal"
                  className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-white/60 bg-[conic-gradient(from_120deg,#2EE6F5,#FFFFFF,#F0359C,#7B5CF0,#2EE6F5)] p-1 shadow-inner"
                >
                  <span className="relative h-full w-full overflow-hidden rounded-full bg-white p-1">
                    <Image
                      src="/logos/ef-hult-prize.png"
                      alt=""
                      fill
                      sizes="48px"
                      className="object-contain p-1"
                    />
                  </span>
                </div>
              </div>

              {/* Ticket Middle Details (real facts from rounds.ts) */}
              <div className="space-y-2 py-2">
                <p className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-[1.02] tracking-tight">
                  Campus Round · Dec 2026
                </p>
                <p className="text-base font-medium text-white/95 sm:text-lg">
                  Nabab Nawab Ali Chowdhury Senate Bhaban
                </p>
              </div>

              {/* Ticket Bottom Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/30 pt-4 text-base font-semibold">
                <span>University of Dhaka</span>
                <span>2026–27 · Free entry</span>
              </div>

              {/* Punched perforation circles */}
              <span
                aria-hidden="true"
                className="absolute -bottom-3.5 left-6 hidden h-7 w-7 rounded-full bg-magenta sm:hidden"
              />
              <span
                aria-hidden="true"
                className="absolute -top-3.5 -right-3.5 hidden h-7 w-7 rounded-full bg-magenta sm:block"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-3.5 -right-3.5 hidden h-7 w-7 rounded-full bg-magenta sm:block"
              />
            </div>

            {/* Tear-off Stub (right side on desktop/tablet, bottom on phone) */}
            <div className="relative z-10 flex items-center justify-center border-t-2 border-dashed border-white/45 bg-ink/35 p-5 sm:w-[210px] sm:border-t-0 sm:p-6">
              {!torn ? (
                <div
                  ref={stubRef}
                  data-cursor="Drag"
                  className="flex w-full cursor-grab flex-row items-center justify-between gap-4 rounded-2xl border border-white/30 bg-ink/50 p-4 text-white active:cursor-grabbing sm:h-full sm:flex-col sm:justify-between"
                >
                  <div className="text-left sm:text-center">
                    <p className="font-display text-base font-extrabold whitespace-nowrap text-cyan">
                      2026–27
                    </p>
                    <p className="text-base font-medium text-white/90">
                      {isMobileVertical ? "Pull down to tear ↓" : "Drag stub to tear →"}
                    </p>
                  </div>

                  <div className="text-white/90">
                    <DecorativeBarcode vertical={isMobileVertical} />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-center">
                  <p className="font-display text-lg font-extrabold text-cyan">
                    Stub torn
                  </p>
                  <p className="text-base text-white/90">Ready for Tickify</p>
                </div>
              )}
            </div>

            {/* Admitted Stamp */}
            {torn ? (
              <div
                ref={stampRef}
                className="pointer-events-none absolute top-1/2 left-1/2 z-30 -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-xl border-4 border-cyan bg-ink/90 px-6 py-3 font-display text-3xl font-extrabold tracking-widest text-cyan shadow-2xl"
              >
                {FINAL_CTA_DATA.ticket.admittedStamp}
              </div>
            ) : null}
          </div>

          {/* Confetti pieces (< 40) */}
          {torn && particles.length > 0 ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-8 z-30 flex justify-center"
            >
              {particles.map((p) => (
                <span
                  key={p.id}
                  className="absolute h-3 w-2 rounded-xs transition-all duration-1000 ease-out"
                  style={{
                    backgroundColor: p.color,
                    transform: `translate(${p.x}px, ${p.y}px) rotate(${p.rot}deg)`,
                    opacity: 0,
                    animation: `ticket-piece-fall 900ms cubic-bezier(0.22,1,0.36,1) ${p.delay}s forwards`,
                  }}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <style jsx>{`
        @keyframes ticket-piece-fall {
          0% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translate(40px, 180px) rotate(240deg);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
