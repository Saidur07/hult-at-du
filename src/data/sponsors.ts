export type SponsorTier = "Title sponsor" | "Co-sponsors" | "Partners";

export interface SponsorItem {
  id: string;
  name: string;
  tier: SponsorTier;
  logoPath?: string;
}

export const SPONSORS_COPY = {
  headlinePrefix: "Backed by",
  headlineOutline: "people",
  headlineSuffix: "who believe in students.",
} as const;

export const SPONSORS_TOP_ROW: SponsorItem[] = [
  { id: "hpf", name: "Hult Prize Foundation", tier: "Title sponsor" },
  { id: "du", name: "University of Dhaka", tier: "Partners" },
  { id: "ef", name: "EF Education First", tier: "Title sponsor" },
  {
    id: "bylc",
    name: "Bangladesh Youth Leadership Center",
    tier: "Partners",
  },
];

export const SPONSORS_BOTTOM_ROW: SponsorItem[] = [
  { id: "sb", name: "Startup Bangladesh", tier: "Co-sponsors" },
  { id: "duil", name: "DU Innovation Lab", tier: "Partners" },
  { id: "ihd", name: "Impact Hub Dhaka", tier: "Co-sponsors" },
  { id: "tickify", name: "Tickify", tier: "Partners" },
];
