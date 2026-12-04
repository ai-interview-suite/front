"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { getInterview, saveAnswer, submitInterview } from "@/api";
import { ROUTES } from "@/constants/routes";
import { getErrorMessage } from "@/utils/error";
import type { InterviewQuestion } from "@/types/interview";

export function useInterviewSession(interviewId: string) {
  const router = useRouter();

  const [questions, setQuestions] = useState<InterviewQuestion[] | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [submitError, setSubmitError] = useState("");

  // Load the questions and any saved answers, so an interview can be
  // continued from any browser.
  useEffect(() => {
    let cancelled = false;

    getInterview(interviewId)
      .then((interview) => {
        if (cancelled) return;

        if (interview.completed) {
          router.replace(ROUTES.results(interviewId));
          return;
        }

        const saved: Record<number, string> = {};

        for (const item of interview.questions) {
          if (item.answer !== null) saved[item.id] = item.answer;
        }

        const firstUnanswered = interview.questions.findIndex(
          (item) => item.answer === null
        );

        setQuestions(interview.questions);
        setAnswers(saved);
        setCurrentIndex(Math.max(firstUnanswered, 0));
      })
      .catch((err) => {
        if (!cancelled) {
          setLoadError(getErrorMessage(err, "Unable to load the interview."));
        }
      });

    return () => {
      cancelled = true;
    };
  }, [interviewId, router]);

  const ready = questions !== null || loadError !== "";
  const questionList = questions ?? [];
  const error = loadError || submitError;

  const currentQuestion = questionList[currentIndex];
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] ?? "" : "";
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === questionList.length - 1;
  const answeredCount = questionList.filter(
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
    setSubmitError("");
    setCurrentIndex((index) => Math.min(index + 1, questionList.length - 1));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");

    const hasUnanswered = questionList.some(
      (item) => !(answers[item.id] ?? "").trim()
    );

    if (hasUnanswered) {
      toast.warning("Please answer all five questions before submitting.");
      return;
    }

    setLoading(true);

    try {
      // Saving replaces an earlier answer, so a retry can simply save all.
      for (const item of questionList) {
        await saveAnswer(interviewId, {
          question_id: item.id,
          answer: answers[item.id].trim(),
        });
      }

      // The backend evaluates and saves the final report.
      await submitInterview(interviewId);
      router.push(ROUTES.results(interviewId));
    } catch (err) {
      setSubmitError(
        getErrorMessage(err, "Unable to submit the interview. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  }

  return {
    ready,
    questions: questionList,
    currentIndex,
    currentQuestion,
    currentAnswer,
    answeredCount,
    isFirst,
    isLast,
    loading,
    error,
    setCurrentAnswer,
    goToPrevious,
    goToNext,
    handleSubmit,
  };
}
