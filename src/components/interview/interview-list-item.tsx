import Link from "next/link";
import Badge from "@/components/ui/badge";
import { recommendationLabels, statusLabels } from "@/constants/interview";
import { ROUTES } from "@/constants/routes";
import { formatDateTime } from "@/utils/format";
import type { InterviewSummary } from "@/types/interview";

type InterviewListItemProps = {
  interview: InterviewSummary;
  deleting: boolean;
  onDelete: () => void;
};

export default function InterviewListItem({
  interview,
  deleting,
  onDelete,
}: InterviewListItemProps) {
  const completed = interview.status === "completed";
  const retaken = interview.attempt_number > 1;
  const href = completed
    ? ROUTES.results(interview.interview_id)
    : ROUTES.interview(interview.interview_id);

  return (
    // A button can't sit inside a link, so the card holds two links and
    // the Delete button side by side.
    <li className="rounded-2xl border border-slate-200 bg-white p-6 hover:border-blue-300">
      <Link href={href} className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm text-slate-500">
            {formatDateTime(interview.created_at)}
            {retaken && ` · Attempt ${interview.attempt_number}`}
          </p>
          <p className="mt-2 line-clamp-2 leading-6 text-slate-700">
            {interview.job_description}
          </p>
        </div>

        <Badge
          tone={completed ? "green" : "amber"}
          shape="tag"
          className="shrink-0"
        >
          {statusLabels[interview.status] ?? interview.status}
        </Badge>
      </Link>

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
        <span>
          Answered {interview.answered_questions}/{interview.total_questions}
        </span>

        {interview.overall_score !== null && (
          <span>
            Score{" "}
            <span className="font-semibold text-slate-900">
              {interview.overall_score}/100
            </span>
          </span>
        )}

        {interview.recommendation && (
          <span>
            {recommendationLabels[interview.recommendation] ??
              interview.recommendation}
          </span>
        )}

        {retaken && interview.best_score !== null && (
          <span>
            Best{" "}
            <span className="font-semibold text-slate-900">
              {interview.best_score}/100
            </span>
          </span>
        )}

        <button
          type="button"
          onClick={onDelete}
          disabled={deleting}
          className="ml-auto font-medium text-red-600 hover:text-red-700 disabled:opacity-50"
        >
          {deleting ? "Deleting..." : "Delete"}
        </button>

        <Link
          href={ROUTES.attempts(interview.interview_id)}
          className="font-medium text-blue-600"
        >
          Attempts
        </Link>

        <Link href={href} className="font-medium text-blue-600">
          {completed ? "View results" : "Continue"}
        </Link>
      </div>
    </li>
  );
}
