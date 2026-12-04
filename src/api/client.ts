import { ROUTES } from "@/constants/routes";
import { clearToken } from "@/utils/storage";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

/** Error thrown for a non-2xx response, carrying the HTTP status. */
export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function authHeader(token?: string): Record<string, string> {
  return token ? { Authorization: `Bearer ${token}` } : {};
}

/**
 * The saved token was rejected (usually expired): forget it and send the user
 * to sign in again. The returned promise never settles, so the page keeps its
 * loading state instead of flashing an error while the browser navigates away.
 */
function handleExpiredSession(): Promise<never> {
  clearToken();
  window.location.assign(ROUTES.sessionExpired);
  return new Promise(() => {});
}

type RequestOptions = Omit<RequestInit, "headers"> & {
  headers?: Record<string, string>;
};

async function request<T>(
  path: string,
  options: RequestOptions,
  token?: string
): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error("Backend URL is not configured.");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      ...authHeader(token),
      ...options.headers,
    },
  });

  // Only requests made with a token can mean "session expired". A 401 from
  // login or register (no token) is a normal "wrong password" error.
  if (response.status === 401 && token) {
    return handleExpiredSession();
  }

  const data: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const errorData = data as {
      detail?: unknown;
      message?: unknown;
    } | null;

    const message =
      typeof errorData?.detail === "string"
        ? errorData.detail
        : typeof errorData?.message === "string"
          ? errorData.message
          : `Request failed (${response.status}).`;

    throw new ApiError(message, response.status);
  }

  return data as T;
}

export function getJson<T>(path: string, token: string): Promise<T> {
  return request<T>(path, { method: "GET" }, token);
}

export function postJson<T>(
  path: string,
  body: unknown,
  token?: string
): Promise<T> {
  return request<T>(
    path,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
    token
  );
}

export function postFormData<T>(
  path: string,
  formData: FormData,
  token: string
): Promise<T> {
  return request<T>(path, { method: "POST", body: formData }, token);
}
