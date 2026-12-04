"use client";

import { useEffect, useState } from "react";
import { getInterviewResult } from "@/api";
import { getErrorMessage } from "@/utils/error";
import type { InterviewResult } from "@/types/interview";

export function useInterviewResult(interviewId: string) {
  const [result, setResult] = useState<InterviewResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    getInterviewResult(interviewId)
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
  }, [interviewId]);

  return { result, loading, error };
}
