import { cn } from "@/utils/cn";

type ProgressBarProps = {
  /** 0 to 100 */
  percent: number;
  trackClassName?: string;
};

export default function ProgressBar({
  percent,
  trackClassName = "bg-slate-200",
}: ProgressBarProps) {
  return (
    <div className={cn("h-2 overflow-hidden rounded-full", trackClassName)}>
      <div
        className="h-full rounded-full bg-blue-600 transition-all"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
