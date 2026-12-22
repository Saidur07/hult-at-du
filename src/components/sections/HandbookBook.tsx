"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PageFlip } from "page-flip";
import { CHAPTERS_DATA, HANDBOOK_COPY } from "@/data/faq";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function createBookPages(): HTMLElement[] {
  const pages: HTMLElement[] = [];

  // 1. Hard Front Cover (Inner absolute flex wrapper so St.PageFlip never overrides padding/alignment)
  const frontCover = document.createElement("div");
  frontCover.dataset.bookPage = "true";
  frontCover.dataset.density = "hard";
  frontCover.className = "poster-gradient";
  frontCover.style.cssText =
    "position:relative;width:100%;height:100%;box-sizing:border-box;overflow:hidden;";
  frontCover.innerHTML = `
    <div class="poster-gradient handbook-cover-inner" style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(36px,4.5vw,52px) clamp(32px,4vw,48px);box-sizing:border-box;border-radius:0 18px 18px 0;border:1px solid rgba(255,255,255,0.3);box-shadow:inset 10px 0 22px rgba(11,11,36,0.16);color:#FFFFFF;overflow:hidden;background:linear-gradient(135deg,#F0359C 0%,#7B5CF0 52%,#2EE6F5 100%);">
      <div style="position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:16px;border-bottom:1px solid rgba(255,255,255,0.32);padding-bottom:18px;">
        <span style="display:inline-flex;align-items:center;justify-content:center;width:60px;height:42px;background:#FFFFFF;border-radius:10px;padding:5px;box-sizing:border-box;flex-shrink:0;box-shadow:0 6px 16px rgba(11,11,36,0.2);">
          <img src="/logos/ef-hult-prize.png" alt="EF Hult Prize" style="width:100%;height:100%;object-fit:contain;display:block;" />
        </span>
        <span style="font-size:16px;font-weight:700;letter-spacing:0.04em;color:#FFFFFF;white-space:nowrap;">2026–27</span>
      </div>
      <div style="position:relative;z-index:2;display:flex;flex-direction:column;gap:14px;padding:20px 0;">
        <p style="font-size:16px;font-weight:600;letter-spacing:0.02em;color:rgba(255,255,255,0.92);margin:0;">${HANDBOOK_COPY.coverEyebrow}</p>
        <p style="font-family:var(--font-syne),sans-serif;font-size:clamp(22px,2.4vw,28px);font-weight:800;line-height:1.12;letter-spacing:-0.02em;color:#FFFFFF;margin:0;text-wrap:balance;">${HANDBOOK_COPY.coverTitle}</p>
      </div>
      <div style="position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:12px;border-top:1px dashed rgba(255,255,255,0.48);padding-top:18px;font-size:16px;font-weight:600;color:#FFFFFF;">
        <span>University of Dhaka</span>
        <span style="white-space:nowrap;">Open →</span>
      </div>
    </div>
  `;
  pages.push(frontCover);

  // 2. 12 Soft Content Pages (6 spreads: Left = Question, Right = Answer)
  // Explicit inline styles ensure PageFlip always renders crisp warm paper regardless of CSS specificity
  CHAPTERS_DATA.forEach((chapter, idx) => {
    const numLabel = String(idx + 1).padStart(2, "0");

    // Left page: Question
    const qPage = document.createElement("div");
    qPage.dataset.bookPage = "true";
    qPage.className = "handbook-paper-left";
    qPage.style.cssText =
      "position:relative;width:100%;height:100%;box-sizing:border-box;overflow:hidden;";
    qPage.innerHTML = `
      <div class="handbook-paper-left" style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;gap:16px;padding:clamp(22px,4vw,38px) clamp(20px,3.5vw,34px);box-sizing:border-box;">
        <span aria-hidden="true" style="position:absolute;right:18px;bottom:48px;font-family:var(--font-syne),sans-serif;font-size:clamp(64px,8vw,96px);font-weight:800;line-height:1;color:rgba(27,27,107,0.08);pointer-events:none;user-select:none;">${numLabel}</span>
        <span aria-hidden="true" style="position:absolute;top:50%;left:-8px;width:16px;height:16px;border-radius:9999px;background:#1B1B6B;transform:translateY(-50%);opacity:0.25;"></span>
        <div style="position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(11,11,36,0.16);padding-bottom:12px;font-size:16px;font-weight:600;color:#1B1B6B;">
          <span>Spread ${numLabel}</span>
          <span>Question</span>
        </div>
        <h3 style="position:relative;z-index:2;margin:auto 0;padding:18px 0;font-family:var(--font-syne),sans-serif;font-size:clamp(20px,2.5vw,32px);font-weight:800;line-height:1.1;letter-spacing:-0.025em;color:#0B0B24;text-wrap:balance;">${chapter.q}</h3>
        <div style="position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;border-top:1px solid rgba(11,11,36,0.16);padding-top:12px;font-size:16px;font-weight:600;color:rgba(11,11,36,0.72);">
          <img src="/logos/ef-hult-prize.png" alt="" style="height:22px;width:32px;object-fit:contain;background:#FFFFFF;border-radius:4px;padding:2px;" />
          <span style="font-variant-numeric:tabular-nums;">${idx * 2 + 1}</span>
        </div>
      </div>
    `;
    pages.push(qPage);

    // Right page: Answer
    const aPage = document.createElement("div");
    aPage.dataset.bookPage = "true";
    aPage.className = "handbook-paper-right";
    aPage.style.cssText =
      "position:relative;width:100%;height:100%;box-sizing:border-box;overflow:hidden;";
    aPage.innerHTML = `
      <div class="handbook-paper-right" style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;gap:16px;padding:clamp(22px,4vw,38px) clamp(20px,3.5vw,34px);box-sizing:border-box;">
        <span aria-hidden="true" style="position:absolute;top:50%;right:-8px;width:16px;height:16px;border-radius:9999px;background:#1B1B6B;transform:translateY(-50%);opacity:0.25;"></span>
        <div style="position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(11,11,36,0.16);padding-bottom:12px;font-size:16px;font-weight:600;color:#1B1B6B;">
          <span>Answer</span>
          <span>Spread ${numLabel}</span>
        </div>
        <p style="position:relative;z-index:2;margin:auto 0;padding:18px 0;font-family:var(--font-hanken-grotesk),sans-serif;font-size:clamp(16px,1.5vw,19px);line-height:1.62;font-weight:500;color:#0B0B24;">${chapter.a}</p>
        <div style="position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;border-top:1px solid rgba(11,11,36,0.16);padding-top:12px;font-size:16px;font-weight:600;color:rgba(11,11,36,0.72);">
          <span style="font-variant-numeric:tabular-nums;">${idx * 2 + 2}</span>
          <img src="/logos/ef-hult-prize.png" alt="" style="height:22px;width:32px;object-fit:contain;background:#FFFFFF;border-radius:4px;padding:2px;" />
        </div>
      </div>
    `;
    pages.push(aPage);
  });

  // 3. Hard Back Cover (Inner absolute flex wrapper matching front cover)
  const backCover = document.createElement("div");
  backCover.dataset.bookPage = "true";
  backCover.dataset.density = "hard";
  backCover.className = "poster-gradient";
  backCover.style.cssText =
    "position:relative;width:100%;height:100%;box-sizing:border-box;overflow:hidden;";
  backCover.innerHTML = `
    <div class="poster-gradient handbook-cover-inner" style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(36px,4.5vw,52px) clamp(32px,4vw,48px);box-sizing:border-box;border-radius:18px 0 0 18px;border:1px solid rgba(255,255,255,0.3);box-shadow:inset -10px 0 22px rgba(11,11,36,0.16);color:#FFFFFF;overflow:hidden;background:linear-gradient(135deg,#F0359C 0%,#7B5CF0 52%,#2EE6F5 100%);">
      <div style="position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:16px;border-bottom:1px solid rgba(255,255,255,0.32);padding-bottom:18px;">
        <span style="font-size:16px;font-weight:600;color:#FFFFFF;">University of Dhaka</span>
        <span style="font-size:16px;font-weight:700;letter-spacing:0.04em;color:#FFFFFF;white-space:nowrap;">2026–27</span>
      </div>
      <div style="position:relative;z-index:2;display:flex;flex-direction:column;align-items:flex-end;text-align:right;gap:14px;padding:20px 0;">
        <p style="font-size:16px;font-weight:600;letter-spacing:0.02em;color:rgba(255,255,255,0.92);margin:0;">EF Hult Prize at DU</p>
        <p style="font-family:var(--font-syne),sans-serif;font-size:clamp(24px,2.6vw,30px);font-weight:800;line-height:1.12;letter-spacing:-0.02em;color:#FFFFFF;margin:0;text-wrap:balance;">See you on stage.</p>
      </div>
      <div style="position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:12px;border-top:1px dashed rgba(255,255,255,0.48);padding-top:18px;">
        <span style="font-size:16px;font-weight:600;color:#FFFFFF;">hultprize@du.ac.bd</span>
        <span style="display:inline-flex;align-items:center;justify-content:center;width:54px;height:38px;background:#FFFFFF;border-radius:9px;padding:4px;box-sizing:border-box;flex-shrink:0;box-shadow:0 6px 16px rgba(11,11,36,0.2);">
          <img src="/logos/ef-hult-prize.png" alt="EF Hult Prize" style="width:100%;height:100%;object-fit:contain;display:block;" />
        </span>
      </div>
    </div>
  `;
  pages.push(backCover);

  return pages;
}

export default function HandbookBook() {
  const frameRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<PageFlip | null>(null);
  const currentPageRef = useRef(0);
  const lastModeRef = useRef<"spread" | "portrait" | null>(null);
  const reducedMotion = useReducedMotion();

  const [pageIndex, setPageIndex] = useState(0);
  const [sizeSpec, setSizeSpec] = useState<{
    pageW: number;
    pageH: number;
    portrait: boolean;
  }>({ pageW: 360, pageH: 480, portrait: false });

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const measure = () => {
      const w = frame.clientWidth;
      if (w < 100) return;
      const portrait = window.innerWidth < 1024;
      const maxBookH = Math.max(300, window.innerHeight * 0.66);
      const maxPageWByH = Math.floor(maxBookH * 0.75);
      const maxPageWByW = portrait
        ? Math.floor(Math.max(240, w - 32))
        : Math.floor(Math.max(240, (w - 48) / 2));
      const pageW = Math.min(390, maxPageWByH, maxPageWByW);
      const pageH = Math.round((pageW * 4) / 3);
      setSizeSpec((prev) =>
        prev.pageW === pageW &&
        prev.pageH === pageH &&
        prev.portrait === portrait
          ? prev
          : { pageW, pageH, portrait }
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(frame);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const prevMode = lastModeRef.current;
    const nextMode = sizeSpec.portrait ? "portrait" : "spread";
    lastModeRef.current = nextMode;

    host.innerHTML = "";
    const bookRoot = document.createElement("div");
    bookRoot.style.margin = "0 auto";
    const pages = createBookPages();
    pages.forEach((p) => bookRoot.appendChild(p));
    host.appendChild(bookRoot);

    const pf = new PageFlip(bookRoot, {
      width: sizeSpec.pageW,
      height: sizeSpec.pageH,
      size: "fixed",
      showCover: true,
      flippingTime: reducedMotion ? 200 : 900,
      drawShadow: true,
      maxShadowOpacity: 0.45,
      useMouseEvents: true,
      showPageCorners: true,
      mobileScrollSupport: false,
      usePortrait: sizeSpec.portrait,
    });

    pf.loadFromHTML(pages);

    const resumeIdx = prevMode && currentPageRef.current > 0 ? currentPageRef.current : 0;
    if (resumeIdx > 0) {
      window.requestAnimationFrame(() => {
        try {
          pf.flip(resumeIdx);
        } catch {
          // ignore
        }
      });
    }

    pf.on("flip", (e: { data: number }) => {
      currentPageRef.current = e.data;
      setPageIndex(e.data);
    });

    flipRef.current = pf;

    return () => {
      try {
        pf.destroy();
      } catch {
        // ignore
      }
      flipRef.current = null;
      host.innerHTML = "";
    };
  }, [sizeSpec.pageW, sizeSpec.pageH, sizeSpec.portrait, reducedMotion]);

  const goPrev = useCallback(() => {
    flipRef.current?.flipPrev();
  }, []);

  const goNext = useCallback(() => {
    flipRef.current?.flipNext();
  }, []);

  const closeToCover = useCallback(() => {
    flipRef.current?.flip(0);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  const totalPages = CHAPTERS_DATA.length * 2 + 2;
  const currentSpread =
    pageIndex === 0
      ? 0
      : pageIndex >= totalPages - 1
        ? CHAPTERS_DATA.length + 1
        : Math.min(CHAPTERS_DATA.length, Math.ceil(pageIndex / 2));

  const statusLabel =
    currentSpread === 0
      ? "Cover"
      : currentSpread > CHAPTERS_DATA.length
        ? "Back cover"
        : `Spread ${currentSpread} of ${CHAPTERS_DATA.length}`;

  // Exact pixel shift to center closed front/back cover in desktop two-page spread mode
  const shiftPx = sizeSpec.portrait
    ? 0
    : currentSpread === 0
      ? -Math.round(sizeSpec.pageW / 2)
      : currentSpread > CHAPTERS_DATA.length
        ? Math.round(sizeSpec.pageW / 2)
        : 0;

  return (
    <div
      id="handbook-open"
      ref={frameRef}
      className="mx-auto flex w-full max-w-[960px] flex-col items-center gap-6"
    >
      <div className="relative flex w-full items-center justify-center overflow-hidden rounded-3xl border border-white/15 bg-ink/40 px-4 py-8 shadow-[0_30px_60px_rgba(0,0,0,0.45)] sm:px-8 sm:py-12 lg:px-10 lg:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-1/2 h-5 w-[72%] -translate-x-1/2 rounded-full bg-black/45 blur-md"
        />

        <div
          ref={hostRef}
          data-cursor="Drag"
          style={{ transform: `translateX(${shiftPx}px)` }}
          className="relative z-10 flex w-full items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
      </div>

      {/* Control Bar Attached Directly to Book Container */}
      <div className="flex w-full flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/20 bg-ink/75 px-4 py-3 text-white backdrop-blur-md sm:gap-4 sm:px-6">
        <button
          id="book-prev"
          type="button"
          onClick={goPrev}
          aria-label="Previous page"
          className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-xl border border-white/20 px-4 text-base font-semibold text-white transition hover:border-cyan hover:text-cyan"
        >
          ← Previous
        </button>

        <div className="flex items-center gap-3 text-base">
          <span
            id="book-chapter"
            className="font-semibold tabular-nums text-cyan"
          >
            {statusLabel}
          </span>
          {currentSpread > 0 ? (
            <button
              id="book-close"
              type="button"
              onClick={closeToCover}
              className="min-h-12 px-2 text-base font-medium text-white/90 underline hover:text-cyan"
            >
              Cover
            </button>
          ) : null}
        </div>

        <button
          id="book-next"
          type="button"
          onClick={goNext}
          aria-label="Next page"
          className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-xl border border-white/20 px-4 text-base font-semibold text-white transition hover:border-cyan hover:text-cyan"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
