"use client";

import { useEffect, useState } from "react";
import { getInterviews } from "@/api";
import { useAuth } from "@/hooks/useAuth";
import { getErrorMessage } from "@/utils/error";
import type { InterviewSummary } from "@/types/interview";

export function useInterviewList() {
  const { requireToken } = useAuth();

  const [interviews, setInterviews] = useState<InterviewSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = requireToken();

    if (!token) {
      return;
    }

    let cancelled = false;

    getInterviews(token)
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
  }, [requireToken]);

  return { interviews, loading, error };
}
