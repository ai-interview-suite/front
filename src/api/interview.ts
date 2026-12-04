import { getJson, postFormData, postJson } from "@/api/client";
import type {
  InterviewResult,
  InterviewStartResponse,
  InterviewSummary,
  SaveAnswerPayload,
  SaveAnswerResponse,
} from "@/types/interview";

export function startInterview(
  resume: File,
  jobDescription: string,
  token: string
) {
  const formData = new FormData();
  formData.append("resume", resume);
  formData.append("job_description", jobDescription);

  return postFormData<InterviewStartResponse>(
    "/interview/start",
    formData,
    token
  );
}

export function getInterviews(token: string) {
  return getJson<InterviewSummary[]>("/interview/", token);
}

export function saveAnswer(
  interviewId: string,
  payload: SaveAnswerPayload,
  token: string
) {
  return postJson<SaveAnswerResponse>(
    `/interview/${interviewId}/answers`,
    payload,
    token
  );
}

export function submitInterview(interviewId: string, token: string) {
  return postJson<InterviewResult>(
    `/interview/${interviewId}/submit`,
    {},
    token
  );
}

export function getInterviewResult(interviewId: string, token: string) {
  return getJson<InterviewResult>(`/interview/${interviewId}/result`, token);
}
