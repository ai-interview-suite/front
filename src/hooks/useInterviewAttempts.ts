"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { deleteAttempt, getInterviewAttempts } from "@/api";
import { getErrorMessage } from "@/utils/error";
import type { InterviewAttemptSummary } from "@/types/interview";

export function useInterviewAttempts(interviewId: string) {
  const [attempts, setAttempts] = useState<InterviewAttemptSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // The attempt waiting for the user to confirm its deletion.
  const [pendingDelete, setPendingDelete] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    getInterviewAttempts(interviewId)
      .then((data) => {
        if (!cancelled) setAttempts(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(getErrorMessage(err, "Unable to load the attempts."));
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [interviewId]);

  function requestDelete(attemptNumber: number) {
    setPendingDelete(attemptNumber);
  }

  function cancelDelete() {
    setPendingDelete(null);
  }

  async function confirmDelete() {
    if (pendingDelete === null) {
      return;
    }

    setDeleting(true);

    try {
      await deleteAttempt(interviewId, pendingDelete);
      setAttempts((previous) =>
        previous.filter((item) => item.attempt_number !== pendingDelete)
      );
      toast.success("Attempt deleted.");
    } catch (err) {
      toast.error(
        getErrorMessage(err, "Unable to delete the attempt. Please try again.")
      );
    } finally {
      setDeleting(false);
      setPendingDelete(null);
    }
  }

  return {
    attempts,
    loading,
    error,
    pendingDelete,
    deleting,
    requestDelete,
    cancelDelete,
    confirmDelete,
  };
}
