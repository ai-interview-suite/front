import BulletList from "@/components/results/bullet-list";
import ScoreBar from "@/components/results/score-bar";
import Card from "@/components/ui/card";
import { scoreDimensions } from "@/constants/interview";
import type { QuestionResult } from "@/types/interview";

type QuestionResultCardProps = {
  result: QuestionResult;
};

export default function QuestionResultCard({ result }: QuestionResultCardProps) {
  return (
    <Card className="p-6">
      <article>
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-bold">Question {result.question_id}</h3>
          <span className="rounded-lg bg-blue-50 px-3 py-2 font-bold text-blue-700">
            {result.score}/100
          </span>
        </div>

        <p className="mt-4 font-semibold text-slate-900">{result.question}</p>

        <div className="mt-4 rounded-lg border border-slate-200 p-4">
          <h4 className="text-sm font-semibold text-slate-500">Your answer</h4>
          <p className="mt-2 whitespace-pre-wrap leading-7 text-slate-700">
            {result.answer}
          </p>
        </div>

        <div className="mt-5 space-y-4">
          {scoreDimensions.map((dimension) => (
            <ScoreBar
              key={dimension.key}
              label={dimension.label}
              score={result[dimension.key]}
            />
          ))}
        </div>

        <div className="mt-6 border-t border-slate-100 pt-5">
          <BulletList title="Evidence" items={result.evidence} />
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <BulletList title="Strengths" items={result.strengths} />
          <BulletList title="Areas to improve" items={result.weaknesses} />
        </div>

        <div className="mt-5 rounded-lg bg-slate-50 p-4">
          <h4 className="font-semibold">Actionable feedback</h4>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {result.feedback}
          </p>
        </div>
      </article>
    </Card>
  );
}
