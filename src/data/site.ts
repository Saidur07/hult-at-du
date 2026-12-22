import { parseYouTubeId } from "@/lib/youtube";

export const TICKIFY_URL = process.env.NEXT_PUBLIC_TICKIFY_URL || "#register";

export interface NavLinkItem {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  brand: "EF Hult Prize at DU",
  season: "2026–27",
  email: "hultprize@du.ac.bd",
  location: "University of Dhaka",
  locationShort: "University of Dhaka",
  registerCta: "Register on Tickify",
  navLinks: [
    { label: "Journey", href: "#journey" },
    { label: "SDGs", href: "#sdgs" },
    { label: "Prizes", href: "#prizes" },
    { label: "Team", href: "#team" },
    { label: "Handbook", href: "#handbook" },
  ] satisfies NavLinkItem[],
  footerLinks: [
    { label: "About", href: "#about" },
    { label: "Journey", href: "#journey" },
    { label: "SDGs", href: "#sdgs" },
    { label: "Prizes", href: "#prizes" },
    { label: "Team", href: "#team" },
    { label: "Handbook", href: "#handbook" },
  ] satisfies NavLinkItem[],
} as const;

export const HERO_DATA = {
  eyebrow: "University of Dhaka · Season 2026–27",
  headlinePrefix: "Hult at",
  headlineOutline: "DU",
  description:
    "Big ideas, real impact. The University of Dhaka's launchpad for student-led social ventures competing for $1,000,000 in global seed funding.",
  primaryCta: "Register on Tickify",
  secondaryCta: "Watch the promo",
  ticket: {
    topLeft: "Admit one team",
    topRight: "2026–27",
    amount: "$1,000,000",
    tagline: "One million to change the world.",
    bottomLeft: "University of Dhaka",
    bottomRight: "Free entry",
  },
} as const;

// Replace with the real EF Hult Prize at DU YouTube video URL
export const PROMO_YOUTUBE_URL = "https://www.youtube.com/watch?v=0NKzlMFG_Ho";
export const PROMO_YOUTUBE_ID = parseYouTubeId(PROMO_YOUTUBE_URL);

export const PROMO_VIDEO_DATA = {
  title: "[PROMO VIDEO]",
  subtitle: "2026–27 Official Campus Launch Promo",
  youtubeUrl: PROMO_YOUTUBE_URL,
  youtubeId: PROMO_YOUTUBE_ID,
  posterSrc: "/images/promo_poster.jpg",
} as const;

export interface AboutRow {
  label: string;
  value: string;
}

export const ABOUT_DATA = {
  headlineBefore: "Ideas can",
  headlineOutline: "change",
  headlineAfter: "everything.",
  watermarkWord: "IDEAS",
  paragraph:
    "People call Hult Prize the Nobel Prize for students. You build a for-profit social business that tackles one of the world's biggest problems, starting right here at University of Dhaka.",
  statTarget: 1_000_000,
  statDisplay: "$1,000,000",
  statCaption: "Annual global seed funding awarded to the winning student venture.",
  rows: [
    {
      label: "Who can join",
      value:
        "Any enrolled University of Dhaka undergraduate, master's, or PhD student.",
    },
    {
      label: "Team size",
      value: "2 to 4 students from any department or faculty.",
    },
    {
      label: "Registration fee",
      value: "Free for all DU teams via Tickify.",
    },
    {
      label: "How you are judged",
      value:
        "Problem urgency, revenue viability, measurable impact, and team execution.",
    },
    {
      label: "Pitch format",
      value: "4 minutes to pitch, followed by 4 minutes of live Q&A.",
    },
  ] satisfies AboutRow[],
} as const;

export interface StageItem {
  numeral: string;
  label: string;
  titlePrefix: string;
  titleOutline: string;
  description: string;
  theme: "pink" | "indigo" | "white" | "ink";
}

export const STAGES_DATA = {
  headlinePrefix: "More than a",
  headlineOutline: "competition.",
  subtitle:
    "Every stage turns a notebook idea into a venture an investor would take seriously.",
  stages: [
    {
      numeral: "01",
      label: "Stage 01",
      titlePrefix: "Problem",
      titleOutline: "discovery",
      description:
        "Field research across Dhaka communities to validate a real, urgent problem worth solving.",
      theme: "pink",
    },
    {
      numeral: "02",
      label: "Stage 02",
      titlePrefix: "Venture",
      titleOutline: "clinics",
      description:
        "1-on-1 mentorship on unit economics, go-to-market, and legal structure from alumni founders.",
      theme: "indigo",
    },
    {
      numeral: "03",
      label: "Stage 03",
      titlePrefix: "MVP",
      titleOutline: "validation",
      description:
        "Customer interviews, early traction, and pilot numbers tested before you step on stage.",
      theme: "white",
    },
    {
      numeral: "04",
      label: "Stage 04",
      titlePrefix: "Investor",
      titleOutline: "jury",
      description:
        "Pitch live to national VCs, corporate leaders, and University of Dhaka faculty.",
      theme: "ink",
    },
  ] satisfies StageItem[],
} as const;

export const NATIONALS_DATA = {
  headlinePrefix: "Big ideas deserve a",
  headlineOutline: "bigger",
  headlineSuffix: "stage.",
  description:
    "The DU campus champion advances directly to Bangladesh Nationals 2027, hosted at University of Dhaka in February, then competes for the Global Accelerator in London and the $1,000,000 Global Finals.",
  cta: "Register on Tickify",
} as const;

export const FINAL_CTA_DATA = {
  headlinePrefix: "The next big idea could be",
  headlineOutline: "yours.",
  description:
    "Build a DU team of 2 to 4 students and take your first step toward $1,000,000 in seed funding.",
  bandText: "Admit one team",
  ticket: {
    topLeft: "Admit one team",
    topRight: "2026–27",
    title: "University of Dhaka",
    subtitle: "Register free on Tickify",
    bottomLeft: "Oct – Nov 2026",
    bottomRight: "Open registration →",
    stubLabel: "Tear to admit →",
    admittedStamp: "ADMITTED",
  },
} as const;
