## Phase 1 – OpenClaw 架构总览（DONE）

- **Status**: DONE
- **Date**: 2026-03-09

### 目标

- 理解 OpenClaw 的高层分层架构：
  - Channels → Gateway → Agent/Brain → Tools/Hands → Workspace/Skills。
- 能看着官方仓库顶层目录，判断大致属于哪一层、负责什么逻辑。

### 关键结论

- **Gateway（控制平面）**：统一入口，负责 Connect → Authorize → Dispatch → Broadcast 四步流转。
- **Agent/Brain 层**：管理会话（Session）、多 Agent、调用模型（LLM）。
- **Tools/Hands 层**：执行工具，如 shell、browser、canvas、nodes 等。
- **Workspace & Skills**：本地工作区 + 技能系统，用 Markdown/YAML 定义 Agent 配置和工具。

### 仓库目录与分层对应（简版）

- `src/`：核心 TS 源码（Gateway、会话、工具协议等主要逻辑）。
- `apps/`：客户端应用（macOS app、wizard 等），属于 Channels/UI 的一部分。
- `ui/`：控制面板、WebChat 等 Web UI。
- `.agents/`：内置 Agent 定义与模板。
- `skills/`：内置 Skills 示例与模版。
- `vendor/`：如 `vendor/a2ui`，属于 Tools/Canvas 相关的 vendor 代码。
- `packages/`：目前主要是 `clawdbot` 和 `moltbot`，是兼容性 CLI 壳包，转发到 `openclaw`。

### 当前阶段产出

- 梳理了一张抽象数据流图（User/Channels → Gateway → SessionManager/Agent → Brain/Tools → Workspace）。
- 明确顶层目录与分层的映射关系，为后续 MVP 项目结构设计提供“对照表”。

