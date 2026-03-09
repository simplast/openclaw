## MyClaw 学习项目总纲

**目标**：本仓库是一个对标 [openclaw/openclaw](https://github.com/openclaw/openclaw) 的学习型 MVP 项目，用更小的实现来理解其架构与设计。当查看官方源码时，希望能回答清楚：  
- 每段代码属于哪一层（Gateway / Agent / Model / Tools / Workspace / Channels / UI）；  
- 它负责什么逻辑；  
- 为什么需要它、在整体中的作用是什么。

### 当前总体结构

- `src/`
  - `gateway/`：本地 Gateway 进程（控制平面）的实现入口，目前只有 HTTP + `/chat` 占位路由。
  - `agent/`：Agent 运行时骨架，当前是一个简单 echo agent，将来会接入真实 LLM。
  - `channels/cli/`：CLI 通道目录，目前仅有 README 说明，将来提供 `myclaw gateway` / `myclaw chat` 等命令。
  - `model/`：模型（Brain）层目录，占位，用于后续对接 OpenAI/Anthropic/本地模型等。
  - `tools/`：Tools/Hands 层目录，占位，对应 OpenClaw 的 shell/browser/nodes 等工具。
  - `workspace/`：Workspace 层目录，占位，对应 OpenClaw 的 `~/.openclaw/workspace` 概念。
  - `config/`：配置加载与默认值（当前只包含端口配置）。
  - `types/`：核心共享类型定义（当前有 Message/Session 等）。
- `docs/plans/`
  - `phase-1-architecture-overview.md`：Phase 1，梳理官方 OpenClaw 的架构分层与仓库目录映射（Status: DONE）。
  - `phase-2-mvp-skeleton.md`：Phase 2，搭建本仓库的 MVP 项目骨架，对齐官方架构（Status: DONE）。

### 学习方式与节奏

- 采用 **渐进式 Phase 机制**：
  - 每个阶段先在 `docs/plans/phase-N-*.md` 中写清楚目标、范围和步骤；
  - 阶段完成后将 Status 标记为 DONE，再进入下一阶段；
  - 一次只推进一个阶段，避免在结构尚未理解清楚时叠加太多功能。
- 本项目优先保证：
  - 架构与官方概念对齐（分层清晰、目录可映射）；  
  - 每一步都可被人类阅读和复盘（通过 plans 与简洁实现）；  
  - 功能可以延后、结构尽量提前确定。

### 给后续接手的 AI 助手的说明

- **请优先阅读**：
  1. 本文件 `AGENTS.md`（了解整体背景与约定）；  
  2. `docs/plans/` 下最近的 Phase 文档（了解当前进度与下一步目标）；  
  3. `src/` 目录结构及各子目录 README（了解层次职责）。
- **协作原则**：
  - 尊重已制定的 Phase 计划：不要跨阶段一次性实现过多功能；  
  - 修改或新增功能前，先更新/新增对应的 `docs/plans/phase-N-*.md` 说明；  
  - 变更时保持与 OpenClaw 官方架构的术语与概念对齐，以便对照学习。

