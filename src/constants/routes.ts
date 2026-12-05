export const ROUTES = {
  home: "/",
  login: "/login",
  register: "/register",
  registered: "/login?registered=true",
  sessionExpired: "/login?expired=true",
  dashboard: "/dashboard",
  interviews: "/interviews",
  coach: "/coach",
  googleCallback: "/auth/google/callback",
  /** Answer the latest attempt, or attemptNumber's when given. */
  interview: (interviewId: string, attemptNumber?: number) =>
    attemptNumber === undefined
      ? `/interview/${interviewId}`
      : `/interview/${interviewId}?attempt=${attemptNumber}`,
  /** The latest attempt's report, or attemptNumber's when given. */
  results: (interviewId: string, attemptNumber?: number) =>
    attemptNumber === undefined
      ? `/interview/${interviewId}/results`
      : `/interview/${interviewId}/results?attempt=${attemptNumber}`,
  attempts: (interviewId: string) => `/interview/${interviewId}/attempts`,};
