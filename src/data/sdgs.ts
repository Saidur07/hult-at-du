import { getContrastTextColor } from "@/lib/utils";

export interface SdgGoal {
  number: number;
  name: string;
  color: string;
  textColor: "#0B0B24" | "#FFFFFF";
  prob: string;
  idea: string;
}

const RAW_SDGS = [
  {
    name: "No Poverty",
    color: "#E5243B",
    prob: "Families need steady income.",
    idea: "Micro-credit and gig onboarding for informal workers in Dhaka.",
  },
  {
    name: "Zero Hunger",
    color: "#DDA63A",
    prob: "Food is wasted after harvest.",
    idea: "Cold-chain logistics linking Munshiganj farmers to Dhaka markets.",
  },
  {
    name: "Good Health and Well-Being",
    color: "#4C9F38",
    prob: "Care costs too much.",
    idea: "Tele-triage and low-cost diagnostic kits for rural clinics.",
  },
  {
    name: "Quality Education",
    color: "#C5192D",
    prob: "Bangla-first learning is hard to reach.",
    idea: "Peer-mentored adaptive learning for first-generation students.",
  },
  {
    name: "Gender Equality",
    color: "#FF3A21",
    prob: "Women founders lack safe paths to income.",
    idea: "Women-led artisan supply chains with digital export access.",
  },
  {
    name: "Clean Water and Sanitation",
    color: "#26BDE2",
    prob: "Contaminated groundwater.",
    idea: "Low-energy arsenic filtration for coastal Bangladesh.",
  },
  {
    name: "Affordable and Clean Energy",
    color: "#FCC30B",
    prob: "Off-grid areas lack power.",
    idea: "Pay-as-you-go solar cooling for farming cooperatives.",
  },
  {
    name: "Decent Work and Economic Growth",
    color: "#A21942",
    prob: "Youth jobs are informal.",
    idea: "Skills verification and fair-wage matching for graduates.",
  },
  {
    name: "Industry, Innovation and Infrastructure",
    color: "#FD6925",
    prob: "Manufacturing needs cleaner materials.",
    idea: "Bio-composite packaging for export factories.",
  },
  {
    name: "Reduced Inequalities",
    color: "#DD1367",
    prob: "Accessibility gaps hold communities back.",
    idea: "Sign-language learning and assistive tech connecting deaf youth to jobs.",
  },
  {
    name: "Sustainable Cities",
    color: "#FD9D24",
    prob: "Transit, air, and housing in megacities.",
    idea: "Flood-resilient modular housing and smart waste sorting in Dhaka.",
  },
  {
    name: "Responsible Consumption",
    color: "#BF8B2E",
    prob: "Textile and plastic waste pile up.",
    idea: "Turning garment-factory jhut into construction panels.",
  },
  {
    name: "Climate Action",
    color: "#3F7E44",
    prob: "Delta communities face floods and salinity.",
    idea: "Salt-tolerant crop advice and flood-risk analytics for coastal farmers.",
  },
  {
    name: "Life Below Water",
    color: "#0A97D9",
    prob: "River biodiversity is shrinking.",
    idea: "Traceable, antibiotic-free fish farming in the Padma-Meghna basin.",
  },
  {
    name: "Life on Land",
    color: "#56C02B",
    prob: "Mangroves and soil are disappearing.",
    idea: "Drone monitoring of Sundarbans mangroves with reforestation credits.",
  },
  {
    name: "Peace, Justice and Strong Institutions",
    color: "#00689D",
    prob: "Legal aid is hard to reach.",
    idea: "Legal-aid chatbots and verified tracking of civic complaints.",
  },
  {
    name: "Partnerships for the Goals",
    color: "#19486A",
    prob: "Institutions work apart.",
    idea: "Cross-university data exchanges linking research to industry.",
  },
] as const;

export const SDG_DATA: SdgGoal[] = RAW_SDGS.map((goal, idx) => ({
  number: idx + 1,
  ...goal,
  textColor: getContrastTextColor(goal.color),
}));
