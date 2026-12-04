import Card from "@/components/ui/card";

type FeatureCardProps = {
  title: string;
  description: string;
  /** Shows a numbered circle above the title, used for "How it works". */
  step?: number;
};

export default function FeatureCard({ title, description, step }: FeatureCardProps) {
  return (
    <Card className="h-full p-6">
      {step !== undefined && (
        <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
          {step}
        </span>
      )}
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 leading-7 text-slate-600">{description}</p>
    </Card>
  );
}
