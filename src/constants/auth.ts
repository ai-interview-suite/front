import type { AuthNotice } from "@/types/auth";

/** Messages for the `?registered=true` and `?expired=true` login links. */
export const authNotices = {
  registered: {
    tone: "success",
    message: "Account created successfully. Please sign in.",
  },
  expired: {
    tone: "error",
    message: "Your session has expired. Please sign in again.",
  },
} satisfies Record<string, AuthNotice>;

/** Messages for the `?error=<code>` values the API adds after Google sign-in. */
export const authErrorMessages: Record<string, string> = {
  google_login_failed: "Google sign-in failed. Please try again.",
  google_email_unverified:
    "Your Google email address is not verified. Verify it with Google or sign up with email and password.",
  account_exists:
    "An account with this email already exists. Sign in with your email and password.",
  account_disabled: "This account has been disabled.",
};

export const DEFAULT_AUTH_ERROR = "Sign-in failed. Please try again.";
