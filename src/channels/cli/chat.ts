import { loadConfig } from "../../config/index.js";
import type { ChatRequestBody, ChatSuccessResponse, ErrorResponse } from "../../types/index.js";

function parseSessionId(argv: string[]): string {
  const args = argv.slice(2);
  const idx = args.indexOf("--session");
  if (idx >= 0 && args[idx + 1]) {
    return args[idx + 1]!;
  }
  return "main";
}

async function readStdin(): Promise<string> {
  const chunks: Buffer[] = [];

  return await new Promise<string>((resolve, reject) => {
    process.stdin.on("data", (chunk: unknown) => {
      if (typeof chunk === "string") {
        chunks.push(Buffer.from(chunk));
      } else if (Buffer.isBuffer(chunk)) {
        chunks.push(chunk);
      } else {
        chunks.push(Buffer.from(String(chunk)));
      }
    });
    process.stdin.on("end", () => {
      resolve(Buffer.concat(chunks).toString("utf8"));
    });
    process.stdin.on("error", (err: unknown) => {
      reject(err instanceof Error ? err : new Error(String(err)));
    });
  });
}

async function main() {
  const config = loadConfig();
  const sessionId = parseSessionId(process.argv);

  const input = (await readStdin()).trim();
  if (!input) {
    console.error("[myclaw] No input provided on stdin.");
    process.exit(1);
  }

  const body: ChatRequestBody = {
    sessionId,
    content: input,
  };

  const response = await fetch(`http://127.0.0.1:${config.port}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const json = (await response.json()) as ChatSuccessResponse | ErrorResponse;

  if (!response.ok || "error" in json) {
    const errPayload = json as ErrorResponse;
    console.error(
      `[myclaw] Chat request failed (${response.status}): ${errPayload.error} - ${errPayload.message}`,
    );
    process.exit(1);
  }

  const data = json as ChatSuccessResponse;
  // 仅输出回复内容，保持 CLI 使用体验简单清晰
  console.log(data.reply.content);
}

main().catch((err) => {
  console.error("[myclaw] CLI fatal error:", err);
  process.exit(1);
});

