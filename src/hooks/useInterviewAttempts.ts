"use client";

import { useEffect, useState } from "react";
import { getInterviewAttempts } from "@/api";
import { getErrorMessage } from "@/utils/error";
import type { InterviewAttemptSummary } from "@/types/interview";

export function useInterviewAttempts(interviewId: string) {
  const [attempts, setAttempts] = useState<InterviewAttemptSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  return { attempts, loading, error };
}
