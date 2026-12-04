"use client";

import { useSearchParams } from "next/navigation";
import {
  authErrorMessages,
  authNotices,
  DEFAULT_AUTH_ERROR,
} from "@/constants/auth";
import type { AuthNotice } from "@/types/auth";

/** Reads the login page's query string and returns the message to show, if any. */
export function useAuthNotice(): AuthNotice | null {
  const params = useSearchParams();
  const errorCode = params.get("error");

  if (errorCode) {
    return {
      tone: "error",
      message: authErrorMessages[errorCode] ?? DEFAULT_AUTH_ERROR,
    };
  }

  if (params.get("expired") === "true") {
    return authNotices.expired;
  }

  if (params.get("registered") === "true") {
    return authNotices.registered;
  }

  return null;
}
