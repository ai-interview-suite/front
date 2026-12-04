import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type BadgeTone = "blue" | "slate" | "green" | "amber";
type BadgeShape = "pill" | "tag";

type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
  shape?: BadgeShape;
  className?: string;
};

const toneClasses: Record<BadgeTone, string> = {
  blue: "bg-blue-50 text-blue-700",
  slate: "bg-slate-100 text-slate-700",
  green: "bg-green-50 text-green-700",
  amber: "bg-amber-50 text-amber-700",
};

const shapeClasses: Record<BadgeShape, string> = {
  pill: "rounded-full px-3 py-1 text-xs font-medium",
  tag: "rounded-lg px-3 py-1 text-sm font-semibold",
};

/** Small colored label. */
export default function Badge({
  children,
  tone = "blue",
  shape = "pill",
  className,
}: BadgeProps) {
  return (
    <span className={cn(shapeClasses[shape], toneClasses[tone], className)}>
      {children}
    </span>
  );
}
