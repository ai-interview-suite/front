import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn("rounded-2xl border border-slate-200 bg-white", className)}
    >
      {children}
    </div>
  );
}
