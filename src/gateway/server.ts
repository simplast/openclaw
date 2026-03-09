import http from "node:http";
import { loadConfig } from "../config/index.js";
import { runAgent } from "../agent/index.js";
import {
  type ChatRequestBody,
  type ChatSuccessResponse,
  type ErrorResponse,
  type Message,
} from "../types/index.js";
import { getOrCreateSession, saveSession } from "./sessionStore.js";

async function readRequestBody(req: http.IncomingMessage): Promise<string> {
  const chunks: Buffer[] = [];

  return await new Promise<string>((resolve, reject) => {
    req.on("data", (chunk: unknown) => {
      if (typeof chunk === "string") {
        chunks.push(Buffer.from(chunk));
      } else if (Buffer.isBuffer(chunk)) {
        chunks.push(chunk);
      } else {
        // Fallback for unexpected chunk types
        chunks.push(Buffer.from(String(chunk)));
      }
    });
    req.on("end", () => {
      resolve(Buffer.concat(chunks).toString("utf8"));
    });
    req.on("error", (err: unknown) => {
      reject(err instanceof Error ? err : new Error(String(err)));
    });
  });
}

function sendJson(res: http.ServerResponse, statusCode: number, payload: unknown): void {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

export async function startGateway(): Promise<void> {
  const config = loadConfig();

  const server = http.createServer((req: http.IncomingMessage, res: http.ServerResponse) => {
    (async () => {
      if (!req.url || !req.method) {
        const errorPayload: ErrorResponse = {
          error: "BadRequest",
          message: "Missing URL or method.",
        };
        sendJson(res, 400, errorPayload);
        return;
      }

      if (req.method === "POST" && req.url === "/chat") {
        try {
          const rawBody = await readRequestBody(req);
          let parsed: unknown;
          try {
            parsed = rawBody.length ? JSON.parse(rawBody) : {};
          } catch {
            const errorPayload: ErrorResponse = {
              error: "BadRequest",
              message: "Request body must be valid JSON.",
            };
            sendJson(res, 400, errorPayload);
            return;
          }

          const body = parsed as Partial<ChatRequestBody>;
          if (!body.sessionId || !body.content) {
            const errorPayload: ErrorResponse = {
              error: "BadRequest",
              message: "Expected { sessionId: string, content: string }.",
            };
            sendJson(res, 400, errorPayload);
            return;
          }

          const session = getOrCreateSession(body.sessionId);
          const userMessage: Message = {
            role: "user",
            content: body.content,
            createdAt: new Date(),
          };

          const agentResult = await runAgent({ session }, userMessage);
          saveSession(agentResult.session);

          const responsePayload: ChatSuccessResponse = {
            session: agentResult.session,
            reply: agentResult.reply,
          };

          sendJson(res, 200, responsePayload);
          return;
        } catch (err) {
          console.error("[myclaw] /chat handler error:", err);
          const errorPayload: ErrorResponse = {
            error: "InternalError",
            message: "Unexpected error while handling /chat.",
          };
          sendJson(res, 500, errorPayload);
          return;
        }
      }

      // Fallback for unknown routes
      const errorPayload: ErrorResponse = {
        error: "NotFound",
        message: "Route not found.",
      };
      sendJson(res, 404, errorPayload);
    })().catch((err) => {
      console.error("[myclaw] Request handler fatal error:", err);
      if (!res.headersSent) {
        const errorPayload: ErrorResponse = {
          error: "InternalError",
          message: "Fatal error in request handler.",
        };
        sendJson(res, 500, errorPayload);
      } else {
        res.end();
      }
    });
  });

  await new Promise<void>((resolve) => {
    server.listen(config.port, () => {
      console.log(`[myclaw] Gateway listening on http://127.0.0.1:${config.port}`);
      resolve();
    });
  });
}

