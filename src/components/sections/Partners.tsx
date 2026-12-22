"use client";

import {
  SPONSORS_BOTTOM_ROW,
  SPONSORS_COPY,
  SPONSORS_TOP_ROW,
} from "@/data/sponsors";
import { Marquee } from "@/components/ui/Marquee";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { PerfEdge } from "@/components/ui/PerfEdge";

export function Partners() {
  return (
    <section
      id="partners"
      data-section="partners"
      className="relative bg-white py-24 text-ink lg:py-28"
    >
      <PerfEdge colorClass="text-white" />

      <div className="mx-auto max-w-[1440px] space-y-10 px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SplitHeading
            as="h2"
            className="font-display text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[0.94] tracking-[-0.03em] text-ink"
          >
            {SPONSORS_COPY.headlinePrefix}{" "}
            <span className="outline-word">{SPONSORS_COPY.headlineOutline}</span>{" "}
            {SPONSORS_COPY.headlineSuffix}
          </SplitHeading>

          <p className="text-base font-medium text-ink/75">
            Title sponsor · Co-sponsors · Partners
          </p>
        </div>

        <div className="marquee-wrap space-y-6 overflow-hidden border-y border-ink/15 py-8">
          <Marquee direction="left">
            {SPONSORS_TOP_ROW.map((sponsor) => (
              <div
                key={sponsor.id}
                className="flex items-center gap-12 grayscale transition-all duration-300 hover:grayscale-0"
              >
                <span className="font-display text-xl font-extrabold text-ink/85 sm:text-2xl">
                  {sponsor.name}
                </span>
                <span aria-hidden="true" className="text-ink/40">
                  ·
                </span>
              </div>
            ))}
          </Marquee>

          <Marquee direction="right">
            {SPONSORS_BOTTOM_ROW.map((sponsor) => (
              <div
                key={sponsor.id}
                className="flex items-center gap-12 grayscale transition-all duration-300 hover:grayscale-0"
              >
                <span className="font-display text-xl font-extrabold text-indigo/85 sm:text-2xl">
                  {sponsor.name}
                </span>
                <span aria-hidden="true" className="text-indigo/40">
                  ·
                </span>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
