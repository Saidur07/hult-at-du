"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";
import type Lenis from "lenis";
import Image from "next/image";
import { ROUNDS_DATA } from "@/data/rounds";
import { Glass } from "@/components/ui/Glass";
import { computeDaysUntil, cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap";

interface JourneySectionProps {
  lenisRef?: RefObject<Lenis | null>;
}

export function JourneySection({ lenisRef }: JourneySectionProps) {
  const wrapperRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const dateRef = useRef<HTMLParagraphElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const isInViewRef = useRef(false);
  const touchStartX = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [failedImgs, setFailedImgs] = useState<Record<number, boolean>>({});

  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const activeRound = ROUNDS_DATA[activeIdx] ?? ROUNDS_DATA[0];
  const daysLeft = isClient ? computeDaysUntil(activeRound.target) : null;

  // One scrubbed ScrollTrigger on the 500dvh outer wrapper (NO GSAP pin!)
  useEffect(() => {
    ensureGsapRegistered();
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const st = ScrollTrigger.create({
      trigger: wrapper,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      snap: {
        snapTo: [0, 0.25, 0.5, 0.75, 1],
        duration: { min: 0.2, max: 0.45 },
        delay: 0.08,
        ease: "power2.out",
      },
      onToggle: (self) => {
        isInViewRef.current = self.isActive;
      },
      onUpdate: (self) => {
        const p = Math.max(0, Math.min(1, self.progress));
        setProgress(p);
        const raw = Math.max(
          0,
          Math.min(ROUNDS_DATA.length - 1, Math.round(p * (ROUNDS_DATA.length - 1)))
        );
        setActiveIdx(raw);
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  // Short transition timeline on round change (opacity always remains >= 1 for guaranteed visibility)
  useEffect(() => {
    if (reducedMotion) return;
    ensureGsapRegistered();

    if (bgLayerRef.current) {
      gsap.fromTo(
        bgLayerRef.current,
        { clipPath: "inset(0 16% 0 0)", scale: 1.07 },
        {
          clipPath: "inset(0 0% 0 0)",
          scale: 1,
          duration: 0.65,
          ease: "power3.out",
          overwrite: true,
        }
      );
    }

    if (nameRef.current && dateRef.current) {
      gsap.fromTo(
        [nameRef.current, dateRef.current],
        { y: 18 },
        {
          y: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: "power3.out",
          overwrite: true,
        }
      );
    }
  }, [activeIdx, reducedMotion]);

  const scrollToRound = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(ROUNDS_DATA.length - 1, idx));
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const top = wrapper.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const targetProgress = clamped / (ROUNDS_DATA.length - 1);
      const targetY = top + scrollable * targetProgress;

      setActiveIdx(clamped);
      setProgress(targetProgress);

      if (lenisRef?.current) {
        lenisRef.current.scrollTo(targetY, { duration: 0.7 });
      } else {
        window.scrollTo({
          top: targetY,
          behavior: reducedMotion ? "auto" : "smooth",
        });
      }
    },
    [lenisRef, reducedMotion]
  );

  // Keyboard arrows while section is in view
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!isInViewRef.current) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollToRound(activeIdx + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollToRound(activeIdx - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx, scrollToRound]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) scrollToRound(activeIdx + 1);
    else scrollToRound(activeIdx - 1);
  };

  const fillPct = Math.max(
    ((activeIdx + 1) / ROUNDS_DATA.length) * 100,
    progress * 100
  );

  const counterLabel = `${String(activeIdx + 1).padStart(2, "0")} / ${String(
    ROUNDS_DATA.length
  ).padStart(2, "0")}`;

  return (
    <section
      ref={wrapperRef}
      id="journey"
      data-section="journey"
      className="relative bg-ink text-white"
      style={{ height: "500svh", minHeight: "500dvh" }}
    >
      {/* Pure CSS sticky stage — NO GSAP pin */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="sticky top-0 grid h-[100svh] w-full grid-rows-[auto_1fr_auto] overflow-clip bg-indigo px-[clamp(20px,4vw,64px)] pt-20 pb-[clamp(16px,3svh,36px)] sm:pt-24 lg:h-[100dvh]"
      >
        {/* Full-bleed background scene + flat ink scrim at 55% */}
        <div
          ref={bgLayerRef}
          className="structural-grid-dark pointer-events-none absolute inset-0 z-0 bg-indigo"
        >
          {!failedImgs[activeRound.id] ? (
            <Image
              id="round-bg-img"
              src={activeRound.img}
              alt={activeRound.name}
              fill
              sizes="100vw"
              onError={() =>
                setFailedImgs((prev) => ({ ...prev, [activeRound.id]: true }))
              }
              className="object-cover"
            />
          ) : null}
          <div className="absolute inset-0 bg-ink/55" />
        </div>

        {/* Top Row: Heading + intro on left, 01 / 05 counter on right */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-start justify-between gap-4">
          <div className="min-w-0 space-y-1">
            <h2 className="font-display text-[clamp(22px,min(3.5vw,4.8svh),44px)] font-extrabold leading-[0.98] tracking-[-0.03em] text-white">
              Your <span className="outline-word">journey</span> starts here.
            </h2>
            <p className="hidden text-base text-white/85 sm:block">
              Five stages from first campus concept to the global finals stage.
            </p>
          </div>
          <p className="shrink-0 font-display text-lg font-extrabold tabular-nums text-cyan sm:text-xl">
            {counterLabel}
          </p>
        </div>

        {/* Main Row: 7 cols giant round name + outline date, 5 cols glass detail panel */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] min-h-0 grid-cols-1 content-center items-center gap-4 py-3 lg:grid-cols-12 lg:gap-10">
          <div className="relative min-w-0 space-y-2 lg:col-span-7">
            {/* Large faint outlined round number behind name */}
            <span
              aria-hidden="true"
              className="outline-word pointer-events-none absolute -top-8 -left-2 z-0 select-none font-display text-[clamp(5rem,min(16vw,22svh),13rem)] font-extrabold leading-none text-white/15"
            >
              {activeRound.code}
            </span>

            <h3
              ref={nameRef}
              id="round-name-big"
              className="relative z-10 font-display text-[clamp(28px,min(5vw,9.5svh),72px)] font-extrabold leading-[0.94] tracking-[-0.03em] text-white"
            >
              {activeRound.name}
            </h3>

            <p
              ref={dateRef}
              id="round-date-big"
              className="outline-word relative z-10 font-display text-[clamp(22px,min(3.2vw,5.4svh),46px)] font-extrabold leading-[1.04] text-cyan"
            >
              {activeRound.date}
            </p>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <Glass
              className="max-h-[34svh] space-y-3 overflow-y-auto rounded-2xl p-4 text-white sm:max-h-[42svh] sm:rounded-3xl sm:p-6"
            >
              <p
                id="round-desc-text"
                data-lenis-prevent
                className="text-base leading-relaxed text-white sm:text-lg"
              >
                {activeRound.desc}
              </p>

              <div className="grid grid-cols-2 gap-3 border-t border-white/25 pt-3 sm:gap-4 sm:pt-4">
                <div>
                  <p
                    id="round-countdown"
                    aria-live="polite"
                    className="font-display text-[clamp(18px,min(2.4vw,4svh),30px)] font-extrabold leading-tight text-white"
                  >
                    {daysLeft === null ? "-- days" : `${daysLeft} days`}
                  </p>
                  <p className="text-base text-white/80">live countdown</p>
                </div>
                <div>
                  <p
                    id="round-teams"
                    className="font-display text-[clamp(18px,min(2.1vw,3.6svh),26px)] font-extrabold leading-tight whitespace-nowrap text-cyan"
                  >
                    {activeRound.teamsDisplay}
                  </p>
                  <p className="text-base text-white/80">competing teams</p>
                </div>
              </div>
            </Glass>
          </div>
        </div>

        {/* Bottom Row: Controls + traveling ticket-stub marker */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] space-y-3">
          {/* Active label hint on tablet/mobile */}
          <p className="text-center text-base font-semibold text-cyan lg:hidden">
            {activeRound.code} · {activeRound.name}
          </p>

          {/* Horizontal track with traveling stub marker */}
          <div
            aria-hidden="true"
            className="relative h-1.5 w-full rounded-full bg-white/20"
          >
            <div
              className="h-full rounded-full bg-cyan transition-[width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${fillPct}%` }}
            />
            <span
              className="absolute top-1/2 h-4 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-xs bg-pink transition-[left] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ left: `${Math.max(2, Math.min(98, fillPct))}%` }}
            />
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <button
              id="round-prev-btn"
              type="button"
              aria-label="Previous round"
              disabled={activeIdx === 0}
              onClick={() => scrollToRound(activeIdx - 1)}
              className="inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-ink/60 px-3 text-base font-bold text-white transition hover:border-cyan hover:text-cyan disabled:border-white/10 disabled:text-white/35"
            >
              ←
            </button>

            <div className="grid flex-1 grid-cols-5 gap-1.5 sm:gap-3">
              {ROUNDS_DATA.map((round, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={round.id}
                    type="button"
                    aria-pressed={active}
                    aria-label={`${round.code} ${round.name}`}
                    onClick={() => scrollToRound(idx)}
                    className={cn(
                      "min-h-12 rounded-xl border px-2 py-2 text-center text-base font-semibold transition-colors sm:px-3 lg:text-left",
                      active
                        ? "border-cyan bg-cyan/15 text-cyan"
                        : "border-white/20 bg-ink/35 text-white/85 hover:border-white/50 hover:text-white"
                    )}
                  >
                    <span className="lg:hidden">{round.code}</span>
                    <span className="hidden truncate lg:block">
                      {round.code} {round.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              id="round-next-btn"
              type="button"
              aria-label="Next round"
              disabled={activeIdx === ROUNDS_DATA.length - 1}
              onClick={() => scrollToRound(activeIdx + 1)}
              className="inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-ink/60 px-3 text-base font-bold text-white transition hover:border-cyan hover:text-cyan disabled:border-white/10 disabled:text-white/35"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
