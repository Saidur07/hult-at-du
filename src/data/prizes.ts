export interface PrizeTier {
  id: string;
  tierLabel: string;
  title: string;
  amount: string;
  highlight: string;
  benefits: string;
  variant: "indigo" | "gradient" | "ink";
  orderDesktop: number;
}

export const PRIZES_COPY = {
  headlinePrefix: "What the",
  headlineOutline: "winners",
  headlineSuffix: "take home.",
  subtitle:
    "Cash awards, mentorship, and a direct fast-track to Bangladesh Nationals 2027.",
} as const;

export const PRIZES_DATA: PrizeTier[] = [
  {
    id: "first-runner-up",
    tierLabel: "02 · Silver Tier",
    title: "First runner-up",
    amount: "[PRIZE AMOUNT]",
    highlight: "National shortlist & mentorship",
    benefits: "[OTHER BENEFITS]",
    variant: "indigo",
    orderDesktop: 1,
  },
  {
    id: "champion",
    tierLabel: "01 · Grand Champion",
    title: "Champion",
    amount: "[PRIZE AMOUNT]",
    highlight: "Direct slot at Bangladesh Nationals 2027",
    benefits: "[OTHER BENEFITS]",
    variant: "gradient",
    orderDesktop: 2,
  },
  {
    id: "second-runner-up",
    tierLabel: "03 · Bronze Tier",
    title: "Second runner-up",
    amount: "[PRIZE AMOUNT]",
    highlight: "Incubation & investor feedback",
    benefits: "[OTHER BENEFITS]",
    variant: "ink",
    orderDesktop: 3,
  },
];
