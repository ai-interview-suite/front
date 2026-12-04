import Badge from "@/components/ui/badge";
import FormField from "@/components/ui/form-field";
import TextareaWithCounter from "@/components/ui/textarea-with-counter";
import { MAX_ANSWER_LENGTH } from "@/constants/interview";
import { formatCategory } from "@/utils/format";
import type { InterviewQuestion } from "@/types/interview";

type QuestionCardProps = {
  question: InterviewQuestion;
  answer: string;
  disabled: boolean;
  onAnswerChange: (value: string) => void;
};

export default function QuestionCard({
  question,
  answer,
  disabled,
  onAnswerChange,
}: QuestionCardProps) {
  const fieldId = `answer-${question.id}`;

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Badge tone="blue">{formatCategory(question.category)}</Badge>
        <Badge tone="slate" className="capitalize">
          {question.difficulty}
        </Badge>
      </div>

      <h1 className="mt-6 text-2xl font-bold leading-snug">
        {question.question}
      </h1>

      <FormField id={fieldId} label="Your answer" className="mt-8">
        <TextareaWithCounter
          id={fieldId}
          rows={8}
          required
          maxLength={MAX_ANSWER_LENGTH}
          value={answer}
          disabled={disabled}
          onChange={(event) => onAnswerChange(event.target.value)}
          placeholder="Explain your approach and provide examples..."
        />
      </FormField>
    </>
  );
}
