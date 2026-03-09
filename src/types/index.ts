export type MessageRole = "user" | "assistant" | "system";

export interface Message {
  role: MessageRole;
  content: string;
  createdAt: Date;
}

export interface Session {
  id: string;
  messages: Message[];
}

export interface ChatRequestBody {
  sessionId: string;
  content: string;
}

export interface ChatSuccessResponse {
  session: Session;
  reply: Message;
}

export interface ErrorResponse {
  error: string;
  message: string;
}


