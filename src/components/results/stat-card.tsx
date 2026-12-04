import type { ReactNode } from "react";
import Card from "@/components/ui/card";

type StatCardProps = {
  label: string;
  children: ReactNode;
  hint?: string;
};

export default function StatCard({ label, children, hint }: StatCardProps) {
  return (
    <Card className="p-6">
      <p className="text-sm text-slate-500">{label}</p>
      <div className="mt-2">{children}</div>
      {hint && <p className="mt-2 text-sm text-slate-500">{hint}</p>}
    </Card>
  );
}
