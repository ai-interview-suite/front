import type { ReactNode } from "react";

type FormFieldProps = {
  id: string;
  label: string;
  hint?: string;
  className?: string;
  children: ReactNode;
};

export const inputClassName =
  "w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-600";

export default function FormField({
  id,
  label,
  hint,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        {label}
      </label>

      {children}

      {hint && <p className="mt-2 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}
