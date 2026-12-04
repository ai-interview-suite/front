import { ROUTES } from "@/constants/routes";

/**
 * All API calls go to /api/*, which next.config.ts forwards to the API.
 * The browser sends the httpOnly session cookies with them automatically.
 */
const API_PREFIX = "/api";

/** Error thrown for a non-2xx response, carrying the HTTP status. */
export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

type RequestOptions = Omit<RequestInit, "headers"> & {
  headers?: Record<string, string>;
  /**
   * For login, register and the Google exchange: a 401 there means wrong
   * credentials, not an expired session, so don't refresh or redirect.
   */
  isAuthRequest?: boolean;
};

// Shared by every request that gets a 401 at the same moment, so the session
// is refreshed only once.
let refreshing: Promise<boolean> | null = null;

/** Asks the API for new session cookies. Resolves true if a retry may work. */
function refreshSession(): Promise<boolean> {
  refreshing ??= fetch(`${API_PREFIX}/auth/refresh`, { method: "POST" })
    .then(async (response) => {
      if (response.ok) {
        return true;
      }

      // Another tab refreshed a moment ago; its new cookies are already set.
      const body = await response.json().catch(() => null);
      return body?.code === "refresh_superseded";
    })
    .catch(() => false)
    .finally(() => {
      refreshing = null;
    });

  return refreshing;
}

/**
 * The session could not be refreshed: send the user to sign in again. The
 * returned promise never settles, so the page keeps its loading state instead
 * of flashing an error while the browser navigates away.
 */
function handleExpiredSession(): Promise<never> {
  window.location.assign(ROUTES.sessionExpired);
  return new Promise(() => {});
}

async function request<T>(
  path: string,
  { isAuthRequest = false, ...options }: RequestOptions
): Promise<T> {
  const send = () =>
    fetch(`${API_PREFIX}${path}`, {
      ...options,
      headers: { Accept: "application/json", ...options.headers },
    });

  let response = await send();

  // The access token expired: refresh the session once and retry.
  if (response.status === 401 && !isAuthRequest) {
    if (await refreshSession()) {
      response = await send();
    }

    if (response.status === 401) {
      return handleExpiredSession();
    }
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

export function getJson<T>(path: string): Promise<T> {
  return request<T>(path, { method: "GET" });
}

export function postJson<T>(
  path: string,
  body: unknown,
  options: { isAuthRequest?: boolean } = {}
): Promise<T> {
  return request<T>(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    ...options,
  });
}

export function postFormData<T>(path: string, formData: FormData): Promise<T> {
  return request<T>(path, { method: "POST", body: formData });
}

export function deleteRequest(path: string): Promise<void> {
  return request<void>(path, { method: "DELETE" });
}
