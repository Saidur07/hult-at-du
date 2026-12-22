export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function getContrastTextColor(hex: string): "#0B0B24" | "#FFFFFF" {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  const luminance =
    0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);

  // Threshold for WCAG AA contrast against dark ink (#0B0B24) vs white (#FFFFFF)
  return luminance > 0.32 ? "#0B0B24" : "#FFFFFF";
}

export function computeDaysUntil(targetIso: string): number {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  if (Number.isNaN(target)) return 0;
  return Math.max(0, Math.ceil((target - now) / 86_400_000));
}
