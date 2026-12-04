"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { completeLogin, exchangeGoogleCode } from "@/api";
import { ROUTES } from "@/constants/routes";

const FAILED_MESSAGE = "Google login failed. Please try again.";

export default function GoogleCallbackPage() {
  const router = useRouter();
  const [message, setMessage] = useState("Signing you in...");

  useEffect(() => {
    async function finishLogin() {
      const code = new URLSearchParams(window.location.search).get("code");

      if (!code) {
        setMessage(FAILED_MESSAGE);
        return;
      }

      // Remove the one-time code from the visible URL.
      window.history.replaceState({}, "", ROUTES.googleCallback);

      try {
        const result = await exchangeGoogleCode(code);
        await completeLogin(result.access_token);
        router.replace(ROUTES.dashboard);
      } catch {
        setMessage(FAILED_MESSAGE);
      }
    }

    void finishLogin();
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center">
      <p role="status">{message}</p>
    </main>
  );
}
