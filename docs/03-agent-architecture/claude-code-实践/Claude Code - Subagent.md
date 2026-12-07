---
type: entity
status: active
created: 2026-05-25
updated: 2026-05-25
source_count: 1
tags:
  - entity
  - tool
  - agent
  - subagent
---

# Claude Code - Subagent 系统

## 什么是 Subagent

Subagent 是运行在**独立上下文窗口**里的专属助手。它有自己的 system prompt、自己的工具权限、自己的模型配置。

**工作方式**：主 Claude 把一项任务委托给 Subagent → Subagent 在自己的上下文里独立完成 → 只把**结果摘要**返回给主对话。

**核心价值**：主对话的上下文窗口不会因为探索性工作膨胀。搜索代码库、分析日志这类工作产生大量中间数据，让 Subagent 吃掉这些数据，主对话保持干净。

## 五个核心价值

| 价值 | 说明 |
|---|---|
| 保护上下文 | 搜索/分析产生大量中间数据，Subagent 自己消化，不污染主对话 |
| 约束权限 | 只读 Subagent 不会误改文件；审计类 Agent 不需要执行权限 |
| 配置可复用 | 一次定义，在所有项目里都能自动触发 |
| 模型路由控成本 | 简单搜索用 Haiku（便宜），复杂推理用 Sonnet（精准） |
| 专业化行为 | 给特定领域写专注的 system prompt，比通用 Claude 更精准 |

## 内置 Subagent

Claude Code 开箱即带三个内置 Subagent，不需要配置，自动触发：

| 名称 | 模型 | 权限 | 用途 | 触发粒度 |
|---|---|---|---|---|
| **Explore** | Haiku | 只读 | 代码库搜索、文件发现、结构分析 | quick / medium / very thorough |
| **Plan** | 继承主对话 | 只读 | Plan Mode 下收集上下文 | — |
| **General-purpose** | 继承主对话 | 全工具 | 复杂多步骤任务（探索+修改） | — |

此外还有两个幕后 Agent：
- **claude-code-guide**（Haiku）— 回答 [Claude Code](./Claude Code.md) 本身的功能问题
- **statusline-setup**（Sonnet）— 配置状态栏时启动

平时感知不到它们的存在。

## 自定义 Subagent

本质是一个 **Markdown 文件**，放在：
- `~/.claude/agents/`（个人级，所有项目生效）
- `.claude/agents/`（项目级，只在这个仓库生效）

### 文件格式

```markdown
---
name: code-reviewer
description: 当需要代码审查、发现潜在 bug、检查代码规范时使用。
model: claude-sonnet-4-5
tools: read
---
你是一个严格的代码审查专家。审查时关注：
1）潜在的 bug 和边界条件
2）性能问题
3）违反代码规范的写法

每个问题需说明：当前代码 → 问题原因 → 改进建议
```

### 关键字段

- **`description`** — 最重要。Claude 根据它决定什么时候自动触发。写得越清晰准确，触发越精准
- **`model`** — 指定使用哪个模型（可控制成本）
- **`tools`** — 权限控制（只读 `read`，或全工具 `all`）

### 创建方式

在 [Claude Code](./Claude Code.md) 里运行 `/agents` → 进入 Library → Create new agent，让 Claude 根据你的描述自动生成 identifier、description 和 system prompt。

## 三种使用模式

1. **自动委托（最常见）** — 什么都不做，Claude 根据任务匹配 Subagent 的 `description` 自动触发。你只看到 Claude 说"我派了一个 Agent 去做这件事"

2. **显式调用** — 在对话里 `@名字` 直接指定：
   ```
   @code-reviewer 请审查 src/auth/ 目录下的所有文件
   ```

3. **Fork 当前对话** — 输入 `/fork` 把当前主对话的上下文 fork 成一个 Subagent，在 fork 里做实验性操作，不影响主线。适合"我想试一种不确定的方案，但不想污染主对话"的场景

## 典型任务链

一个完整的工程实践流程：

```
1. Explore（Haiku, 只读, 快）
   → 搜索相关代码在哪

2. Plan（只读, 安全）
   → 制定修改方案

3. General-purpose（全工具）
   → 实际写代码

4. @code-reviewer（只读, Sonnet）
   → 提交前代码审查
```

整个过程主对话的上下文里只有最终产出，不会被搜索结果、日志、中间文件污染。

## 相关页面

- [Claude Code](./Claude Code.md)
- [Claude Code - 架构体系](./Claude Code - 架构体系.md)
- [Claude Code - 命令速查](./Claude Code - 命令速查.md)

## 相关来源

- claude-code-subagent
