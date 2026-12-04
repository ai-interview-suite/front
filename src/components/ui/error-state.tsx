import Link from "next/link";
import { getButtonClassName } from "@/components/ui/button";
import ErrorMessage from "@/components/ui/error-message";
import { ROUTES } from "@/constants/routes";

type ErrorStateProps = {
  title: string;
  message: string;
};

/** Full-page error with a way back to the dashboard. */
export default function ErrorState({ title, message }: ErrorStateProps) {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-16">
      <h1 className="text-2xl font-bold">{title}</h1>

      <ErrorMessage message={message} className="mt-3" />

      <Link
        href={ROUTES.dashboard}
        className={getButtonClassName({ className: "mt-6" })}
      >
        Back to dashboard
      </Link>
    </main>
  );
}
