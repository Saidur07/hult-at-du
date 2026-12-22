"use client";

import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SDG_DATA } from "@/data/sdgs";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { PerfEdge } from "@/components/ui/PerfEdge";
import { cn } from "@/lib/utils";

export function Sdgs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleRow = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="sdgs"
      data-section="sdgs"
      className="relative bg-white py-28 text-ink lg:py-36"
    >
      <PerfEdge colorClass="text-white" />

      <div className="mx-auto max-w-[1440px] space-y-12 px-6 sm:px-10 lg:space-y-14 lg:px-14">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
          <SplitHeading
            as="h2"
            className="font-display text-[clamp(2.5rem,5.8vw,5rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-ink"
          >
            Real problems. Real{" "}
            <span className="outline-word">impact.</span>
          </SplitHeading>
          <p className="max-w-sm text-lg text-ink/85">
            Select any UN goal to see the local challenge and a venture idea a DU
            team could build.
          </p>
        </div>

        <div id="sdg-list" className="divide-y divide-ink/15 border-y border-ink/15">
          {SDG_DATA.map((goal, idx) => {
            const isOpen = openIndex === idx;
            const styleVars = {
              "--sdg-color": goal.color,
              "--sdg-text": goal.textColor,
            } as CSSProperties;

            return (
              <div
                key={goal.number}
                style={styleVars}
                className={cn("sdg-row", isOpen && "is-open")}
              >
                <div aria-hidden="true" className="sdg-row-fill" />

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`sdg-panel-${goal.number}`}
                  onClick={() => toggleRow(idx)}
                  className="relative z-10 flex min-h-[64px] w-full items-center justify-between gap-4 px-4 py-5 text-left"
                >
                  <span className="sdg-row-title font-display text-xl font-extrabold text-ink transition-colors sm:text-2xl">
                    {goal.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className="sdg-row-title shrink-0 text-xl font-semibold text-ink/70 transition-transform duration-300"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`sdg-panel-${goal.number}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="sdg-row-body relative z-10 overflow-hidden px-4 text-lg"
                    >
                      <div className="pb-6">
                        <p>{goal.prob}</p>
                        <p className="mt-2 font-semibold">
                          Venture idea: {goal.idea}
                        </p>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
