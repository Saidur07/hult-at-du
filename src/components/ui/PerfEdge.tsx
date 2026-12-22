import { cn } from "@/lib/utils";

interface PerfEdgeProps {
  colorClass?: string;
  className?: string;
}

export function PerfEdge({
  colorClass = "text-white",
  className,
}: PerfEdgeProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("perf-edge-top pointer-events-none h-0 w-full", colorClass, className)}
    />
  );
}
