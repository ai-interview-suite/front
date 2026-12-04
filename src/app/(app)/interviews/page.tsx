"use client";

import EmptyInterviews from "@/components/interview/empty-interviews";
import InterviewListItem from "@/components/interview/interview-list-item";
import ErrorMessage from "@/components/ui/error-message";
import PageContainer from "@/components/ui/page-container";
import PageHeader from "@/components/ui/page-header";
import { useInterviewList } from "@/hooks/useInterviewList";

export default function InterviewsPage() {
  const { interviews, loading, error } = useInterviewList();

  function renderContent() {
    if (loading) {
      return <p className="mt-8 text-slate-600">Loading your interviews...</p>;
    }

    if (error) {
      return <ErrorMessage message={error} className="mt-8" />;
    }

    if (interviews.length === 0) {
      return <EmptyInterviews />;
    }

    return (
      <ul className="mt-8 space-y-4">
        {interviews.map((interview) => (
          <InterviewListItem
            key={interview.interview_id}
            interview={interview}
          />
        ))}
      </ul>
    );
  }

  return (
    <PageContainer size="4xl">
      <PageHeader
        title="My interviews"
        description="Review your past interviews and pick up where you left off."
      />

      {renderContent()}
    </PageContainer>
  );
}
