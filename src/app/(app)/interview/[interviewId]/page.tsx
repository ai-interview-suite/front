"use client";

import { Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Loader from "@/components/loader";
import InterviewNav from "@/components/interview/interview-nav";
import InterviewProgress from "@/components/interview/interview-progress";
import QuestionCard from "@/components/interview/question-card";
import Card from "@/components/ui/card";
import ErrorMessage from "@/components/ui/error-message";
import ErrorState from "@/components/ui/error-state";
import LoadingState from "@/components/ui/loading-state";
import PageContainer from "@/components/ui/page-container";
import { useInterviewSession } from "@/hooks/useInterviewSession";

export default function InterviewPage() {
  return (
    <Suspense fallback={<LoadingState message="Loading interview..." />}>
      <InterviewContent />
    </Suspense>
  );
}

function InterviewContent() {
  const { interviewId } = useParams<{ interviewId: string }>();
  // ?attempt=n continues an earlier unfinished attempt; without it, the latest.
  const attemptParam = Number(useSearchParams().get("attempt"));
  const attemptNumber =
    Number.isInteger(attemptParam) && attemptParam > 0 ? attemptParam : null;
  const session = useInterviewSession(interviewId, attemptNumber);

  if (!session.ready) {
    return <LoadingState message="Loading interview..." />;
  }

  if (!session.currentQuestion) {
    return (
      <ErrorState
        title="Interview unavailable"
        message={session.error || "This interview has no questions."}
      />
    );
  }

  return (
    <PageContainer>
      {session.loading && <Loader />}

      <InterviewProgress
        currentIndex={session.currentIndex}
        total={session.questions.length}
        answeredCount={session.answeredCount}
      />

      <Card className="mt-8 p-6 sm:p-8">
        <form onSubmit={session.handleSubmit}>
          <QuestionCard
            question={session.currentQuestion}
            answer={session.currentAnswer}
            disabled={session.loading}
            onAnswerChange={session.setCurrentAnswer}
          />

          <ErrorMessage message={session.error} className="mt-4" />

          <InterviewNav
            isFirst={session.isFirst}
            isLast={session.isLast}
            loading={session.loading}
            onPrevious={session.goToPrevious}
            onNext={session.goToNext}
          />
        </form>
      </Card>
    </PageContainer>
  );
}
