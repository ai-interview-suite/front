"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { deleteInterview, getInterviews } from "@/api";
import { getErrorMessage } from "@/utils/error";
import type { InterviewSummary } from "@/types/interview";

export function useInterviewList() {
  const [interviews, setInterviews] = useState<InterviewSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // The interview waiting for the user to confirm its deletion.
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    getInterviews()
      .then((data) => {
        if (!cancelled) setInterviews(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(getErrorMessage(err, "Unable to load your interviews."));
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  function requestDelete(interviewId: string) {
    setPendingDeleteId(interviewId);
  }

  function cancelDelete() {
    setPendingDeleteId(null);
  }

  async function confirmDelete() {
    if (!pendingDeleteId) {
      return;
    }

    setDeleting(true);

    try {
      await deleteInterview(pendingDeleteId);
      setInterviews((previous) =>
        previous.filter((item) => item.interview_id !== pendingDeleteId)
      );
      toast.success("Interview deleted.");
    } catch (err) {
      toast.error(
        getErrorMessage(err, "Unable to delete the interview. Please try again.")
      );
    } finally {
      setDeleting(false);
      setPendingDeleteId(null);
    }
  }

  return {
    interviews,
    loading,
    error,
    pendingDeleteId,
    deleting,
    requestDelete,
    cancelDelete,
    confirmDelete,
  };
}
