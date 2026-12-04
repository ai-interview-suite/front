"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { logout as endSession } from "@/api";
import { ROUTES } from "@/constants/routes";

export function useAuth() {
  const router = useRouter();

  const logout = useCallback(async () => {
    // Even if the request fails, leave the app; the session cookies expire anyway.
    await endSession().catch(() => null);
    router.push(ROUTES.login);
  }, [router]);

  return { logout };
}
