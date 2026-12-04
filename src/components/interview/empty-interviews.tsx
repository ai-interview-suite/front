import Link from "next/link";
import { getButtonClassName } from "@/components/ui/button";
import Card from "@/components/ui/card";
import { ROUTES } from "@/constants/routes";

export default function EmptyInterviews() {
  return (
    <Card className="mt-8 p-8 text-center">
      <p className="font-semibold">No interviews yet</p>
      <p className="mt-2 text-sm text-slate-500">
        Start your first interview to see it here.
      </p>
      <Link
        href={ROUTES.dashboard}
        className={getButtonClassName({ className: "mt-6" })}
      >
        Start interview
      </Link>
    </Card>
  );
}
