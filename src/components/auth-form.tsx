"use client";

import { Suspense } from "react";
import Link from "next/link";
import { getGoogleLoginUrl } from "@/api";
import AuthNotice from "@/components/auth-notice";
import Button, { getButtonClassName } from "@/components/ui/button";
import Card from "@/components/ui/card";
import ErrorMessage from "@/components/ui/error-message";
import FormField, { inputClassName } from "@/components/ui/form-field";
import PasswordInput from "@/components/ui/password-input";
import { ROUTES } from "@/constants/routes";
import { useAuthForm } from "@/hooks/useAuthForm";
import type { AuthMode } from "@/types/auth";

type AuthFormProps = {
  mode: AuthMode;
};

export default function AuthForm({ mode }: AuthFormProps) {
  const {
    isRegister,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    message,
    isLoading,
    handleSubmit,
  } = useAuthForm(mode);

  return (
    <main className="flex flex-1 items-center justify-center px-5 py-12">
      <Card className="w-full max-w-md p-8 shadow-sm">
        <section>
          <Link href={ROUTES.home} className="text-lg font-bold">
            InterviewPrep
          </Link>

          <h1 className="mt-8 text-2xl font-bold">
            {isRegister ? "Create your account" : "Welcome back"}
          </h1>

          <p className="mt-2 text-sm text-slate-600">
            {isRegister
              ? "Start preparing for your next interview."
              : "Sign in to continue your preparation."}
          </p>

          {!isRegister && (
            <Suspense fallback={null}>
              <AuthNotice />
            </Suspense>
          )}

          {!isRegister && (
            <a
              href={getGoogleLoginUrl()}
              className={getButtonClassName({
                variant: "outline",
                fullWidth: true,
                className: "mt-6",
              })}
            >
              Continue with Google
            </a>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <FormField id="email" label="Email address">
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className={inputClassName}
                placeholder="you@example.com"
              />
            </FormField>

            <FormField id="password" label="Password">
              <PasswordInput
                id="password"
                name="password"
                autoComplete={isRegister ? "new-password" : "current-password"}
                required
                minLength={isRegister ? 8 : undefined}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
              />
            </FormField>

            {isRegister && (
              <FormField id="confirmPassword" label="Confirm password">
                <PasswordInput
                  id="confirmPassword"
                  name="confirmPassword"
                  toggleLabel="confirm password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Confirm your password"
                />
              </FormField>
            )}

            <Button type="submit" disabled={isLoading} fullWidth>
              {isLoading
                ? "Please wait..."
                : isRegister
                  ? "Create account"
                  : "Sign in"}
            </Button>

            <ErrorMessage message={message} />
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            {isRegister ? "Already have an account? " : "Don't have an account? "}

            <Link
              href={isRegister ? ROUTES.login : ROUTES.register}
              className="font-semibold text-blue-600 hover:underline"
            >
              {isRegister ? "Sign in" : "Create account"}
            </Link>
          </p>
        </section>
      </Card>
    </main>
  );
}
