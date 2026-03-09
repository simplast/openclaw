import type { Message, Session } from "../types/index.js";

export interface AgentContext {
  session: Session;
}

export interface AgentReply {
  session: Session;
  reply: Message;
}

/**
 * MVP 占位 Agent：目前不调用任何模型，只是回显用户输入。
 * 后续我们会在这里接入真正的 LLM 调用。
 */
export async function runAgent(
  context: AgentContext,
  userMessage: Message,
): Promise<AgentReply> {
  const reply: Message = {
    role: "assistant",
    content: `Echo from MVP agent: ${userMessage.content}`,
    createdAt: new Date(),
  };

  const updatedSession: Session = {
    ...context.session,
    messages: [...context.session.messages, userMessage, reply],
  };

  return {
    session: updatedSession,
    reply,
  };
}

