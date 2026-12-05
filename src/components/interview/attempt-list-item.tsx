import Link from "next/link";
import Badge from "@/components/ui/badge";
import { recommendationLabels, statusLabels } from "@/constants/interview";
import { ROUTES } from "@/constants/routes";
import { formatDateTime } from "@/utils/format";
import type { InterviewAttemptSummary } from "@/types/interview";

type AttemptListItemProps = {
  interviewId: string;
  attempt: InterviewAttemptSummary;
  /** The latest attempt continues at the plain interview URL. */
  latest: boolean;
  /** False for an interview's only attempt, which can't be deleted. */
  canDelete: boolean;
  deleting: boolean;
  onDelete: () => void;
};

export default function AttemptListItem({
  interviewId,
  attempt,
  latest,
  canDelete,
  deleting,
  onDelete,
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

        <span className="ml-auto flex gap-x-6">
          {canDelete && (
            <button
              type="button"
              onClick={onDelete}
              disabled={deleting}
              className="font-medium text-red-600 hover:text-red-700 disabled:opacity-50"
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>
          )}

          {completed ? (
            <Link
              href={ROUTES.results(interviewId, attempt.attempt_number)}
              className="font-medium text-blue-600"
            >
              View results
            </Link>
          ) : (
            // Any unfinished attempt can be continued, even after a
            // newer one was started.
            <Link
              href={
                latest
                  ? ROUTES.interview(interviewId)
                  : ROUTES.interview(interviewId, attempt.attempt_number)
              }
              className="font-medium text-blue-600"
            >
              Continue
            </Link>
          )}
        </span>
      </div>
    </li>
  );
}
