"use client";

import { PRIZES_COPY, PRIZES_DATA } from "@/data/prizes";
import { Ticket } from "@/components/ui/Ticket";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { PerfEdge } from "@/components/ui/PerfEdge";
import { cn } from "@/lib/utils";

export function Prizes() {
  return (
    <section
      id="prizes"
      data-section="prizes"
      className="structural-grid-light relative bg-white py-28 text-ink lg:py-36"
    >
      <PerfEdge colorClass="text-white" />

      <div className="mx-auto max-w-[1440px] space-y-12 px-6 sm:px-10 lg:space-y-16 lg:px-14">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
          <SplitHeading
            as="h2"
            className="font-display text-[clamp(2.25rem,6vw,5.25rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-ink"
          >
            {PRIZES_COPY.headlinePrefix}{" "}
            <span className="outline-word">{PRIZES_COPY.headlineOutline}</span>{" "}
            {PRIZES_COPY.headlineSuffix}
          </SplitHeading>
          <p className="max-w-sm text-lg text-ink/80">{PRIZES_COPY.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          {PRIZES_DATA.map((prize) => {
            const isChampion = prize.variant === "gradient";
            const bgClass =
              prize.variant === "indigo"
                ? "bg-indigo"
                : prize.variant === "ink"
                  ? "bg-ink"
                  : "";

            return (
              <div
                key={prize.id}
                className={cn(
                  "@container min-w-0 lg:col-span-4",
                  isChampion
                    ? "order-first lg:order-2"
                    : prize.id === "first-runner-up"
                      ? "order-2 lg:order-1"
                      : "order-3 lg:order-3"
                )}
              >
                <Ticket
                  gradient={isChampion}
                  tilt
                  maxTiltDeg={6}
                  shiftGrain={isChampion}
                  className={cn(
                    "flex w-full flex-col justify-between text-white",
                    isChampion
                      ? "min-h-[420px] p-7 shadow-2xl sm:min-h-[500px] sm:p-10"
                      : prize.id === "first-runner-up"
                        ? "min-h-[360px] p-7 shadow-xl sm:min-h-[420px] sm:p-8"
                        : "min-h-[340px] p-7 shadow-xl sm:min-h-[390px] sm:p-8",
                    bgClass
                  )}
                >
                  <div
                    className={cn(
                      "relative z-10 space-y-4 border-b pb-6",
                      isChampion ? "border-white/30" : "border-white/20"
                    )}
                  >
                    <p
                      className={cn(
                        "text-base font-semibold",
                        isChampion ? "text-white" : "text-cyan"
                      )}
                    >
                      {prize.tierLabel}
                    </p>
                    <h3
                      className={cn(
                        "text-balance font-display font-extrabold text-white",
                        isChampion ? "text-2xl sm:text-3xl" : "text-2xl"
                      )}
                    >
                      {prize.title}
                    </h3>
                    <p
                      className={cn(
                        "text-balance font-display font-extrabold leading-tight break-words text-white",
                        isChampion
                          ? "text-[clamp(1.65rem,8cqw,2.75rem)]"
                          : "text-[clamp(1.5rem,7cqw,2.25rem)]"
                      )}
                    >
                      {prize.amount}
                    </p>
                  </div>

                  <div className="relative z-10 space-y-3 pt-6">
                    <p
                      className={cn(
                        "text-balance text-white",
                        isChampion ? "text-xl font-bold" : "text-lg font-semibold"
                      )}
                    >
                      {prize.highlight}
                    </p>
                    <p
                      className={cn(
                        "text-balance text-base",
                        isChampion ? "text-white/95" : "text-white/85"
                      )}
                    >
                      {prize.benefits}
                    </p>
                  </div>
                </Ticket>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
