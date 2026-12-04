"use client";

import { useEffect, useState } from "react";
import { getInterviews } from "@/api";
import { getErrorMessage } from "@/utils/error";
import type { InterviewSummary } from "@/types/interview";

export function useInterviewList() {
  const [interviews, setInterviews] = useState<InterviewSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  return { interviews, loading, error };
}
