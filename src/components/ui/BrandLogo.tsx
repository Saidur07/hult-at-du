import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  priority?: boolean;
}

export function BrandLogo({
  className,
  size = "md",
  priority = false,
}: BrandLogoProps) {
  const dimensions =
    size === "sm"
      ? "h-8 w-12"
      : size === "lg"
        ? "h-12 w-18"
        : "h-10 w-15";

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white/95 p-1",
        dimensions,
        className
      )}
    >
      <Image
        src="/logos/ef-hult-prize.png"
        alt="EF Hult Prize at University of Dhaka"
        fill
        priority={priority}
        sizes="72px"
        className="object-contain p-0.5"
      />
    </span>
  );
}
