"use client";

import { useEffect, useState } from "react";
import { getCoachHistory, sendCoachMessage } from "@/api";
import { getErrorMessage } from "@/utils/error";
import type { CoachMessage } from "@/types/coach";

// The current conversation, kept for the browser tab: a reload shows it
// again, a new tab starts fresh. The API keeps the messages themselves.
const THREAD_KEY = "coach_thread_id";

/** The coach conversation: its messages, sending a message and starting over. */
export function useCoachChat() {
  const [threadId, setThreadId] = useState<string | null>(null);
  const [messages, setMessages] = useState<CoachMessage[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  // Reload the tab's conversation, if it has one. sessionStorage only
  // exists in the browser, so it is read here and not during render.
  useEffect(() => {
    let cancelled = false;
    const savedThreadId = sessionStorage.getItem(THREAD_KEY);

    const request = savedThreadId
      ? getCoachHistory(savedThreadId)
      : Promise.resolve(null);

    request
      .then((history) => {
        if (!cancelled && history) {
          setThreadId(history.thread_id);
          setMessages(history.messages);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(getErrorMessage(err, "Unable to load your conversation."));
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingHistory(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  /** Sends a message. Resolves false if it failed, so the text can be restored. */
  async function send(text: string): Promise<boolean> {
    const message = text.trim();

    if (!message || sending) {
      return false;
    }

    setError("");
    setSending(true);
    // Shown at once; the coach's reply can take several seconds.
    setMessages((current) => [...current, { role: "user", content: message }]);

    try {
      const response = await sendCoachMessage({
        message,
        thread_id: threadId ?? undefined,
      });

      setThreadId(response.thread_id);
      sessionStorage.setItem(THREAD_KEY, response.thread_id);
      setMessages((current) => [
        ...current,
        { role: "assistant", content: response.reply },
      ]);

      return true;
    } catch (err) {
      setMessages((current) => current.slice(0, -1));
      setError(
        getErrorMessage(err, "The coach is unavailable. Please try again.")
      );

      return false;
    } finally {
      setSending(false);
    }
  }

  /** Forgets the conversation; the next message starts a new one. */
  function newChat() {
    sessionStorage.removeItem(THREAD_KEY);
    setThreadId(null);
    setMessages([]);
    setError("");
  }

  return { messages, loadingHistory, sending, error, send, newChat };
}
