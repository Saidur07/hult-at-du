"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG, TICKIFY_URL } from "@/data/site";
import { StubButton } from "@/components/ui/StubButton";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";

interface NavbarProps {
  ready?: boolean;
}

export function Navbar({ ready = true }: NavbarProps) {
  const [condensed, setCondensed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setCondensed(window.scrollY > 140);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header
        id="top"
        data-section="navbar"
        className={cn(
          "fixed top-4 left-1/2 z-50 -translate-x-1/2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          condensed ? "w-auto" : "w-[90%] max-w-[1296px]",
          ready ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
        )}
      >
        <nav
          aria-label="Primary"
          className={cn(
            "glass-surface flex h-[52px] items-center justify-between rounded-2xl text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            condensed ? "gap-3 px-3" : "gap-3 px-3 sm:px-6"
          )}
        >
          <a
            href="#hero"
            aria-label={SITE_CONFIG.brand}
            className="flex items-center gap-3 whitespace-nowrap"
          >
            <BrandLogo size="sm" priority />
            {!condensed ? (
              <span className="hidden font-display text-base font-extrabold tracking-tight text-white sm:inline lg:text-lg">
                {SITE_CONFIG.brand}
              </span>
            ) : null}
          </a>

          {!condensed ? (
            <div className="hidden items-center gap-7 lg:flex">
              {SITE_CONFIG.navLinks.map((link) => (
                <a key={link.href} href={link.href} className="nav-link">
                  {link.label}
                </a>
              ))}
            </div>
          ) : null}

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className={cn(!condensed && "hidden sm:block")}>
              <StubButton
                href={TICKIFY_URL}
                external={TICKIFY_URL !== "#register"}
                size="sm"
                className="stub-btn-nav"
              >
                <span className="sm:hidden">Register</span>
                <span className="hidden sm:inline">{SITE_CONFIG.registerCta}</span>
              </StubButton>
            </div>

            {!condensed ? (
              <button
                type="button"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu-sheet"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                onClick={() => setMenuOpen((v) => !v)}
                className="inline-flex h-10 min-h-10 min-w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-4 text-sm font-semibold text-white lg:hidden"
              >
                {menuOpen ? "Close" : "Menu"}
              </button>
            ) : null}
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu-sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink/95 px-6 pt-24 pb-10 text-white backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {SITE_CONFIG.navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.05 * idx,
                    duration: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-white/15 py-3 font-display text-3xl font-extrabold text-white transition-colors hover:text-cyan"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <div className="space-y-4">
              <StubButton
                href={TICKIFY_URL}
                external={TICKIFY_URL !== "#register"}
                onClick={() => setMenuOpen(false)}
                className="w-full"
              >
                {SITE_CONFIG.registerCta}
              </StubButton>
              <p className="text-center text-base text-white/75">
                {SITE_CONFIG.locationShort} · {SITE_CONFIG.season}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
