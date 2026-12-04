"use client";

import { useAuthNotice } from "@/hooks/useAuthNotice";
import { cn } from "@/utils/cn";

/**
 * Shows the "account created", "session expired" or Google sign-in error message.
 * It reads the URL, so render it inside <Suspense>.
 */
export default function AuthNotice() {
  const notice = useAuthNotice();

  if (!notice) {
    return null;
  }

  const isError = notice.tone === "error";

  return (
    <p
      role={isError ? "alert" : "status"}
      className={cn("mt-4 text-sm", isError ? "text-red-600" : "text-green-700")}
    >
      {notice.message}
    </p>
  );
}
