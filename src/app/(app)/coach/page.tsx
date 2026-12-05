import CoachChat from "@/components/coach/coach-chat";
import PageContainer from "@/components/ui/page-container";
import PageHeader from "@/components/ui/page-header";

export default function CoachPage() {
  return (
    <PageContainer size="4xl">
      <PageHeader
        eyebrow="AI coach"
        title="Interview coach"
        description="Get your scores explained, improve weak answers, track your progress and practise the topics you missed."
      />

      <CoachChat />
    </PageContainer>
  );
}
