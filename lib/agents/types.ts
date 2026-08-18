export type ChatRole = "user" | "assistant";

export interface ConversationDoc {
  userId: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatMessageDoc {
  userId: string;
  conversationId: string;
  role: ChatRole;
  content: string;
  photoFileId?: string;
  niche?: string;
  createdAt: Date;
}
