import type { Session } from "../types/index.js";

const sessions = new Map<string, Session>();

export function getOrCreateSession(id: string): Session {
  const existing = sessions.get(id);
  if (existing) return existing;

  const created: Session = {
    id,
    messages: [],
  };
  sessions.set(id, created);
  return created;
}

export function saveSession(session: Session): void {
  sessions.set(session.id, session);
}

