import { WINGS_DATA } from "./wings";

export type MemberRoleTier = "Executive" | "Coordinator" | "Associate";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  tier: MemberRoleTier;
  wingId: string;
  wingName: string;
  img: string;
}

// Generates 105 typed member entries (15 per wing across 7 wings: 3 Executives, 4 Coordinators, 8 Associates)
// Replace [NAME] entries and coord_*.jpg portraits with verified committee roster data.
export const MEMBERS_DATA: TeamMember[] = WINGS_DATA.flatMap((wing, wingIdx) => {
  const executives: TeamMember[] = Array.from({ length: 3 }, (_, k) => ({
    id: `${wing.id}-exec-${k + 1}`,
    name: k === 0 ? wing.exec : "[NAME]",
    role: `Executive · ${wing.name}`,
    tier: "Executive",
    wingId: wing.id,
    wingName: wing.name,
    img:
      k === 0
        ? wing.img
        : WINGS_DATA[(wingIdx + k) % WINGS_DATA.length].img,
  }));

  const coordinators: TeamMember[] = Array.from({ length: 4 }, (_, k) => ({
    id: `${wing.id}-coord-${k + 1}`,
    name: "[NAME]",
    role: "Coordinator",
    tier: "Coordinator",
    wingId: wing.id,
    wingName: wing.name,
    img: WINGS_DATA[(wingIdx + k + 1) % WINGS_DATA.length].img,
  }));

  const associates: TeamMember[] = Array.from({ length: 8 }, (_, k) => ({
    id: `${wing.id}-assoc-${k + 1}`,
    name: "[NAME]",
    role: "Associate",
    tier: "Associate",
    wingId: wing.id,
    wingName: wing.name,
    img: WINGS_DATA[(wingIdx + k + 3) % WINGS_DATA.length].img,
  }));

  return [...executives, ...coordinators, ...associates];
});
