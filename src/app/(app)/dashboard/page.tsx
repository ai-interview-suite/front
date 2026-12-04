"use client";

import Loader from "@/components/loader";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import ErrorMessage from "@/components/ui/error-message";
import FormField from "@/components/ui/form-field";
import PageContainer from "@/components/ui/page-container";
import PageHeader from "@/components/ui/page-header";
import TextareaWithCounter from "@/components/ui/textarea-with-counter";
import { MAX_JOB_DESCRIPTION_LENGTH } from "@/constants/interview";
import { useInterviewForm } from "@/hooks/useInterviewForm";

export default function DashboardPage() {
  const {
    setResume,
    jobDescription,
    setJobDescription,
    loading,
    error,
    handleSubmit,
  } = useInterviewForm();

  return (
    <PageContainer>
      {loading && <Loader />}

      <PageHeader
        title="Prepare for your next interview"
        description="Upload your resume and add the job description to generate five personalized interview questions."
      />

      <Card className="mt-8 p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <FormField
            id="resume"
            label="Resume (PDF)"
            hint="Select a PDF containing readable resume text."
          >
            <input
              id="resume"
              type="file"
              accept=".pdf,application/pdf"
              required
              onChange={(event) => setResume(event.target.files?.[0] ?? null)}
              className="block w-full rounded-lg border border-slate-300 p-3 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:font-medium file:text-blue-700"
            />
          </FormField>

          <FormField id="jobDescription" label="Job description">
            <TextareaWithCounter
              id="jobDescription"
              required
              rows={8}
              maxLength={MAX_JOB_DESCRIPTION_LENGTH}
              value={jobDescription}
              onChange={(event) => setJobDescription(event.target.value)}
              placeholder="Paste the job description here..."
            />
          </FormField>

          <ErrorMessage message={error} />

          <Button type="submit" disabled={loading} fullWidth>
            {loading ? "Generating questions..." : "Start interview"}
          </Button>
        </form>
      </Card>
    </PageContainer>
  );
}
