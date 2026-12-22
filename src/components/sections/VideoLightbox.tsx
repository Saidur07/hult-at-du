"use client";

import { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { PROMO_VIDEO_DATA } from "@/data/site";
import { Glass } from "@/components/ui/Glass";

interface VideoLightboxProps {
  open: boolean;
  onClose: () => void;
}

export default function VideoLightbox({ open, onClose }: VideoLightboxProps) {
  const origin = useSyncExternalStore(
    () => () => {},
    () => window.location.origin,
    () => ""
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  const videoId = PROMO_VIDEO_DATA.youtubeId;
  const originParam = origin ? `&origin=${encodeURIComponent(origin)}` : "";
  const embedSrc = videoId
    ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&controls=1&playsinline=1&rel=0&modestbranding=1&enablejsapi=1${originParam}`
    : null;

  return createPortal(
    <div
      id="video-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Campus launch promo"
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-xl sm:p-8"
    >
      <div
        className="relative w-full max-w-5xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="font-display text-lg font-bold text-white sm:text-xl">
            {PROMO_VIDEO_DATA.subtitle}
          </p>
          <Glass className="rounded-2xl">
            <button
              id="lightbox-close-btn"
              type="button"
              onClick={onClose}
              aria-label="Close promo video"
              className="min-h-12 min-w-12 px-5 text-base font-semibold text-cyan hover:text-white"
            >
              Close
            </button>
          </Glass>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/20 bg-black shadow-2xl">
          {embedSrc ? (
            <iframe
              id="promo-lightbox-iframe"
              src={embedSrc}
              title={PROMO_VIDEO_DATA.subtitle}
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center text-white">
              <p className="font-display text-2xl font-extrabold">
                Could not load promo video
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
    </div>,
    document.body
  );
}
