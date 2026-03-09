## Phase 2 – MVP 项目骨架搭建（DONE）

- **Status**: DONE
- **Date**: 2026-03-09

### 目标

- 在本地新项目中，搭建一个尽量对齐 OpenClaw 架构的最小骨架：
  - 有清晰的 Gateway / Agent / Channels / Model / Tools / Workspace 分层。
  - 先不实现真实聊天逻辑，只保证进程能启动、HTTP 网关存在。

### 已完成的工作

- **项目初始化**
  - 创建 `package.json`：ESM 项目，脚本包括：
    - `build`: `tsc -p tsconfig.json`
    - `start:gateway`: `node dist/index.js`
  - 创建 `tsconfig.json`：
    - `target: ES2022`, `module: ESNext`, `rootDir: src`, `outDir: dist`, `strict: true` 等。

- **入口与 Gateway 骨架**
  - `src/index.ts`：
    - 导入并调用 `startGateway()`，作为整个进程入口。
  - `src/gateway/server.ts`：
    - 使用 Node `http` 创建本地 HTTP 网关。
    - 监听端口来自 `src/config/index.ts`（默认 18789，可通过 `MYCLAW_PORT` 覆盖）。
    - 暂时只暴露 `POST /chat` 路由，返回 `501 NotImplemented` 作为占位。

- **配置与类型**
  - `src/config/index.ts`：
    - `loadConfig()` 目前只负责加载端口配置，后续会扩展模型等参数。
  - `src/types/index.ts`：
    - 定义 `MessageRole`, `Message`, `Session` 等基础会话类型。

- **Agent 占位实现**
  - `src/agent/index.ts`：
    - 定义 `AgentContext`, `AgentReply`。
    - 提供 `runAgent()` 的 MVP 版本：简单 echo 用户输入，并更新 Session（仅作为后续接 LLM 的骨架）。

- **与官方架构对齐的空层目录（仅说明，不含实现）**
  - `src/channels/cli/README.md`：说明这里将来实现 CLI 通道（`myclaw gateway` / `myclaw chat`）。
  - `src/model/README.md`：说明这里是 Brain/Model 层，将来提供统一 `generate()` 接口。
  - `src/tools/README.md`：说明这里对应 Tools/Hands 层，将来可添加如 `shell.run` 等工具。
  - `src/workspace/README.md`：说明这里对应 Workspace 概念，将来负责加载 Agent 配置和轻量持久化。

### 阶段小结

- 现在可以：
  - `tsc` 构建项目；
  - 运行 `node dist/index.js` 启动一个简易 Gateway 进程；
  - 通过 `POST /chat` 获得 `501 NotImplemented` 响应，证明骨架已起。
- 这一阶段只解决了“结构”和“进程”问题，尚未接入 SessionStore、Agent 调用和真实模型。

