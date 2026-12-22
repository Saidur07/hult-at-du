export interface Wing {
  id: string;
  name: string;
  count: string;
  img: string;
  exec: string;
}

export const WINGS_DATA: Wing[] = [
  {
    id: "finance",
    name: "Finance and Partnerships",
    count: "[MEMBER COUNT]",
    img: "/images/coord_finance.jpg",
    exec: "Sajidur Rahman Soyab",
  },
  {
    id: "publications",
    name: "Publications",
    count: "[MEMBER COUNT]",
    img: "/images/coord_publications.jpg",
    exec: "[NAME]",
  },
  {
    id: "comms",
    name: "Communication and Outreach",
    count: "[MEMBER COUNT]",
    img: "/images/coord_comms.jpg",
    exec: "[NAME]",
  },
  {
    id: "strategy",
    name: "Strategy",
    count: "[MEMBER COUNT]",
    img: "/images/coord_strategy.jpg",
    exec: "[NAME]",
  },
  {
    id: "creative",
    name: "Creative and IT",
    count: "[MEMBER COUNT]",
    img: "/images/coord_creative.jpg",
    exec: "[NAME]",
  },
  {
    id: "docs",
    name: "Documentation",
    count: "[MEMBER COUNT]",
    img: "/images/coord_docs.jpg",
    exec: "[NAME]",
  },
  {
    id: "events",
    name: "Event Management and Logistics",
    count: "[MEMBER COUNT]",
    img: "/images/coord_events.jpg",
    exec: "[NAME]",
  },
];

export const TEAM_COPY = {
  headlinePrefix: "Meet the",
  headlineOutline: "people",
  headlineSuffix: "behind the impact.",
  subtitle:
    "Rizone Faiyaz Renu, Campus Director 2026–27, leads the organizing committee across seven wings with nearly 100 student organizers.",
} as const;
