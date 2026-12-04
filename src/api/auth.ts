import { getJson, postJson } from "@/api/client";
import type { Credentials, TokenResponse, User } from "@/types/auth";

const authRequest = { isAuthRequest: true };

export function register(credentials: Credentials) {
  return postJson<User>("/auth/register", credentials, authRequest);
}

/** Starts a session: the API sets the httpOnly session cookies. */
export function login(credentials: Credentials) {
  return postJson<TokenResponse>("/auth/login", credentials, authRequest);
}

export function getMe() {
  return getJson<User>("/auth/me");
}

/** Starts a session from Google's one-time code, like login. */
export function exchangeGoogleCode(code: string) {
  return postJson<TokenResponse>(
    "/auth/google/exchange",
    { code },
    authRequest
  );
}

/** Ends the session: the API revokes it and clears the cookies. */
export function logout() {
  return postJson<null>("/auth/logout", {}, authRequest);
}

/**
 * Google sign-in starts on the API's own domain (not through /api), because
 * Google redirects back to the API, which must see its OAuth state cookie.
 */
export function getGoogleLoginUrl() {
  return `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/google/login`;
}
