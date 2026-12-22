import type { Metadata } from "next";
import { Syne, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hanken-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://hultprizedu.org"
  ),
  title: "EF Hult Prize at University of Dhaka — 2026–27",
  description:
    "Big ideas, real impact. The University of Dhaka's launchpad for student-led social ventures competing for $1,000,000 in global seed funding.",
  openGraph: {
    title: "EF Hult Prize at University of Dhaka — 2026–27",
    description:
      "Big ideas, real impact. Compete for $1,000,000 in global seed funding.",
    images: [
      {
        url: "/images/og-card.png",
        width: 1200,
        height: 630,
        alt: "EF Hult Prize at University of Dhaka — 2026–27",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EF Hult Prize at University of Dhaka — 2026–27",
    description:
      "Big ideas, real impact. Compete for $1,000,000 in global seed funding.",
    images: ["/images/og-card.png"],
  },
};

const CRITICAL_LOADER_CSS = `
#ssr-preloader{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;justify-content:flex-end;background-color:#1b1b6b;background-image:linear-gradient(to right,rgba(255,255,255,0.06) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,0.06) 1px,transparent 1px);background-size:72px 72px;color:#ffffff;padding:0 clamp(24px,4vw,56px) clamp(28px,4.5vw,48px);box-sizing:border-box;font-family:var(--font-hanken-grotesk),system-ui,-apple-system,sans-serif;overflow:hidden;clip-path:inset(0 0 0 0);transition:clip-path 560ms cubic-bezier(0.22,1,0.36,1),opacity 320ms cubic-bezier(0.22,1,0.36,1);}
#ssr-preloader::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:0.06;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E");}
#ssr-preloader.is-exiting{clip-path:inset(0 0 100% 0);pointer-events:none;}
#ssr-preloader.is-reduced-exit{opacity:0;pointer-events:none;}
#ssr-preloader.is-done{display:none;}
#ssr-preloader-curtain{position:fixed;inset:0;z-index:99998;background:#f0359c;pointer-events:none;transform:translateY(100%);will-change:transform;}
#ssr-preloader-curtain.is-wiping{animation:loader-pink-wipe 760ms cubic-bezier(0.22,1,0.36,1) forwards;}
#ssr-preloader-curtain.is-done{display:none;}
@keyframes loader-pink-wipe{0%{transform:translateY(100%);}45%{transform:translateY(0%);}100%{transform:translateY(-100%);}}
#ssr-preloader-inner{position:relative;z-index:2;width:100%;max-width:1440px;margin:0 auto;}
#ssr-preloader-row{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:22px;}
#ssr-preloader-logo{height:clamp(64px,11vw,124px);width:auto;display:block;object-fit:contain;}
#ssr-preloader-pct{font-size:clamp(18px,2vw,24px);font-weight:700;letter-spacing:0.04em;font-variant-numeric:tabular-nums;color:#ffffff;line-height:1;padding-bottom:6px;white-space:nowrap;}
#ssr-preloader-track{position:relative;width:100%;height:4px;background:rgba(255,255,255,0.16);overflow:hidden;border-radius:999px;}
#ssr-preloader-bar{position:relative;width:100%;height:100%;background:#f0359c;transform-origin:left center;transform:scaleX(0);will-change:transform;}
#ssr-preloader-bar::after{content:"";position:absolute;top:0;left:0;right:0;height:1px;background:#2ee6f5;}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${hankenGrotesk.variable} h-full antialiased`}
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: CRITICAL_LOADER_CSS }} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full bg-ink font-body text-ink selection:bg-pink selection:text-white"
      >
        {/* Server-rendered deep indigo loader visible on byte 0 */}
        <div
          id="ssr-preloader"
          role="status"
          aria-live="polite"
          aria-label="Loading EF Hult Prize at University of Dhaka"
          suppressHydrationWarning
        >
          <div id="ssr-preloader-inner" suppressHydrationWarning>
            <div id="ssr-preloader-row" suppressHydrationWarning>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                id="ssr-preloader-logo"
                src="/logos/ef-hult-prize-white.png"
                alt="EF Hult Prize at University of Dhaka"
                width={220}
                height={140}
                decoding="sync"
                fetchPriority="high"
              />
              <span id="ssr-preloader-pct" suppressHydrationWarning>
                000%
              </span>
            </div>
            <div id="ssr-preloader-track" suppressHydrationWarning>
              <div id="ssr-preloader-bar" suppressHydrationWarning />
            </div>
          </div>
        </div>
        <div id="ssr-preloader-curtain" aria-hidden="true" suppressHydrationWarning />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-xl focus:bg-cyan focus:px-4 focus:py-3 focus:text-base focus:font-bold focus:text-ink"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
