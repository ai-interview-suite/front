import { API_BASE_URL, getJson, postJson } from "@/api/client";
import { setToken } from "@/utils/storage";
import type { Credentials, TokenResponse, User } from "@/types/auth";

export function register(credentials: Credentials) {
  return postJson<User>("/auth/register", credentials);
}

export function login(credentials: Credentials) {
  return postJson<TokenResponse>("/auth/login", credentials);
}

export function getMe(token: string) {
  return getJson<User>("/auth/me", token);
}

export function exchangeGoogleCode(code: string) {
  return postJson<TokenResponse>("/auth/google/exchange", { code });
}

export function getGoogleLoginUrl() {
  return `${API_BASE_URL}/auth/google/login`;
}

/** Verifies the token with the API, then stores it for later requests. */
export async function completeLogin(token: string) {
  await getMe(token);
  setToken(token);
}
