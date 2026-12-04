import Link from "next/link";
import Badge from "@/components/ui/badge";
import { recommendationLabels, statusLabels } from "@/constants/interview";
import { ROUTES } from "@/constants/routes";
import { formatDateTime } from "@/utils/format";
import type { InterviewAttemptSummary } from "@/types/interview";

type AttemptListItemProps = {
  interviewId: string;
  attempt: InterviewAttemptSummary;
  /** Only the latest attempt can still be continued. */
  latest: boolean;
};

export default function AttemptListItem({
  interviewId,
  attempt,
  latest,
}: AttemptListItemProps) {
  const completed = attempt.status === "completed";

  return (
    <li className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-semibold">Attempt {attempt.attempt_number}</p>
          <p className="mt-1 text-sm text-slate-500">
            Started {formatDateTime(attempt.created_at)}
            {attempt.completed_at &&
              ` · Completed ${formatDateTime(attempt.completed_at)}`}
          </p>
        </div>

        <Badge
          tone={completed ? "green" : "amber"}
          shape="tag"
          className="shrink-0"
        >
          {statusLabels[attempt.status] ?? attempt.status}
        </Badge>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
        <span>
          Answered {attempt.answered_questions}/{attempt.total_questions}
        </span>

        {attempt.overall_score !== null && (
          <span>
            Score{" "}
            <span className="font-semibold text-slate-900">
              {attempt.overall_score}/100
            </span>
          </span>
        )}

        {attempt.recommendation && (
          <span>
            {recommendationLabels[attempt.recommendation] ??
              attempt.recommendation}
          </span>
        )}

        {completed ? (
          <Link
            href={ROUTES.results(interviewId, attempt.attempt_number)}
            className="ml-auto font-medium text-blue-600"
          >
            View results
          </Link>
        ) : latest ? (
          <Link
            href={ROUTES.interview(interviewId)}
            className="ml-auto font-medium text-blue-600"
          >
            Continue
          </Link>
        ) : (
          // A newer attempt was started before this one was finished.
          <span className="ml-auto text-slate-400">Not finished</span>
        )}
      </div>
    </li>
  );
}
