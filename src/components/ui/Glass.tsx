import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassProps {
  children: ReactNode;
  className?: string;
}

export function Glass({ children, className }: GlassProps) {
  return <div className={cn("glass-surface", className)}>{children}</div>;
}
