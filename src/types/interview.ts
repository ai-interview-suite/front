export type InterviewQuestion = {
  id: number;
  question: string;
  category: string;
  difficulty: string;
  expected_topics: string[];
};

export type InterviewStartResponse = {
  interview_id: string;
  questions: InterviewQuestion[];
};

/** A question with the answer already saved for it, if any. */
export type InterviewSessionQuestion = InterviewQuestion & {
  answer: string | null;
};

export type InterviewDetail = {
  interview_id: string;
  total_questions: number;
  answered_questions: number;
  completed: boolean;
  questions: InterviewSessionQuestion[];
};

export type SaveAnswerPayload = {
  question_id: number;
  answer: string;
};

export type SaveAnswerResponse = {
  message: string;
  interview_id: string;
  question_id: number;
};

export type InterviewStatus = "in_progress" | "completed";

/** Where a new attempt's questions come from: the last attempt or the AI. */
export type QuestionSource = "same" | "new";

export type Recommendation =
  | "excellent"
  | "good"
  | "borderline"
  | "needs_improvement";

export type InterviewSummary = {
  interview_id: string;
  job_description: string;
  /** The latest attempt, which status, counts and score describe. */
  attempt_number: number;
  status: InterviewStatus;
  total_questions: number;
  answered_questions: number;
  overall_score: number | null;
  recommendation: Recommendation | null;
  /** Highest score of any completed attempt. */
  best_score: number | null;
  created_at: string;
};

export type InterviewAttemptSummary = {
  attempt_number: number;
  status: InterviewStatus;
  total_questions: number;
  answered_questions: number;
  overall_score: number | null;
  recommendation: Recommendation | null;
  created_at: string;
  completed_at: string | null;
};

export type ScoreDimension =
  | "technical_accuracy"
  | "relevance"
  | "completeness"
  | "communication";

export type QuestionResult = Record<ScoreDimension, number> & {
  question_id: number;
  question: string;
  /** The answer the user gave. */
  answer: string;
  score: number;
  evidence: string[];
  strengths: string[];
  weaknesses: string[];
  feedback: string;
};

export type InterviewResult = {
  interview_id: string;
  attempt_number: number;
  overall_score: number;
  recommendation: Recommendation;
  conclusion: string;
  total_questions: number;
  question_results: QuestionResult[];
};
