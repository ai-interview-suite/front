import { QUESTION_COUNT } from "@/constants/interview";
import { ACCESS_TOKEN_KEY, getInterviewStorageKey } from "@/constants/storage";
import type { InterviewQuestion } from "@/types/interview";

export function getToken() {
  return sessionStorage.getItem(ACCESS_TOKEN_KEY);
}

export function setToken(token: string) {
  sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
}

export function clearToken() {
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
}

export function saveInterviewQuestions(
  interviewId: string,
  questions: InterviewQuestion[]
) {
  sessionStorage.setItem(
    getInterviewStorageKey(interviewId),
    JSON.stringify(questions)
  );
}

export function isValidQuestionList(
  value: unknown
): value is InterviewQuestion[] {
  return Array.isArray(value) && value.length === QUESTION_COUNT;
}

/** Returns the stored questions, or null if they are missing or invalid. */
export function loadInterviewQuestions(
  interviewId: string
): InterviewQuestion[] | null {
  const stored = sessionStorage.getItem(getInterviewStorageKey(interviewId));

  if (!stored) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(stored);
    return isValidQuestionList(parsed) ? parsed : null;
  } catch {
    return null;
  }
}
