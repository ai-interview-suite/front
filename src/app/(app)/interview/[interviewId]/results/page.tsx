"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import QuestionResultCard from "@/components/results/question-result-card";
import StatCard from "@/components/results/stat-card";
import RetakeActions from "@/components/interview/retake-actions";
import { getButtonClassName } from "@/components/ui/button";
import Card from "@/components/ui/card";
import ErrorState from "@/components/ui/error-state";
import LoadingState from "@/components/ui/loading-state";
import PageContainer from "@/components/ui/page-container";
import PageHeader from "@/components/ui/page-header";
import { recommendationLabels } from "@/constants/interview";
import { ROUTES } from "@/constants/routes";
import { useInterviewResult } from "@/hooks/useInterviewResult";

export default function ResultsPage() {
  return (
    <Suspense fallback={<LoadingState message="Loading results..." />}>
      <ResultsContent />
    </Suspense>
  );
}

function ResultsContent() {
  const { interviewId } = useParams<{ interviewId: string }>();
  // ?attempt=n shows an earlier attempt; without it, the latest.
  const attemptParam = Number(useSearchParams().get("attempt"));
  const attemptNumber =
    Number.isInteger(attemptParam) && attemptParam > 0 ? attemptParam : null;
  const { result, loading, error } = useInterviewResult(
    interviewId,
    attemptNumber
  );

  if (loading) {
    return <LoadingState message="Loading your results..." />;
  }

  if (error || !result) {
    return (
      <ErrorState
        title="Unable to load results"
        message={error || "The interview report is unavailable."}
      />
    );
  }

  return (
    <PageContainer size="4xl">
      <PageHeader
        eyebrow={`Interview report · Attempt ${result.attempt_number}`}
        title="Your interview results"
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <StatCard label="Overall score">
          <p className="text-5xl font-bold">
            {result.overall_score}
            <span className="text-xl font-medium text-slate-400">/100</span>
          </p>
        </StatCard>

        <StatCard
          label="Recommendation"
          hint="Based on your interview evaluation"
        >
          <p className="text-2xl font-bold">
            {recommendationLabels[result.recommendation] ??
              result.recommendation}
          </p>
        </StatCard>
      </div>

      <Card className="mt-6 p-6">
        <h2 className="text-lg font-bold">Overall feedback</h2>
        <p className="mt-3 leading-7 text-slate-600">{result.conclusion}</p>
        <p className="mt-4 text-sm text-slate-500">
          Questions evaluated: {result.total_questions}
        </p>
      </Card>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Question-by-question review</h2>

        <div className="mt-5 space-y-6">
          {result.question_results.map((item) => (
            <QuestionResultCard key={item.question_id} result={item} />
          ))}
        </div>
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <RetakeActions interviewId={interviewId} />

        <Link
          href={ROUTES.attempts(interviewId)}
          className={getButtonClassName({ variant: "outline" })}
        >
          All attempts
        </Link>

        <Link
          href={ROUTES.dashboard}
          className={getButtonClassName({ variant: "outline" })}
        >
          Start another interview
        </Link>
      </div>
    </PageContainer>
  );
}
