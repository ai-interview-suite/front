export type CoachRole = "user" | "assistant";

export type CoachMessage = {
  role: CoachRole;
  content: string;
};

export type CoachChatPayload = {
  message: string;
  /** Leave out to start a new conversation. */
  thread_id?: string;
};

export type CoachChatResponse = {
  thread_id: string;
  reply: string;
};

export type CoachHistory = {
  thread_id: string;
  /** Oldest first: the user's messages and the coach's replies. */
  messages: CoachMessage[];
};
