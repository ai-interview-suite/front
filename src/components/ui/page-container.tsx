import type { ReactNode } from "react";

type PageContainerProps = {
  children: ReactNode;
  size?: "3xl" | "4xl";
};

const sizeClasses = {
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
};

export default function PageContainer({
  children,
  size = "3xl",
}: PageContainerProps) {
  return (
    <main className="flex-1 px-5 py-10 sm:px-8">
      <div className={`mx-auto ${sizeClasses[size]}`}>{children}</div>
    </main>
  );
}
