## Phase 3 – HTTP /chat + Session + Agent + 最小 CLI

- **Status**: DONE
- **Date**: 2026-03-09

### 目标

- 让 MVP Gateway 的 `POST /chat` 路由真正可用：
  - 接收结构化 JSON 请求：`{ sessionId: string; content: string }`；
  - 在内存中维护会话历史（SessionStore）；
  - 调用现有的 echo `runAgent`，返回结构化 JSON 响应：`{ session, reply }`。
- 同时提供一个**最小 CLI 命令**（通过 npm script 调用），简化使用：
  - 在终端中输入一段文本，发送到本地 Gateway 的 `/chat`，打印 agent 回复。

### 范围与非目标

- **本阶段包含**：
  - 定义 HTTP 请求/响应的 TypeScript 类型。
  - 实现内存级 SessionStore（Map<string, Session>）。
  - 在 `src/gateway/server.ts` 中：
    - 解析 JSON 请求体；
    - 调用 SessionStore + `runAgent`；
    - 返回 JSON 响应，并处理基础错误码（400/500）。
  - 在 `src/channels/cli/` 下实现一个最小 CLI：
    - 从命令行参数读取 `--session`（默认 `main`）；
    - 从 stdin 读取一段文本作为用户输入；
    - 通过 HTTP 调用 `/chat` 并打印回复。
  - 在 `package.json` 增加相应 npm script（例如 `"chat": "node dist/channels/cli/chat.js"`）。
- **本阶段不做**：
  - 不引入任何真实 LLM 调用（仍使用 echo Agent）。
  - 不实现 WebSocket 协议、流式响应或多渠道集成。
  - 不持久化 Session 到磁盘（仅内存）。

### 验收标准（Done 的定义）

- 启动 Gateway（`npm run build && npm run start:gateway`）后：
  - 使用 `curl` 调用：
    - `curl -X POST http://127.0.0.1:18789/chat -H "Content-Type: application/json" -d '{"sessionId":"main","content":"hello"}'`
    - 能获得 HTTP 200，响应为 JSON，包含 `session` 与 `reply` 字段，`reply.content` 为 echo 文本。
  - 再次对同一 `sessionId` 调用 `/chat`：
    - 返回的 `session.messages` 长度增加（包含历史与新消息）。
- 使用最小 CLI（在 Gateway 运行的前提下）：
  - `npm run chat -- --session main`，在 stdin 输入一句话回车；
  - 程序结束前在终端打印出 agent 的回复文本。

