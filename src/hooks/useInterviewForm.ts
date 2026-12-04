"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { startInterview } from "@/api";
import { ROUTES } from "@/constants/routes";
import { getErrorMessage } from "@/utils/error";

export function useInterviewForm() {
  const router = useRouter();

  const [resume, setResume] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function validate() {
    if (!resume || resume.type !== "application/pdf") {
      return "Please select a PDF resume.";
    }

    if (!jobDescription.trim()) {
      return "Please enter the job description.";
    }

    return "";
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationError = validate();
    setError(validationError);

    if (validationError || !resume) {
      return;
    }

    setLoading(true);

    try {
      const result = await startInterview(resume, jobDescription.trim());

      // The interview page loads the questions from the API.
      router.push(ROUTES.interview(result.interview_id));
    } catch (err) {
      setError(
        getErrorMessage(err, "Unable to start the interview. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  }

  return {
    resume,
    setResume,
    jobDescription,
    setJobDescription,
    loading,
    error,
    handleSubmit,
  };
}
