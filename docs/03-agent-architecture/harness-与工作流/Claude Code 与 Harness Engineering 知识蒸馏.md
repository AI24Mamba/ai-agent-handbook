---
type: synthesis
status: active
created: 2026-05-26
updated: 2026-05-26
source_count: 2
source_files:
  - 01 Raw Sources/Articles/Claude Code 大型代码库最佳实践.md
  - 01 Raw Sources/Articles/Learn Harness Engineering 教程.md
tags:
  - claude-code
  - harness-engineering
  - best-practices
  - ai-agents
---

# Claude Code 与 Harness Engineering 知识蒸馏

## 一句话总结

这两份资料从不同角度讲同一件事：**AI [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 的能力取决于系统设计（[Harness](./../../08-glossary/ai-与-llm-术语.md)），而不是模型大小。** Claude Code 官方博文讲的是"Anthropic 官方推荐的 harness 是什么"，WalkingLabs 课程讲的是"通用 harness 工程方法论是什么"。两者高度互补。

---

## 核心框架：Harness Engineering 全景

### 什么是 Harness

[Harness](./../../08-glossary/ai-与-llm-术语.md)（套件/驾驭系统）是**围绕 AI Agent 搭建的完整运行环境**，包括指令、工具、约束、校验、状态管理。它不是告诉 Agent 更聪明地思考，而是确保 Agent 在一个可控的框架内行动。

> 核心信条：**模型是聪明的，[Harness](./../../08-glossary/ai-与-llm-术语.md) 让它可靠。**

### Harness 的五层系统（WalkingLabs 视角）

| 层 | 是什么 | 包含什么 |
|----|--------|----------|
| ① **指令层** | 告诉 Agent 项目是什么、规则是什么 | `CLAUDE.md` / `AGENTS.md`、项目文档 |
| ② **状态层** | 跨会话追踪进度，防止遗忘 | `claude-progress.md`、`feature_list.json` |
| ③ **验证层** | 确认 [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 的工作真的完成了 | 测试、lint、类型检查（**在 LLM 之外运行**） |
| ④ **范围层** | 限制 Agent 一次只做一个事情 | WIP=1、文件白名单、架构边界 |
| ⑤ **生命周期层** | 会话启动和结束的规范流程 | `init.sh`、环境检查、handoff 笔记 |

### [Claude Code](./../claude-code-实践/Claude Code.md) 的 7 个配置组件（Anthropic 视角）

| 组件 | 对应五层 | 说明 |
|------|----------|------|
| **CLAUDE.md** | 指令层 | 自动读取的上下文文件 |
| **[Hooks](./../claude-code-实践/Claude Code Hooks 参考.md)** | 验证层 + 生命周期层 | stop/pre-compact/pre-tool-use 事件脚本 |
| **Skills** | 指令层 | 特定任务的打包指令 |
| **Plugins** | 指令层 + 工具层 | 打包的 skills + hooks + MCP |
| **LSP** | 工具层 | 符号级代码导航 |
| **[MCP](./../../02-ai-concepts/agent-与工具/MCP.md) Servers** | 工具层 | 连接内部工具和数据 |
| **Subagents** | 所有层 | 隔离的 Claude 实例，独立工作 |

---

## 关键原理

### 原理 1：[Agentic Search](./../../08-glossary/ai-与-llm-术语.md)（代理式搜索）不是 [RAG](./../../02-ai-concepts/检索与知识/RAG.md)

- **[RAG](./../../02-ai-concepts/检索与知识/RAG.md)（检索增强生成）**：先建好索引，搜索时匹配最相关的段落
- **[Agentic Search](./../../08-glossary/ai-与-llm-术语.md)**：AI 自己决定用什么工具搜、搜什么，像人类工程师一样动态探索代码库

这让 Claude Code 始终工作在**实时代码库**上，但代价是它需要明确的起点和清晰的方向。

> **给你的启示**：不要扔给 AI 一个模糊的需求就期望它找到正确的位置。先在 `CLAUDE.md` 里标出关键文件和目录。

### 原理 2：验证必须外部化

> **永远不要让 Agent 给自己批作业。**

验证循环结构：
```
生成 → 约束 → 验证 → 反馈 → 重新生成
```

两种验证类型：
- **确定性验证**：编译检查、测试运行、lint（在 LLM 外部运行，绝对可靠）
- **推理验证**：代码审查、架构合规性检查（可以用另一个 AI 做评估器）

### 原理 3：[Seam](./../../08-glossary/ai-与-llm-术语.md)（接缝）是安全修改的关键

来源于 Michael Feathers 的《Working Effectively with Legacy Code》：

> [Seam](./../../08-glossary/ai-与-llm-术语.md) 是**不修改该代码本身就能改变其行为**的地方。

在 [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 场景中：
- [Harness](./../../08-glossary/ai-与-llm-术语.md) 在代码库中找到稳定的"接缝处"
- [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 在这些位置安全介入
- 减少连锁副作用

**例子**：如果要改一个支付模块的行为，接缝可能是策略模式（Strategy Pattern）的接口、依赖注入点、或配置文件的开关，而不是直接修改支付处理函数内部。

### 原理 4：状态必须外部化，不能依赖 [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 的记忆

[Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 的上下文窗口有限，会话间会"忘记"。所以：
- 用 `feature_list.json` 记录功能完成状态
- 用 `claude-progress.md` 记录每次会话做了什么
- 每个任务有明确的状态机：`pending → in_progress → done/failed`
- 失败 3 次的任务进入死信队列，不无限重试

---

## 实践指南

### 第一阶段：基础 Harness（1-2 小时设置）

在项目根目录放这 4 个文件：

```
AGENTS.md              ← Agent 操作手册（50-200 行，不是百科）
init.sh                ← 安装 + 验证 + 健康检查
feature_list.json      ← 功能清单与进度
claude-progress.md     ← 会话记忆
```

`AGENTS.md` 的关键内容：
- 项目概览和架构图
- 关键目录说明
- 构建/测试/lint 命令
- 编码规范和约定
- **禁止修改的目录/文件**

### 第二阶段：分层 CLAUDE.md（适合大型项目）

```
CLAUDE.md（根目录）
   ├── 项目大局、全局约定
   └── 指向子目录

packages/api/CLAUDE.md
   └── API 的局部规则和约定

packages/web/CLAUDE.md
   └── 前端的局部规则和约定
```

- 子目录初始化：在 `packages/api/` 而不是根目录启动 [Claude Code](./../claude-code-实践/Claude Code.md)
- `.ignore` 文件：排除生成代码、构建产物、node_modules

### 第三阶段：[Hooks](./../claude-code-实践/Claude Code Hooks 参考.md) 自动化（提升效率的关键）

[Hooks](./../claude-code-实践/Claude Code Hooks 参考.md) 是**事件驱动的脚本**，在特定时刻自动触发：

```bash
# stop hook 例子：不让 Agent 修改核心数据库文件
if schema.prisma"; then
    echo "✋ 禁止修改数据库 schema"
    exit 1
fi
```

最有价值的使用方式：**自我进化**——每次会话后，让 Agent 反思是否需要更新 CLAUDE.md。

### 第四阶段：验证循环（确保质量）

```
1. Agent 写代码
2. 自动运行 lint + 类型检查 + 单元测试
3. 如果有 Agent Manager，做 AI 代码审查
4. 通过后再合并
```

### 第五阶段：团队推广（组织层面）

- 先由 **DRI（直接负责人）** 搭建基础配置
- 建立跨职能工作组（工程 + 安全 + 治理）
- 每周 1-2：只读模式（Read, Grep）
- 每月 1-2：小批量写模式 + 启用 checkpoints
- 每月 2-3：CI 建议自动发布到 PR
- 后续：根据指标稳定情况逐步放权

---

## 在团队中推广的分阶段路线

| 阶段 | 时间 | 权限 | 工具 | 检视指标 |
|------|------|------|------|----------|
| **探索** | 第 1-2 周 | 只读 | Read, Grep | 提问质量 |
| **信任** | 第 3-4 周 | 小批量写 | + Edit, checkpoints | PR 大小（5-20 文件） |
| **扩展** | 第 2-3 月 | CI 集成 | + Headless 模式 | 测试通过率 |
| **自治** | 持续 | 按需放权 | + MCP, Subagents | 稳定 4-6 周后提权 |

---

## 常见错误（不要这样做）

| 错误 | 为什么 | 正确做法 |
|------|--------|----------|
| CLAUDE.md 写太长 | 浪费上下文窗口，Agent 找不到重点 | 50-200 行，是路由不是百科 |
| 不给 Agent 起点 | "帮我改进这个项目"太模糊 | 明确说"先看 src/main.py，然后在 ... 里改 ..." |
| 一次性改太多 | 改 50 个文件出问题找不到原因 | 每次 5-20 个文件，可独立验证 |
| 让 [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 自检 | [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 会觉得自己做得完美 | 用外部测试/lint/另一个 AI 验证 |
| 配置写死不改 | 新模型可能被旧规则限制 | 每 3-6 个月回顾配置 |
| 没有状态续传 | 每次新会话 Agent 从头开始 | 用 `claude-progress.md` 记录历史 |

---

## 快速参考：CLAUDE.md / AGENTS.md 模板

```markdown
# 项目名称

## 概述
- 应用类型、核心模块路径
- 主要技术栈和版本

## 关键命令
- 构建：`npm run build`
- 测试：`npm test`
- Lint：`npm run lint`

## 目录结构
- `src/api/` — API 路由
- `src/db/` — 数据库操作
- `src/ui/` — 前端组件

## 规则
- 不要修改 `src/db/schema.prisma`
- 优先使用现有组件库
- 新功能先写测试

## 常用模式
- 添加新 API 路由：参考 `src/api/users.ts`
- 添加新数据库表：参考迁移文件 `db/migrations/`
```

---

## 相关概念

- [harness 术语卡](./../../08-glossary/ai-与-llm-术语.md) — Harness Engineering 核心概念
- [agentic search 术语卡](./../../08-glossary/ai-与-llm-术语.md) — Agentic Search 工作原理
- [seam 术语卡](./../../08-glossary/ai-与-llm-术语.md) — 接缝模型的详细解释
- CLAUDE.md — 项目 [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 手册
- [MCP](./../../02-ai-concepts/agent-与工具/MCP.md) — 模型上下文协议
- [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) — AI [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 基础概念
- [Claude Code Hooks 参考](./../claude-code-实践/Claude Code Hooks 参考.md) — 29 个 Hook 事件详解

## 相关来源

- [Claude Code 大型代码库最佳实践](./../../appendix/Claude Code 大型代码库最佳实践.md)
- [01 Raw Sources/Articles/Learn Harness Engineering 教程](./../../appendix/Learn Harness Engineering 教程.md)

## 我还想继续弄懂的问题

- 小项目（几百行代码）需要 Harness 吗？还是只在大项目有用？
- 怎么判断 Seam（接缝）在哪里？
- [Claude Code 的 Hooks](./../claude-code-实践/Claude Code Hooks 参考.md) 具体怎么写（Stop、PreCompact、PreToolUse）？
- Subagents 的实际使用场景是什么？
