"use client";

import { useState, type InputHTMLAttributes } from "react";
import { inputClassName } from "@/components/ui/form-field";

type PasswordInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "className"
> & {
  /** Used in the toggle's aria-label, e.g. "password" -> "Show password". */
  toggleLabel?: string;
};

export default function PasswordInput({
  toggleLabel = "password",
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        type={visible ? "text" : "password"}
        className={`${inputClassName} pr-14`}
        {...props}
      />

      <button
        type="button"
        aria-label={`${visible ? "Hide" : "Show"} ${toggleLabel}`}
        onClick={() => setVisible((value) => !value)}
        className="absolute inset-y-0 right-3 flex items-center text-sm text-slate-500 hover:text-blue-600"
      >
        {visible ? "Hide" : "👁"}
      </button>
    </div>
  );
}
