import type {
  InterviewStatus,
  Recommendation,
  ScoreDimension,
} from "@/types/interview";

export const QUESTION_COUNT = 5;
export const MAX_ANSWER_LENGTH = 5000;
export const MAX_JOB_DESCRIPTION_LENGTH = 15000;

export const statusLabels: Record<InterviewStatus, string> = {
  in_progress: "In progress",
  completed: "Completed",
};

export const recommendationLabels: Record<Recommendation, string> = {
  excellent: "Excellent",
  good: "Good",
  borderline: "Borderline",
  needs_improvement: "Needs improvement",
};

export const scoreDimensions: { key: ScoreDimension; label: string }[] = [
  { key: "technical_accuracy", label: "Technical accuracy" },
  { key: "relevance", label: "Relevance" },
  { key: "completeness", label: "Completeness" },
  { key: "communication", label: "Communication" },
];
