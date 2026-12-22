export interface JourneyRound {
  id: number;
  code: string;
  name: string;
  date: string;
  target: string;
  img: string;
  desc: string;
  teamsDisplay: string;
  teamsNumeric: number | null;
}

export const ROUNDS_DATA: JourneyRound[] = [
  {
    id: 0,
    code: "01",
    name: "Registration",
    date: "Oct to Nov 2026",
    target: "2026-11-30",
    img: "/images/round_registration.jpg",
    desc: "Form a team of 2 to 4 DU students, choose your UN goal, and submit your first venture concept.",
    teamsDisplay: "[TEAMS]",
    teamsNumeric: null,
  },
  {
    id: 1,
    code: "02",
    name: "Campus Round",
    date: "Dec 2026",
    target: "2026-12-28",
    img: "/images/round_campus.jpg",
    desc: "Mentorship clinics followed by a live pitch at Nabab Nawab Ali Chowdhury Senate Bhaban.",
    teamsDisplay: "[TEAMS]",
    teamsNumeric: null,
  },
  {
    id: 2,
    code: "03",
    name: "Nationals",
    date: "Feb 2027, Dhaka",
    target: "2027-02-15",
    img: "/images/curzon_nationals.jpg",
    desc: "Compete against top university champions from across Bangladesh.",
    teamsDisplay: "[TEAMS]",
    teamsNumeric: null,
  },
  {
    id: 3,
    code: "04",
    name: "Global Accelerator",
    date: "Jun to Aug 2027, London",
    target: "2027-06-10",
    img: "/images/round_london.jpg",
    desc: "Coaching, investor office hours, and traction sprints.",
    teamsDisplay: "[TEAMS]",
    teamsNumeric: null,
  },
  {
    id: 4,
    code: "05",
    name: "Global Finals",
    date: "Sep 2027",
    target: "2027-09-15",
    img: "/images/round_finals.jpg",
    desc: "Pitch on the global stage for $1,000,000 in seed funding.",
    teamsDisplay: "[TEAMS]",
    teamsNumeric: null,
  },
];
