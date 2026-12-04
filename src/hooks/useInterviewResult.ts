"use client";

import { useEffect, useState } from "react";
import { getAttemptResult, getInterviewResult } from "@/api";
import { getErrorMessage } from "@/utils/error";
import type { InterviewResult } from "@/types/interview";

/** The report of attemptNumber, or of the latest attempt when null. */
export function useInterviewResult(
  interviewId: string,
  attemptNumber: number | null = null
) {
  const [result, setResult] = useState<InterviewResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const request =
      attemptNumber === null
        ? getInterviewResult(interviewId)
        : getAttemptResult(interviewId, attemptNumber);

    request
      .then((data) => {
        if (!cancelled) setResult(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(getErrorMessage(err, "Unable to load interview results."));
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [interviewId, attemptNumber]);

  return { result, loading, error };
}
