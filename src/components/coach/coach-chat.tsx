"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import ErrorMessage from "@/components/ui/error-message";
import TextareaWithCounter from "@/components/ui/textarea-with-counter";
import { useCoachChat } from "@/hooks/useCoachChat";
import { cn } from "@/utils/cn";
import type { CoachMessage } from "@/types/coach";

// Same limit as the API's CoachChatRequest.
const MAX_MESSAGE_LENGTH = 4000;

const STARTER_PROMPTS = [
  "Explain my latest interview result",
  "What's my biggest weakness across my interviews?",
  "Am I improving between attempts?",
  "Quiz me on the topics I got wrong",
];

export default function CoachChat() {
  const { messages, loadingHistory, sending, error, send, newChat } =
    useCoachChat();
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  // Keep the newest message (or the "thinking" line) in view.
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, sending]);

  async function submit(text: string) {
    setDraft("");
    const sent = await send(text);
    if (!sent) setDraft(text);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void submit(draft);
  }

  // Enter sends; Shift+Enter starts a new line.
  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void submit(draft);
    }
  }

  return (
    <Card className="mt-6 flex flex-col p-4 sm:p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          The coach reads your interview reports to answer.
        </p>

        <Button
          variant="outline"
          size="md"
          onClick={newChat}
          disabled={sending || messages.length === 0}
        >
          New chat
        </Button>
      </div>

      <div
        className="mt-4 h-[55vh] space-y-4 overflow-y-auto rounded-xl bg-slate-50 p-4"
        aria-live="polite"
      >
        {loadingHistory ? (
          <p role="status" className="text-sm text-slate-500">
            Loading your conversation...
          </p>
        ) : messages.length === 0 ? (
          <StarterPrompts onPick={(prompt) => void submit(prompt)} disabled={sending} />
        ) : (
          messages.map((message, index) => (
            <MessageBubble key={index} message={message} />
          ))
        )}

        {sending && (
          <p role="status" className="text-sm text-slate-500">
            Coach is looking at your results...
          </p>
        )}

        <div ref={endRef} />
      </div>

      <ErrorMessage message={error} className="mt-3" />

      <form onSubmit={handleSubmit} className="mt-4">
        <label htmlFor="coach-message" className="sr-only">
          Message the coach
        </label>

        <TextareaWithCounter
          id="coach-message"
          value={draft}
          maxLength={MAX_MESSAGE_LENGTH}
          rows={3}
          placeholder="Ask about your scores, an answer, or what to practise..."
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loadingHistory}
        />

        <div className="mt-2 flex justify-end">
          <Button
            type="submit"
            size="md"
            disabled={sending || loadingHistory || !draft.trim()}
          >
            {sending ? "Sending..." : "Send"}
          </Button>
        </div>
      </form>
    </Card>
  );
}

function MessageBubble({ message }: { message: CoachMessage }) {
  const fromUser = message.role === "user";

  return (
    <div className={cn("flex", fromUser ? "justify-end" : "justify-start")}>
      <p
        className={cn(
          // pre-wrap keeps the coach's line breaks and bullet lists.
          "max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 leading-7",
          fromUser
            ? "bg-blue-600 text-white"
            : "border border-slate-200 bg-white text-slate-800"
        )}
      >
        {message.content}
      </p>
    </div>
  );
}

function StarterPrompts({
  onPick,
  disabled,
}: {
  onPick: (prompt: string) => void;
  disabled: boolean;
}) {
  return (
    <div>
      <p className="text-slate-600">
        Ask anything about your mock interviews, or start with one of these:
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {STARTER_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => onPick(prompt)}
            disabled={disabled}
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm hover:border-blue-600 hover:text-blue-600 disabled:opacity-50"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
