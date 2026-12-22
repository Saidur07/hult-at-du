"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CHAPTERS_DATA, HANDBOOK_COPY } from "@/data/faq";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { PerfEdge } from "@/components/ui/PerfEdge";
import { cn } from "@/lib/utils";

const HandbookBook = dynamic(() => import("./HandbookBook"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[360px] w-full max-w-[920px] items-center justify-center rounded-3xl border border-white/15 bg-ink/40 p-10 text-white">
      <p className="font-display text-xl font-bold">Loading handbook…</p>
    </div>
  ),
});

export function Handbook() {
  const [mode, setMode] = useState<"handbook" | "faq">("handbook");
  const [openFaqId, setOpenFaqId] = useState<number | null>(1);

  return (
    <section
      id="handbook"
      data-section="handbook"
      className="structural-grid-dark relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-indigo py-24 text-white sm:py-28 lg:py-32"
    >
      <PerfEdge colorClass="text-indigo" />

      {/* Soft vignette & fine film grain (no glow) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(11,11,36,0.65)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center space-y-12 px-5 sm:px-10 lg:space-y-16 lg:px-14">
        <div className="flex w-full flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SplitHeading
            as="h2"
            className="font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-white"
          >
            {HANDBOOK_COPY.headlinePrefix}{" "}
            <span className="outline-word">{HANDBOOK_COPY.headlineOutline}</span>
          </SplitHeading>

          {/* Handbook / FAQ Toggle with sliding indicator */}
          <div
            role="tablist"
            aria-label="Handbook view mode"
            className="relative inline-flex self-start rounded-2xl border border-white/25 bg-ink/50 p-1.5 backdrop-blur-md lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "handbook"}
              onClick={() => setMode("handbook")}
              className={cn(
                "relative z-10 min-h-12 rounded-xl px-5 py-2.5 text-base font-semibold transition-colors",
                mode === "handbook" ? "text-ink" : "text-white hover:text-cyan"
              )}
            >
              {mode === "handbook" ? (
                <motion.span
                  layoutId="handbook-mode-pill"
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 -z-10 rounded-xl bg-cyan"
                />
              ) : null}
              Handbook
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "faq"}
              onClick={() => setMode("faq")}
              className={cn(
                "relative z-10 min-h-12 rounded-xl px-5 py-2.5 text-base font-semibold transition-colors",
                mode === "faq" ? "text-ink" : "text-white hover:text-cyan"
              )}
            >
              {mode === "faq" ? (
                <motion.span
                  layoutId="handbook-mode-pill"
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 -z-10 rounded-xl bg-cyan"
                />
              ) : null}
              FAQ
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {mode === "handbook" ? (
            <motion.div
              key="handbook-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full justify-center"
            >
              <HandbookBook />
            </motion.div>
          ) : (
            <motion.div
              key="faq-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-4xl divide-y divide-white/20 rounded-3xl border border-white/20 bg-ink/65 px-6 backdrop-blur-md sm:px-8"
            >
              {CHAPTERS_DATA.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() =>
                        setOpenFaqId((prev) =>
                          prev === item.id ? null : item.id
                        )
                      }
                      className="flex min-h-[68px] w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="font-display text-xl font-bold text-white sm:text-2xl">
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "inline-flex h-8 w-8 shrink-0 items-center justify-center text-2xl font-bold text-cyan transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                          isOpen && "rotate-45"
                        )}
                      >
                        +
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={`faq-panel-${item.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 text-lg leading-relaxed text-white/90">
                            {item.a}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        <dl className="sr-only">
          {CHAPTERS_DATA.map((ch) => (
            <div key={ch.id}>
              <dt>{ch.q}</dt>
              <dd>{ch.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
