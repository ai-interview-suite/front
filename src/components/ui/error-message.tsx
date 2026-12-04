import { cn } from "@/utils/cn";

type ErrorMessageProps = {
  message: string;
  className?: string;
};

export default function ErrorMessage({ message, className }: ErrorMessageProps) {
  if (!message) {
    return null;
  }

  return (
    <p role="alert" className={cn("text-sm text-red-600", className)}>
      {message}
    </p>
  );
}
