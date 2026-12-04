import ProgressBar from "@/components/ui/progress-bar";

type ScoreBarProps = {
  label: string;
  /** Score out of 10 */
  score: number;
};

export default function ScoreBar({ label, score }: ScoreBarProps) {
  return (
    <div>
      <div className="mb-1 flex justify-between gap-3 text-sm">
        <span className="text-slate-600">{label}</span>
        <span className="font-semibold">{score}/10</span>
      </div>

      <ProgressBar percent={score * 10} trackClassName="bg-slate-100" />
    </div>
  );
}
