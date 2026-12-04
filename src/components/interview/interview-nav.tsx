import Button from "@/components/ui/button";

type InterviewNavProps = {
  isFirst: boolean;
  isLast: boolean;
  loading: boolean;
  onPrevious: () => void;
  onNext: () => void;
};

/** Previous / Next buttons, with Submit on the last question. */
export default function InterviewNav({
  isFirst,
  isLast,
  loading,
  onPrevious,
  onNext,
}: InterviewNavProps) {
  return (
    <div className="mt-8 flex flex-wrap justify-between gap-3">
      <Button
        variant="outline"
        size="md"
        disabled={isFirst || loading}
        onClick={onPrevious}
      >
        Previous
      </Button>

      {isLast ? (
        <Button type="submit" size="md" disabled={loading}>
          {loading ? "Evaluating answers..." : "Submit interview"}
        </Button>
      ) : (
        <Button size="md" disabled={loading} onClick={onNext}>
          Next question
        </Button>
      )}
    </div>
  );
}
