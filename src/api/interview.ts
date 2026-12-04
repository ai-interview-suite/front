import { deleteRequest, getJson, postFormData, postJson } from "@/api/client";
import type {
  InterviewAttemptSummary,
  InterviewDetail,
  InterviewResult,
  InterviewStartResponse,
  InterviewSummary,
  QuestionSource,
  SaveAnswerPayload,
  SaveAnswerResponse,
} from "@/types/interview";

export function startInterview(resume: File, jobDescription: string) {
  const formData = new FormData();
  formData.append("resume", resume);
  formData.append("job_description", jobDescription);

  return postFormData<InterviewStartResponse>("/interview/start", formData);
}

export function getInterviews() {
  return getJson<InterviewSummary[]>("/interview");
}

export function getInterview(interviewId: string) {
  return getJson<InterviewDetail>(`/interview/${interviewId}`);
}

export function saveAnswer(interviewId: string, payload: SaveAnswerPayload) {
  return postJson<SaveAnswerResponse>(
    `/interview/${interviewId}/answers`,
    payload
  );
}

export function submitInterview(interviewId: string) {
  return postJson<InterviewResult>(`/interview/${interviewId}/submit`, {});
}

export function getInterviewResult(interviewId: string) {
  return getJson<InterviewResult>(`/interview/${interviewId}/result`);
}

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

/** The report of one completed attempt. */
export function getAttemptResult(interviewId: string, attemptNumber: number) {
  return getJson<InterviewResult>(
    `/interview/${interviewId}/attempt/${attemptNumber}/result`
  );
}

export function deleteAttempt(interviewId: string, attemptNumber: number) {
  return deleteRequest(`/interview/${interviewId}/attempt/${attemptNumber}`);
}

export function deleteInterview(interviewId: string) {
  return deleteRequest(`/interview/${interviewId}`);
}
