import Link from "next/link";
import Badge from "@/components/ui/badge";
import { recommendationLabels, statusLabels } from "@/constants/interview";
import { ROUTES } from "@/constants/routes";
import { formatDateTime } from "@/utils/format";
import type { InterviewSummary } from "@/types/interview";

type InterviewListItemProps = {
  interview: InterviewSummary;
};

export default function InterviewListItem({ interview }: InterviewListItemProps) {
  const completed = interview.status === "completed";
  const href = completed
    ? ROUTES.results(interview.interview_id)
    : ROUTES.interview(interview.interview_id);

  return (
    <li>
      <Link
        href={href}
        className="block rounded-2xl border border-slate-200 bg-white p-6 hover:border-blue-300"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm text-slate-500">
              {formatDateTime(interview.created_at)}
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
        </div>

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

          <span className="ml-auto font-medium text-blue-600">
            {completed ? "View results" : "Continue"}
          </span>
        </div>
      </Link>
    </li>
  );
}
