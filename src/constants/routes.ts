export const ROUTES = {
  home: "/",
  login: "/login",
  register: "/register",
  registered: "/login?registered=true",
  dashboard: "/dashboard",
  interviews: "/interviews",
  googleCallback: "/auth/google/callback",
  interview: (interviewId: string) => `/interview/${interviewId}`,
  results: (interviewId: string) => `/interview/${interviewId}/results`,
};
