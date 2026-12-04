export const ACCESS_TOKEN_KEY = "access_token";

export function getInterviewStorageKey(interviewId: string) {
  return `interview-${interviewId}`;
}
