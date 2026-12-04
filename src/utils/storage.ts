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

/** The raw stored JSON string, or null if nothing is stored. */
export function readStoredInterviewQuestions(interviewId: string) {
  return sessionStorage.getItem(getInterviewStorageKey(interviewId));
}

/** Parses stored questions JSON, returning null if it is missing or invalid. */
export function parseInterviewQuestions(
  stored: string | null
): InterviewQuestion[] | null {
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
