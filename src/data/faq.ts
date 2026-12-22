export interface HandbookChapter {
  id: number;
  q: string;
  a: string;
}

export const HANDBOOK_COPY = {
  headlinePrefix: "Questions? Open the",
  headlineOutline: "handbook.",
  coverEyebrow: "EF Hult Prize at DU",
  coverTitle: "Competitor handbook 2026–27",
  coverAction: "Click cover to open →",
  bgImage: "/images/image_2.png",
  bgAlt: "Call for Volunteers",
} as const;

export const CHAPTERS_DATA: HandbookChapter[] = [
  {
    id: 1,
    q: "Who can take part?",
    a: "Any currently enrolled DU undergraduate, master's or PhD student. Teams need 2 to 4 members and mixed departments are welcome.",
  },
  {
    id: 2,
    q: "How big can a team be?",
    a: "2 to 4 students, mostly from DU, with one Team Captain.",
  },
  {
    id: 3,
    q: "Do we need a registered startup?",
    a: "No. Early ideas are fine, but it has to be a viable for-profit social business, not a charity.",
  },
  {
    id: 4,
    q: "Which UN goals count?",
    a: "All 17, with a clear link to at least one.",
  },
  {
    id: 5,
    q: "Is there a fee?",
    a: "No, it is free, and shortlisted teams get free mentorship and pitch workshops.",
  },
  {
    id: 6,
    q: "What if we win the Campus Round?",
    a: "The DU Campus Champion gets a direct slot at Bangladesh Nationals 2027.",
  },
];
