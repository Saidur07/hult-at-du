"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { TEAM_COPY, WINGS_DATA, type Wing } from "@/data/wings";
import { MEMBERS_DATA, type TeamMember } from "@/data/members";
import { Glass } from "@/components/ui/Glass";
import { Counter } from "@/components/ui/Counter";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { PerfEdge } from "@/components/ui/PerfEdge";
import { useIsTouch } from "@/hooks/useIsTouch";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Draggable, ensureGsapRegistered, Flip, gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface WingMembers {
  executives: TeamMember[];
  coordinators: TeamMember[];
  associates: TeamMember[];
}

function MemberGrid({
  title,
  members,
  columns,
}: {
  title: string;
  members: TeamMember[];
  columns: string;
}) {
  return (
    <div className="space-y-4">
      <h4 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
        {title}
      </h4>
      <div className={cn("grid gap-3 sm:gap-4", columns)}>
        {members.map((member) => (
          <div key={member.id} data-wing-card className="min-w-0 space-y-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-ink/15 bg-lavender">
              <Image
                src={member.img}
                alt={member.name}
                fill
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
                className="object-cover object-top"
              />
            </div>
            <p className="font-display text-base font-bold text-ink">
              {member.name}
            </p>
            <p className="text-sm leading-snug text-ink/75 sm:text-base">
              {member.role}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function WingButton({
  wing,
  active,
  onClick,
}: {
  wing: Wing;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "relative flex min-h-14 w-full items-center justify-between overflow-hidden rounded-2xl px-5 py-4 text-left transition",
        active
          ? "text-white shadow-sm"
          : "bg-white/75 text-ink hover:bg-white"
      )}
    >
      {active ? (
        <span
          data-wing-indicator
          aria-hidden="true"
          className="absolute inset-0 rounded-2xl bg-ink"
        />
      ) : null}
      <span className="relative z-10 font-display text-lg font-extrabold">
        {wing.name}
      </span>
      <span className="relative z-10 text-base opacity-80">→</span>
    </button>
  );
}

function WingPanel({
  wing,
  members,
}: {
  wing: Wing;
  members: WingMembers;
}) {
  return (
    <div className="space-y-8 sm:space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-5">
        <div>
          <p className="text-base font-semibold text-indigo">Active Wing</p>
          <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
            {wing.name}
          </h3>
        </div>
        <span className="rounded-xl bg-lavender px-4 py-2 text-base font-semibold tabular-nums text-ink">
          {wing.count}
        </span>
      </div>

      <MemberGrid
        title="Executives"
        members={members.executives}
        columns="grid-cols-2 sm:grid-cols-3"
      />

      <div className="border-t border-ink/10 pt-8">
        <MemberGrid
          title="Coordinators"
          members={members.coordinators}
          columns="grid-cols-2 sm:grid-cols-4"
        />
      </div>

      <div className="border-t border-ink/10 pt-8">
        <MemberGrid
          title="Associates"
          members={members.associates}
          columns="grid-cols-2 sm:grid-cols-4"
        />
      </div>
    </div>
  );
}

export function Team() {
  const [mode, setMode] = useState<"wing" | "all">("wing");
  const [activeWingIdx, setActiveWingIdx] = useState(0);
  const [wallFilterWingId, setWallFilterWingId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [hoveredMember, setHoveredMember] = useState<{
    member: TeamMember;
    x: number;
    y: number;
  } | null>(null);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const wingListRef = useRef<HTMLDivElement>(null);
  const wallViewportRef = useRef<HTMLDivElement>(null);
  const wallGridRef = useRef<HTMLDivElement>(null);
  const isInteractingRef = useRef(false);
  const idleResumeTimerRef = useRef<number>(0);
  const isTouch = useIsTouch();
  const reducedMotion = useReducedMotion();

  const activeWing = WINGS_DATA[activeWingIdx] ?? WINGS_DATA[0];

  const wingMembers = useMemo(() => {
    const list = MEMBERS_DATA.filter((m) => m.wingId === activeWing.id);
    return {
      executives: list.filter((m) => m.tier === "Executive"),
      coordinators: list.filter((m) => m.tier === "Coordinator"),
      associates: list.filter((m) => m.tier === "Associate"),
    };
  }, [activeWing.id]);

  // Wing switch animation (GSAP Flip indicator + 50ms portrait stagger)
  const handleSelectWing = (idx: number) => {
    if (idx === activeWingIdx) return;
    if (reducedMotion || !wingListRef.current) {
      setActiveWingIdx(idx);
      return;
    }

    ensureGsapRegistered();
    const indicators =
      wingListRef.current.querySelectorAll<HTMLElement>("[data-wing-indicator]");
    const state = indicators.length ? Flip.getState(indicators) : null;

    setActiveWingIdx(idx);

    window.requestAnimationFrame(() => {
      if (state) {
        Flip.from(state, {
          duration: 0.45,
          ease: "power3.out",
        });
      }
      const cards = wingListRef.current?.querySelectorAll<HTMLElement>(
        "[data-wing-card]"
      );
      if (cards?.length) {
        gsap.fromTo(
          cards,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.05,
            ease: "power3.out",
          }
        );
      }
    });
  };

  // Draggable Everyone Wall
  useEffect(() => {
    if (mode !== "all" || !wallViewportRef.current || !wallGridRef.current) return;
    ensureGsapRegistered();

    const viewport = wallViewportRef.current;
    const grid = wallGridRef.current;

    const updateEdgeScale = () => {
      const vpRect = viewport.getBoundingClientRect();
      const cx = vpRect.left + vpRect.width / 2;
      const cy = vpRect.top + vpRect.height / 2;
      const maxDist = Math.hypot(vpRect.width / 2, vpRect.height / 2) || 1;
      const tiles = grid.querySelectorAll<HTMLElement>("[data-wall-tile]");
      tiles.forEach((tile) => {
        const r = tile.getBoundingClientRect();
        const dist = Math.hypot(
          r.left + r.width / 2 - cx,
          r.top + r.height / 2 - cy
        );
        const scale = Math.max(0.84, 1.02 - (dist / maxDist) * 0.22);
        tile.style.transform = `scale(${scale.toFixed(3)})`;
      });
    };

    if (!reducedMotion) {
      const tiles = grid.querySelectorAll<HTMLElement>("[data-wall-tile]");
      gsap.fromTo(
        tiles,
        { opacity: 0, scale: 0.85 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.45,
          stagger: { amount: 0.5, from: "center" },
          ease: "power3.out",
          onComplete: updateEdgeScale,
        }
      );
    }

    const instances = Draggable.create(grid, {
      type: "x,y",
      bounds: viewport,
      edgeResistance: 0.75,
      onPress: () => {
        isInteractingRef.current = true;
        window.clearTimeout(idleResumeTimerRef.current);
      },
      onRelease: () => {
        window.clearTimeout(idleResumeTimerRef.current);
        idleResumeTimerRef.current = window.setTimeout(() => {
          isInteractingRef.current = false;
        }, 2000);
      },
      onDrag: updateEdgeScale,
      onThrowUpdate: updateEdgeScale,
    });

    // Gentle idle auto-drift diagonal path (disabled for reduced motion)
    let rafId = 0;
    const driftStart = performance.now();
    const driftTick = (now: number) => {
      if (!reducedMotion && !isInteractingRef.current && grid) {
        const t = (now - driftStart) / 1000;
        const dx = Math.sin(t * 0.18) * 32;
        const dy = Math.cos(t * 0.14) * 20;
        gsap.set(grid, { x: dx, y: dy });
      }
      rafId = window.requestAnimationFrame(driftTick);
    };
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(driftTick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(idleResumeTimerRef.current);
      instances.forEach((i) => i.kill());
    };
  }, [mode, reducedMotion]);

  // Wing filter chips re-sort wall with Flip
  const handleWallFilter = (wingId: string) => {
    if (!wallGridRef.current || reducedMotion) {
      setWallFilterWingId(wingId);
      return;
    }
    ensureGsapRegistered();
    const tiles = wallGridRef.current.querySelectorAll("[data-wall-tile]");
    const state = Flip.getState(tiles);
    setWallFilterWingId(wingId);
    window.requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.5,
        stagger: 0.01,
        ease: "power3.out",
      });
    });
  };

  // Escape closes expanded profile card
  useEffect(() => {
    if (!selectedMember) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedMember(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedMember]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const sortedWallMembers = useMemo(() => {
    const matches = (m: TeamMember) => {
      const wingMatch =
        wallFilterWingId === "all" || m.wingId === wallFilterWingId;
      const textMatch =
        !normalizedQuery ||
        m.name.toLowerCase().includes(normalizedQuery) ||
        m.role.toLowerCase().includes(normalizedQuery) ||
        m.wingName.toLowerCase().includes(normalizedQuery);
      return wingMatch && textMatch;
    };
    const matching = MEMBERS_DATA.filter(matches);
    const rest = MEMBERS_DATA.filter((m) => !matches(m));
    return [...matching, ...rest];
  }, [wallFilterWingId, normalizedQuery]);

  return (
    <section
      id="team"
      data-section="team"
      className="relative bg-lavender py-28 text-ink lg:py-36"
    >
      <PerfEdge colorClass="text-lavender" />

      <div className="mx-auto max-w-[1440px] space-y-12 px-6 sm:px-10 lg:space-y-14 lg:px-14">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <SplitHeading
              as="h2"
              className="font-display text-[clamp(2.25rem,5.8vw,5rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-ink"
            >
              {TEAM_COPY.headlinePrefix}{" "}
              <span className="outline-word">{TEAM_COPY.headlineOutline}</span>{" "}
              {TEAM_COPY.headlineSuffix}
            </SplitHeading>
            <p className="max-w-2xl text-lg text-ink/90">{TEAM_COPY.subtitle}</p>
          </div>

          <div className="flex lg:col-span-4 lg:justify-end">
            <div
              role="tablist"
              aria-label="Team view mode"
              className="inline-flex rounded-2xl border border-ink/20 bg-white p-1.5 shadow-sm"
            >
              <button
                id="team-mode-wing"
                type="button"
                role="tab"
                aria-selected={mode === "wing"}
                onClick={() => setMode("wing")}
                className={cn(
                  "min-h-12 rounded-xl px-5 py-2.5 text-base font-semibold transition",
                  mode === "wing"
                    ? "bg-ink text-white"
                    : "text-ink hover:bg-ink/5"
                )}
              >
                By wing
              </button>
              <button
                id="team-mode-all"
                type="button"
                role="tab"
                aria-selected={mode === "all"}
                onClick={() => setMode("all")}
                className={cn(
                  "min-h-12 rounded-xl px-5 py-2.5 text-base font-semibold transition",
                  mode === "all"
                    ? "bg-ink text-white"
                    : "text-ink hover:bg-ink/5"
                )}
              >
                Everyone
              </button>
            </div>
          </div>
        </div>

        {mode === "wing" ? (
          <div
            ref={wingListRef}
            id="team-wing-view"
            className="space-y-8 lg:grid lg:grid-cols-12 lg:gap-10 lg:space-y-0"
          >
            <div className="space-y-3 lg:hidden">
              {WINGS_DATA.map((wing, idx) => {
                const active = idx === activeWingIdx;
                return (
                  <div key={wing.id}>
                    <WingButton
                      wing={wing}
                      active={active}
                      onClick={() => handleSelectWing(idx)}
                    />
                    {active ? (
                      <div className="mt-3 rounded-2xl border border-ink/15 bg-white p-4 shadow-sm">
                        <WingPanel wing={activeWing} members={wingMembers} />
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div
              className="hidden space-y-2 lg:col-span-4 lg:block"
              id="wing-selector-list"
            >
              {WINGS_DATA.map((wing, idx) => (
                <WingButton
                  key={wing.id}
                  wing={wing}
                  active={idx === activeWingIdx}
                  onClick={() => handleSelectWing(idx)}
                />
              ))}
            </div>

            <div className="hidden rounded-3xl border border-ink/15 bg-white p-6 shadow-sm sm:p-8 lg:col-span-8 lg:block">
              <WingPanel wing={activeWing} members={wingMembers} />
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Count-up summary + Search + Wing Filter Chips */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-display text-xl font-extrabold text-ink sm:text-2xl">
                <Counter target={MEMBERS_DATA.length} /> people,{" "}
                {WINGS_DATA.length} wings
              </p>

              <input
                type="search"
                aria-label="Search team members by name"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name or wing…"
                className="min-h-12 w-full rounded-xl border border-ink/20 bg-white px-4 py-2 text-base font-medium text-ink placeholder:text-ink/50 focus:border-indigo focus:outline-none sm:max-w-xs"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
              <button
                type="button"
                onClick={() => handleWallFilter("all")}
                className={cn(
                  "min-h-12 shrink-0 rounded-xl px-4 py-2 text-base font-semibold transition",
                  wallFilterWingId === "all"
                    ? "bg-ink text-white"
                    : "bg-white text-ink hover:bg-white/80"
                )}
              >
                All wings
              </button>
              {WINGS_DATA.map((wing) => (
                <button
                  key={wing.id}
                  type="button"
                  onClick={() => handleWallFilter(wing.id)}
                  className={cn(
                    "min-h-12 shrink-0 rounded-xl px-4 py-2 text-base font-semibold transition",
                    wallFilterWingId === wing.id
                      ? "bg-ink text-white"
                      : "bg-white text-ink hover:bg-white/80"
                  )}
                >
                  {wing.name}
                </button>
              ))}
            </div>

            {/* Pannable Draggable Wall */}
            <div
              ref={wallViewportRef}
              data-cursor="Drag"
              onPointerEnter={() => {
                isInteractingRef.current = true;
                window.clearTimeout(idleResumeTimerRef.current);
              }}
              onPointerLeave={() => {
                idleResumeTimerRef.current = window.setTimeout(() => {
                  isInteractingRef.current = false;
                }, 2000);
              }}
              className="relative h-[560px] w-full cursor-grab overflow-hidden rounded-3xl border border-ink/15 bg-ink/5 active:cursor-grabbing sm:h-[640px]"
            >
              <div
                id="team-all-view"
                ref={wallGridRef}
                className="grid w-[1240px] grid-cols-7 gap-3 p-6 sm:w-[1680px] sm:grid-cols-11 sm:gap-4"
              >
                {sortedWallMembers.map((member) => {
                  const wingMatch =
                    wallFilterWingId === "all" ||
                    member.wingId === wallFilterWingId;
                  const textMatch =
                    !normalizedQuery ||
                    member.name.toLowerCase().includes(normalizedQuery) ||
                    member.role.toLowerCase().includes(normalizedQuery) ||
                    member.wingName.toLowerCase().includes(normalizedQuery);
                  const dimmed = !wingMatch || !textMatch;

                  return (
                    <button
                      key={member.id}
                      type="button"
                      data-wall-tile
                      data-flip-id={member.id}
                      onClick={() => setSelectedMember(member)}
                      onMouseEnter={(e) => {
                        if (isTouch) return;
                        const rect = e.currentTarget.getBoundingClientRect();
                        setHoveredMember({
                          member,
                          x: rect.left + rect.width / 2,
                          y: rect.top,
                        });
                      }}
                      onMouseLeave={() => setHoveredMember(null)}
                      onFocus={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        setHoveredMember({
                          member,
                          x: rect.left + rect.width / 2,
                          y: rect.top,
                        });
                      }}
                      onBlur={() => setHoveredMember(null)}
                      className={cn(
                        "member-mosaic-item relative aspect-[4/5] overflow-hidden rounded-2xl border border-ink/15 bg-white p-1 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-20 hover:scale-125",
                        dimmed ? "opacity-25" : "opacity-100"
                      )}
                    >
                      <Image
                        src={member.img}
                        alt={`${member.name} — ${member.role}`}
                        width={160}
                        height={200}
                        loading="lazy"
                        className="h-full w-full rounded-xl object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {hoveredMember && !selectedMember ? (
              <div
                className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full pb-3"
                style={{
                  left: hoveredMember.x,
                  top: hoveredMember.y,
                }}
              >
                <Glass className="rounded-2xl px-4 py-3 text-white shadow-xl">
                  <p className="font-display text-base font-extrabold whitespace-nowrap">
                    {hoveredMember.member.name}
                  </p>
                  <p className="text-base text-cyan whitespace-nowrap">
                    {hoveredMember.member.role}
                  </p>
                </Glass>
              </div>
            ) : null}

            {/* Expanded Glass Profile Modal */}
            {selectedMember ? (
              <div
                role="dialog"
                aria-modal="true"
                aria-label={`${selectedMember.name} profile`}
                onClick={() => setSelectedMember(null)}
                className="fixed inset-0 z-[75] flex items-center justify-center bg-ink/70 p-6 backdrop-blur-sm"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-md"
                >
                  <Glass className="space-y-5 rounded-3xl p-6 text-white shadow-2xl">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
                      <Image
                        src={selectedMember.img}
                        alt={selectedMember.name}
                        fill
                        sizes="400px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="space-y-1">
                      <p className="font-display text-2xl font-extrabold">
                        {selectedMember.name}
                      </p>
                      <p className="text-base text-cyan">{selectedMember.role}</p>
                      <p className="text-base text-white/80">
                        {selectedMember.wingName}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedMember(null)}
                      className="min-h-12 w-full rounded-xl bg-white/15 px-4 py-2 text-base font-semibold text-white hover:bg-white/25"
                    >
                      Close
                    </button>
                  </Glass>
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
