"use client";

import EmptyInterviews from "@/components/interview/empty-interviews";
import InterviewListItem from "@/components/interview/interview-list-item";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import ErrorMessage from "@/components/ui/error-message";
import PageContainer from "@/components/ui/page-container";
import PageHeader from "@/components/ui/page-header";
import { useInterviewList } from "@/hooks/useInterviewList";

export default function InterviewsPage() {
  const {
    interviews,
    loading,
    error,
    pendingDeleteId,
    deleting,
    requestDelete,
    cancelDelete,
    confirmDelete,
  } = useInterviewList();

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
            deleting={deleting && pendingDeleteId === interview.interview_id}
            onDelete={() => requestDelete(interview.interview_id)}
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

      <ConfirmDialog
        open={pendingDeleteId !== null}
        title="Delete this interview?"
        message="Its answers and results will be removed for good."
        confirmLabel="Delete"
        tone="danger"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </PageContainer>
  );
}
