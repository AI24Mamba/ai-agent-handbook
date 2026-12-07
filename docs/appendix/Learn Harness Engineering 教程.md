---
type: source
status: active
created: 2026-05-26
updated: 2026-05-26
source_files: []
tags:
  - harness-engineering
  - ai-agents
  - course
  - walkinglabs
---

# Learn Harness Engineering 教程

## 这份资料在讲什么

WalkingLabs 制作的 Harness Engineering 项目制课程（4000+ GitHub Stars）。核心观点：**模型很聪明，但 harness 让它可靠**。课程包含 12 节理论课 + 6 个动手项目 + 1 个最终项目（构建 Electron 个人知识库应用），配有中文和英文双语资源。

## 关键要点

### 什么是 Harness Engineering

- 它是**围绕 AI Agent 设计整个运行环境**的实践
- 核心信念：不要试图让 Agent 更聪明（那是模型的事），而是让 Agent 在正确的[约束](./../08-glossary/ai-与-llm-术语.md)下工作
- 一个数据点：配置好的 Agent 花 $200/6 小时构建了一个可玩的游戏；没有 harness 的同样模型花了 $9/20 分钟，生成的是垃圾

### Harness 的 5 个子系统

| # | 子系统 | 目的 | 实现文件 |
|---|--------|------|----------|
| 1 | **Instructions（指令）** | 告诉 Agent 做什么、按什么顺序做 | `AGENTS.md`, `CLAUDE.md`, `docs/` |
| 2 | **State（状态）** | 跨会话追踪进度 | `claude-progress.md`, `feature_list.json` |
| 3 | **Verification（验证）** | 测试、lint、类型检查——Agent 不能自己宣布胜利 | 各类测试文件 |
| 4 | **Scope（范围）** | 一次只做一个功能（WIP=1），防止超范围修改 | `feature_list.json` |
| 5 | **Session Lifecycle（会话生命周期）** | 启动时初始化，结束时清理 | `init.sh`, handoff notes |

### 最小 Harness 套件（4 个文件）

```
项目根目录/
├── AGENTS.md              ← Agent 的操作手册（50-200 行，路由文件）
├── init.sh                ← 安装 + 验证 + 健康检查
├── feature_list.json      ← 功能列表与完成状态
├── claude-progress.md     ← 会话记忆
```

### [Seam Model](./../08-glossary/ai-与-llm-术语.md)（接缝模型）

来源于 Michael Feathers 的《Working Effectively with Legacy Code》：

> **Seam（接缝）**：程序中可以在不修改该位置的情况下改变行为的地方。

在 Harness Engineering 中：
- Harness 识别出代码库中的**稳定接缝**
- Agent 在这些接缝处安全地引入新功能
- 减少连锁副作用和意外修改

### 验证循环：生成器 vs 评估器

核心原则：**永远不要让 Agent 给自己批作业。**

```
1. Generate（生成）→ 2. Constrain（约束）→ 3. Verify（验证）→ 4. Feedback（反馈）→ 5. Regenerate（重新生成）
```

- 一个独立的 AI（评估器）检查生成器的输出
- 确定性检查（编译通过？测试通过？）在 LLM 之外运行
- 推理检查（代码架构是否违规？范围是否扩大？）由 AI 完成

### 状态管理

| 概念 | 说明 |
|------|------|
| **状态机** | 每个任务：`pending → in_progress → done/failed` |
| **幂等守卫** | "完成了就是完成了"——防止重复执行 |
| **DAG（有向无环图）** | 任务 B 必须在任务 A 完成之后才能开始 |
| **死信队列** | 失败 3 次的任务进入死信队列，不会无限重试 |

### 4 块提示模板

```
1. 角色与约束 → "你是一个 Harness-Aware 工程师。不重构未接触的代码。"
2. Harness 规则 → 重试策略、任务状态等确定性规则
3. 任务格式 → 任务 ID、预期终态、涉及文件、明确的不涉及范围
4. 响应结构 → [PLAN] → [CHANGES] → [VERIFICATION]
```

## 用人话解释

Harness Engineering 就是给 AI 程序员设计"工作规范"。就像给实习生安排工作时，你不会只扔给他一个仓库地址说"改进它"，而是会告诉他：
1. 先看哪几个文件（指令）
2. 做到什么程度算完成（验证）
3. 一次只能改一个地方（范围）
4. 每天写工作日志（状态/会话）

Harness 就是把这个流程系统化、文件化。

## 重要术语

- **[Harness](./../08-glossary/ai-与-llm-术语.md)（套件/驾驭系统）**：围绕 AI Agent 搭建的控制系统
- **[Seam](./../08-glossary/ai-与-llm-术语.md)（接缝）**：代码中可以安全介入而不破坏其他部分的位置
- **AGENTS.md**：类似 CLAUDE.md，让 Agent 知道项目结构、规则、工作流
- **Dead Letter Queue（死信队列）**：多次失败后的任务归宿，防止无限重试
- **DAG（Directed Acyclic Graph，有向无环图）**：任务的依赖关系图，确保执行顺序

## 值得记住的例子或数据

- 配置了完整 harness 的 FastAPI 项目：成功率 0% → 100%
- TypeScript + React 项目：成功率 20% → 100%（模型没换，只加了 harness）
- 好用的 Agent 花 $200/6 小时做出可玩游戏；没 harness 的同一模型花 $9/20 分钟做出垃圾

## 相关工具或对象

- [Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md)
- AGENTS.md
- CLAUDE.md
- [harness 术语卡](./../08-glossary/ai-与-llm-术语.md)
- [seam 术语卡](./../08-glossary/ai-与-llm-术语.md)

## 相关来源

- 课程地址：[learn-harness-engineering](https://walkinglabs.github.io/learn-harness-engineering/zh/)
- GitHub：[walkinglabs/learn-harness-engineering](https://github.com/walkinglabs/learn-harness-engineering)
- 资源列表：[awesome-harness-engineering](https://github.com/walkinglabs/awesome-harness-engineering)

## 我目前还没懂的地方

- feature_list.json 和 claude-progress.md 的具体格式
- 怎么在实际项目中搭建验证循环
- Seam 接缝如何具体识别和利用

## 相关页面

- [02 Wiki/Syntheses/Claude Code 与 Harness Engineering 知识蒸馏](./../03-agent-architecture/harness-与工作流/Claude Code 与 Harness Engineering 知识蒸馏.md)
- [harness 术语卡](./../08-glossary/ai-与-llm-术语.md)
- [seam 术语卡](./../08-glossary/ai-与-llm-术语.md)
- [agentic search 术语卡](./../08-glossary/ai-与-llm-术语.md)
- [Claude Code Hooks 参考](./../03-agent-architecture/claude-code-实践/Claude Code Hooks 参考.md)
