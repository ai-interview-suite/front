export const ROUTES = {
  home: "/",
  login: "/login",
  register: "/register",
  registered: "/login?registered=true",
  sessionExpired: "/login?expired=true",
  dashboard: "/dashboard",
  interviews: "/interviews",
  googleCallback: "/auth/google/callback",
  interview: (interviewId: string) => `/interview/${interviewId}`,
  /** The latest attempt's report, or attemptNumber's when given. */
  results: (interviewId: string, attemptNumber?: number) =>
    attemptNumber === undefined
      ? `/interview/${interviewId}/results`
      : `/interview/${interviewId}/results?attempt=${attemptNumber}`,
  attempts: (interviewId: string) => `/interview/${interviewId}/attempts`,
};
