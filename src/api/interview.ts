import { deleteRequest, getJson, postFormData, postJson } from "@/api/client";
import type {
  InterviewDetail,
  InterviewResult,
  InterviewStartResponse,
  InterviewSummary,
  SaveAnswerPayload,
  SaveAnswerResponse,
} from "@/types/interview";

// Calls that take only an interview id work on its latest attempt. To work
// on a specific attempt, use the calls in attempt.ts.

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

export function deleteInterview(interviewId: string) {
  return deleteRequest(`/interview/${interviewId}`);
}
