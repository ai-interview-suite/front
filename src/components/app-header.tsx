"use client";

import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/hooks/useAuth";

const navLinkClassName = "text-sm font-medium text-blue-600 hover:underline";

export default function AppHeader() {
  const { logout } = useAuth();

  return (
    <header className="border-b border-slate-200 bg-white px-5 sm:px-8">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between">
        <Link href={ROUTES.dashboard} className="text-xl font-bold tracking-tight">
          InterviewPrep
        </Link>

        <nav className="flex items-center gap-6">
          <Link href={ROUTES.dashboard} className={navLinkClassName}>
            New interview
          </Link>

          <Link href={ROUTES.interviews} className={navLinkClassName}>
            My interviews
          </Link>

          <button
            type="button"
            onClick={logout}
            className="text-sm font-medium text-slate-600 hover:text-blue-600"
          >
            Sign out
          </button>
        </nav>
      </div>
    </header>
  );
}
