import type { TextareaHTMLAttributes } from "react";

type TextareaWithCounterProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  value: string;
  maxLength: number;
};

export default function TextareaWithCounter({
  value,
  maxLength,
  ...props
}: TextareaWithCounterProps) {
  return (
    <>
      <textarea
        value={value}
        maxLength={maxLength}
        className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-blue-600 disabled:bg-slate-100"
        {...props}
      />

      <p className="mt-1 text-right text-xs text-slate-500">
        {value.length}/{maxLength}
      </p>
    </>
  );
}
