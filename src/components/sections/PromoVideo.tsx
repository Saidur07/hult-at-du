"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PROMO_VIDEO_DATA } from "@/data/site";
import { PerfEdge } from "@/components/ui/PerfEdge";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";

const VideoLightbox = dynamic(() => import("./VideoLightbox"), { ssr: false });

export function PromoVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const nearViewport = useInView(sectionRef, { rootMargin: "300px", once: true });
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // ScrollTrigger clip-path scrub expansion on section frame ONLY (lightbox is a body portal)
  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame || reducedMotion) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { clipPath: "inset(6% 7% 6% 7% round 28px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            end: "center center",
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const videoId = PROMO_VIDEO_DATA.youtubeId;
  const previewSrc =
    videoId && nearViewport && !reducedMotion && !lightboxOpen
      ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&playsinline=1&modestbranding=1&rel=0`
      : null;

  return (
    <section
      ref={sectionRef}
      id="promo-video"
      data-section="promo-video"
      className="relative bg-ink py-16 text-white lg:py-24"
    >
      <PerfEdge colorClass="text-ink" />

      <div className="mx-auto max-w-[1440px] px-3 sm:px-8 lg:px-14">
        <div
          ref={frameRef}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/15 bg-indigo text-white shadow-2xl sm:aspect-video"
        >
          {/* Poster facade */}
          <Image
            src={PROMO_VIDEO_DATA.posterSrc}
            alt={PROMO_VIDEO_DATA.subtitle}
            fill
            sizes="(max-width: 768px) 100vw, 1320px"
            className="object-cover"
          />

          {/* Muted, looped inline preview iframe with pointer-events-none */}
          {previewSrc ? (
            <iframe
              src={previewSrc}
              title={PROMO_VIDEO_DATA.subtitle}
              allow="autoplay; encrypted-media; picture-in-picture"
              tabIndex={-1}
              className="pointer-events-none relative z-10 h-full w-full scale-110 border-0"
            />
          ) : null}

          {/* Transparent click trigger opening portal lightbox with native YouTube controls */}
          {videoId ? (
            <button
              id="promo-open-btn"
              type="button"
              data-cursor="Play"
              aria-label="Watch the promo"
              onClick={() => setLightboxOpen(true)}
              className="absolute inset-0 z-20 flex h-full w-full cursor-pointer flex-col items-center justify-center bg-ink/45 px-6 text-center transition-colors hover:bg-ink/30"
            >
              <span className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-6xl">
                Watch the promo
              </span>
              <span className="mt-3 text-base text-white/90 sm:text-lg">
                {PROMO_VIDEO_DATA.subtitle}
              </span>
            </button>
          ) : (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-ink/60 px-6 text-center">
              <p className="font-display text-2xl font-extrabold text-white sm:text-4xl">
                {PROMO_VIDEO_DATA.subtitle}
              </p>
              <a
                href={PROMO_VIDEO_DATA.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="stub-btn stub-btn-primary stub-btn-sm"
              >
                Watch on YouTube →
              </a>
            </div>
          )}
        </div>
      </div>

      <VideoLightbox
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
