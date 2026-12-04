"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { retakeInterview } from "@/api";
import { ROUTES } from "@/constants/routes";
import { getErrorMessage } from "@/utils/error";
import type { QuestionSource } from "@/types/interview";

export function useRetakeInterview(interviewId: string) {
  const router = useRouter();

  // The source being started, so only its button shows progress.
  const [pending, setPending] = useState<QuestionSource | null>(null);
  const [error, setError] = useState("");

  async function retake(questionSource: QuestionSource) {
    setError("");
    setPending(questionSource);

    try {
      await retakeInterview(interviewId, questionSource);
      // Stays pending while the session page loads the new attempt.
      router.push(ROUTES.interview(interviewId));
    } catch (err) {
      setError(getErrorMessage(err, "Unable to start a new attempt."));
      setPending(null);
    }
  }

  return { retake, pending, error };
}
