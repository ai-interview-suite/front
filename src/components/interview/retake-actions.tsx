"use client";

import Loader from "@/components/loader";
import Button from "@/components/ui/button";
import ErrorMessage from "@/components/ui/error-message";
import { useRetakeInterview } from "@/hooks/useRetakeInterview";
import type { QuestionSource } from "@/types/interview";

type RetakeActionsProps = {
  interviewId: string;
};

const labels: Record<QuestionSource, { idle: string; pending: string }> = {
  same: { idle: "Retake with same questions", pending: "Starting..." },
  new: {
    idle: "Retake with new questions",
    pending: "Generating new questions...",
  },
};

const sources: QuestionSource[] = ["same", "new"];

/**
 * The two retake buttons and their error. Renders no wrapper, so the
 * parent's flex-wrap row lays them out; the error goes on its own last line.
 */
export default function RetakeActions({ interviewId }: RetakeActionsProps) {
  const { retake, pending, error } = useRetakeInterview(interviewId);

  return (
    <>
      {pending !== null && <Loader />}

      {sources.map((source) => (
        <Button
          key={source}
          variant={source === "same" ? "primary" : "outline"}
          onClick={() => retake(source)}
          disabled={pending !== null}
        >
          {pending === source ? labels[source].pending : labels[source].idle}
        </Button>
      ))}

      <ErrorMessage message={error} className="order-last basis-full" />
    </>
  );
}
