import { deleteRequest, getJson, postJson } from "@/api/client";
import type {
  InterviewAttemptSummary,
  InterviewDetail,
  InterviewResult,
  InterviewStartResponse,
  QuestionSource,
  SaveAnswerPayload,
  SaveAnswerResponse,
} from "@/types/interview";

// Every call here works on one attempt of an interview, under
// /interview/{interviewId}/attempt. The calls in interview.ts without an
// attempt number work on the latest attempt.

/** Starts a new attempt of the interview; its questions replace the current ones. */
export function retakeInterview(
  interviewId: string,
  questionSource: QuestionSource
) {
  return postJson<InterviewStartResponse>(`/interview/${interviewId}/attempt`, {
    question_source: questionSource,
  });
}

/** All attempts of the interview, newest first. */
export function getInterviewAttempts(interviewId: string) {
  return getJson<InterviewAttemptSummary[]>(`/interview/${interviewId}/attempt`);
}

/** One attempt's questions with its saved answers, finished or not. */
export function getAttempt(interviewId: string, attemptNumber: number) {
  return getJson<InterviewDetail>(
    `/interview/${interviewId}/attempt/${attemptNumber}`
  );
}

/** Saves an answer on any unfinished attempt, not only the latest. */
export function saveAttemptAnswer(
  interviewId: string,
  attemptNumber: number,
  payload: SaveAnswerPayload
) {
  return postJson<SaveAnswerResponse>(
    `/interview/${interviewId}/attempt/${attemptNumber}/answers`,
    payload
  );
}

/** Evaluates any unfinished attempt, not only the latest. */
export function submitAttempt(interviewId: string, attemptNumber: number) {
  return postJson<InterviewResult>(
    `/interview/${interviewId}/attempt/${attemptNumber}/submit`,
    {}
  );
}

/** The report of one completed attempt. */
export function getAttemptResult(interviewId: string, attemptNumber: number) {
  return getJson<InterviewResult>(
    `/interview/${interviewId}/attempt/${attemptNumber}/result`
  );
}

export function deleteAttempt(interviewId: string, attemptNumber: number) {
  return deleteRequest(`/interview/${interviewId}/attempt/${attemptNumber}`);
}
