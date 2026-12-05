import { getJson, postJson } from "@/api/client";
import type {
  CoachChatPayload,
  CoachChatResponse,
  CoachHistory,
} from "@/types/coach";

/**
 * Sends a message to the AI coach. Without a thread id the API starts a new
 * conversation; the response's thread_id continues it.
 */
export function sendCoachMessage(payload: CoachChatPayload) {
  return postJson<CoachChatResponse>("/coach/chat", payload);
}

/** A conversation's messages, oldest first; empty if it no longer exists. */
export function getCoachHistory(threadId: string) {
  return getJson<CoachHistory>(`/coach/chat/${threadId}`);
}
