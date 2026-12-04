"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { completeLogin, login, register } from "@/api";
import { ROUTES } from "@/constants/routes";
import { getErrorMessage } from "@/utils/error";
import type { AuthMode } from "@/types/auth";

export function useAuthForm(mode: AuthMode) {
  const isRegister = mode === "register";
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [registrationMessage, setRegistrationMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("registered") === "true") {
      setRegistrationMessage("Account created successfully. Please sign in.");
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (isRegister && password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();

    setIsLoading(true);

    try {
      if (isRegister) {
        await register({ email, password });
        router.push(ROUTES.registered);
      } else {
        const result = await login({ email, password });
        await completeLogin(result.access_token);
        router.push(ROUTES.dashboard);
      }
    } catch (error) {
      setMessage(
        getErrorMessage(error, "Something went wrong. Please try again.")
      );
    } finally {
      setIsLoading(false);
    }
  }

  return {
    isRegister,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    message,
    isLoading,
    registrationMessage,
    handleSubmit,
  };
}
