"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { logout as endSession } from "@/api";
import { ROUTES } from "@/constants/routes";

export function useAuth() {
  const router = useRouter();
  // Stays true while the login page loads, so the overlay covers the switch.
  const [loggingOut, setLoggingOut] = useState(false);

  const logout = useCallback(async () => {
    setLoggingOut(true);
    // Even if the request fails, leave the app; the session cookies expire anyway.
    await endSession().catch(() => null);
    router.push(ROUTES.login);
  }, [router]);

  return { logout, loggingOut };
}
