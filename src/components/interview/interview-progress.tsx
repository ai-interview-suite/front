import ProgressBar from "@/components/ui/progress-bar";

type InterviewProgressProps = {
  currentIndex: number;
  total: number;
  answeredCount: number;
};

export default function InterviewProgress({
  currentIndex,
  total,
  answeredCount,
}: InterviewProgressProps) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-sm">
        <span className="font-medium">
          Question {currentIndex + 1} of {total}
        </span>
        <span className="text-slate-500">
          {answeredCount} of {total} answered
        </span>
      </div>

      <ProgressBar percent={((currentIndex + 1) / total) * 100} />
    </div>
  );
}
