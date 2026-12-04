"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import AttemptListItem from "@/components/interview/attempt-list-item";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import ErrorMessage from "@/components/ui/error-message";
import LoadingState from "@/components/ui/loading-state";
import PageContainer from "@/components/ui/page-container";
import PageHeader from "@/components/ui/page-header";
import { ROUTES } from "@/constants/routes";
import { useInterviewAttempts } from "@/hooks/useInterviewAttempts";

export default function AttemptsPage() {
  return (
    <Suspense fallback={<LoadingState message="Loading attempts..." />}>
      <AttemptsContent />
    </Suspense>
  );
}

function AttemptsContent() {
  const { interviewId } = useParams<{ interviewId: string }>();
  const {
    attempts,
    loading,
    error,
    pendingDelete,
    deleting,
    requestDelete,
    cancelDelete,
    confirmDelete,
  } = useInterviewAttempts(interviewId);

  function renderContent() {
    if (loading) {
      return <p className="mt-8 text-slate-600">Loading attempts...</p>;
    }

    if (error) {
      return <ErrorMessage message={error} className="mt-8" />;
    }

    return (
      <ul className="mt-8 space-y-4">
        {attempts.map((attempt, index) => (
          <AttemptListItem
            key={attempt.attempt_number}
            interviewId={interviewId}
            attempt={attempt}
            latest={index === 0}
            canDelete={attempts.length > 1}
            deleting={deleting && pendingDelete === attempt.attempt_number}
            onDelete={() => requestDelete(attempt.attempt_number)}
          />
        ))}
      </ul>
    );
  }

  return (
    <PageContainer size="4xl">
      <PageHeader
        title="Attempts"
        description="Every attempt of this interview, newest first."
      />

      {renderContent()}

      <ConfirmDialog
        open={pendingDelete !== null}
        title={`Delete attempt ${pendingDelete ?? ""}?`}
        message="Its answers and results will be removed for good."
        confirmLabel="Delete"
        tone="danger"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />

      <Link
        href={ROUTES.interviews}
        className="mt-8 inline-block font-medium text-blue-600"
      >
        Back to my interviews
      </Link>
    </PageContainer>
  );
}
