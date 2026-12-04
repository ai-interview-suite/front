"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { saveAnswer, submitInterview } from "@/api";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/hooks/useAuth";
import { getErrorMessage } from "@/utils/error";
import { loadInterviewQuestions } from "@/utils/storage";
import type { InterviewQuestion } from "@/types/interview";

export function useInterviewSession(interviewId: string) {
  const router = useRouter();
  const { requireToken } = useAuth();

  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  // Questions are saved to sessionStorage by the dashboard when the interview starts.
  useEffect(() => {
    const stored = loadInterviewQuestions(interviewId);

    if (stored) {
      setQuestions(stored);
    } else {
      setError(
        "Interview questions are unavailable. Please start a new interview."
      );
    }

    setReady(true);
  }, [interviewId]);

  const currentQuestion = questions[currentIndex];
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] ?? "" : "";
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === questions.length - 1;
  const hasSavedAnswers = savedIds.length > 0;
  const answeredCount = questions.filter(
    (item) => (answers[item.id] ?? "").trim().length > 0
  ).length;

  function setCurrentAnswer(value: string) {
    if (!currentQuestion) {
      return;
    }

    setAnswers((previous) => ({ ...previous, [currentQuestion.id]: value }));
  }

  function goToPrevious() {
    setCurrentIndex((index) => Math.max(index - 1, 0));
  }

  function goToNext() {
    setError("");
    setCurrentIndex((index) => Math.min(index + 1, questions.length - 1));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const hasUnanswered = questions.some(
      (item) => !(answers[item.id] ?? "").trim()
    );

    if (hasUnanswered) {
      setError("Please answer all five questions before submitting.");
      return;
    }

    const token = requireToken();

    if (!token) {
      return;
    }

    setLoading(true);

    try {
      // Save each answer only once during this page session.
      for (const item of questions) {
        if (savedIds.includes(item.id)) {
          continue;
        }

        await saveAnswer(
          interviewId,
          { question_id: item.id, answer: answers[item.id].trim() },
          token
        );

        setSavedIds((previous) =>
          previous.includes(item.id) ? previous : [...previous, item.id]
        );
      }

      // The backend evaluates and saves the final report.
      await submitInterview(interviewId, token);
      router.push(ROUTES.results(interviewId));
    } catch (err) {
      setError(
        getErrorMessage(err, "Unable to submit the interview. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  }

  return {
    ready,
    questions,
    currentIndex,
    currentQuestion,
    currentAnswer,
    answeredCount,
    isFirst,
    isLast,
    hasSavedAnswers,
    loading,
    error,
    setCurrentAnswer,
    goToPrevious,
    goToNext,
    handleSubmit,
  };
}
