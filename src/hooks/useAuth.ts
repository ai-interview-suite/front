"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { clearToken, getToken } from "@/utils/storage";

export function useAuth() {
  const router = useRouter();

  /** Returns the access token, or sends the user to login if there is none. */
  const requireToken = useCallback(() => {
    const token = getToken();

    if (!token) {
      router.replace(ROUTES.login);
    }

    return token;
  }, [router]);

  const logout = useCallback(() => {
    clearToken();
    router.push(ROUTES.login);
  }, [router]);

  return { requireToken, logout };
}
