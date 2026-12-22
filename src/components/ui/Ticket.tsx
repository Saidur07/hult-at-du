"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { useTilt } from "@/hooks/useTilt";
import { cn } from "@/lib/utils";

interface TicketProps {
  children: ReactNode;
  gradient?: boolean;
  tilt?: boolean;
  maxTiltDeg?: number;
  shiftGrain?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function Ticket({
  children,
  gradient = false,
  tilt = false,
  maxTiltDeg = 8,
  shiftGrain = false,
  className,
  style,
}: TicketProps) {
  const ref = useRef<HTMLDivElement>(null);
  useTilt(ref, { maxDeg: tilt ? maxTiltDeg : 0, shiftGrain });

  return (
    <div
      ref={tilt ? ref : undefined}
      style={style}
      className={cn(
        "ticket-shape",
        gradient && "poster-gradient",
        tilt && "will-change-transform",
        className
      )}
    >
      {children}
    </div>
  );
}
