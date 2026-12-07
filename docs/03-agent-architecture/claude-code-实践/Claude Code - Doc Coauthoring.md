---
type: entity
status: active
created: 2026-06-18
updated: 2026-06-18
source_count: 0
tags:
  - claude-code
  - doc-coauthoring
  - skill
  - document
  - writing
---

# Claude Code - Doc Coauthoring

## 这是什么

`/doc-coauthoring` 是 Anthropic **官方维护的 [Claude Code](./Claude Code.md) 技能（Skill）**，提供一个**三阶段引导式文档协作编写工作流**。它不是 [Claude Code](./Claude Code.md) 的内置命令，需要通过 `npx skills add anthropics/skills` 安装后使用。

> 💡 **一句话**：你告诉 Claude 想写什么文档 → Claude 先提问对齐背景 → 再分节起草 → 最后用"假读者"挑盲点。全程结构化引导，不是丢给 AI 一次性输出。

## 它解决什么问题

AI 写文档有两个常见翻车场景：

| 问题 | 表现 | doc-coauthoring 怎么解决 |
|------|------|--------------------------|
| **上下文不对齐** | 你说"写个 API 文档"，AI 不知道你给谁看、什么水平 | Phase 1 先提问，把读者、目的、范围都问清楚 |
| **一次性输出质量差** | 甩一个 prompt 等结果，结构松散、漏关键信息 | Phase 2 逐节起草迭代，不是一次性输出 |
| **作者盲区** | 你懂的东西以为读者也懂，跳过了关键前提 | Phase 3 用子 Agent 模拟新读者，专找"看不懂"的地方 |

## 三阶段工作流

```
┌─────────────────────┐     ┌──────────────────────────┐     ┌─────────────────────────┐
│  Phase 1            │     │  Phase 2                 │     │  Phase 3                │
│  上下文收集          │ ──▶ │  优化与结构化              │ ──▶ │  读者测试                 │
│  Context Gathering  │     │  Refinement & Structure  │     │  Reader Testing         │
├─────────────────────┤     ├──────────────────────────┤     ├─────────────────────────┤
│ Claude 主动提问      │     │ 逐节起草                   │     │ 启动子 Agent             │
│ - 文档给谁看？       │     │ 逐节迭代优化               │     │ 模拟完全不懂的新读者       │
│ - 什么技术水平？     │     │ 调整结构                   │     │ 找出盲点和跳过的前提       │
│ - 想达到什么目的？   │     │ 补充细节                   │     │ 标记需要补充说明的地方     │
│ - 有哪些约束？       │     │                            │     │                          │
└─────────────────────┘     └──────────────────────────┘     └─────────────────────────┘
```

### Phase 1：上下文收集（Context Gathering）

Claude 不会直接开始写，而是先**反问你**。典型提问包括：
- 这份文档的**目标读者**是谁？他们的技术水平如何？
- 你希望读者看完后**能做什么**？
- 有没有**格式/长度/风格**约束？
- 有没有可以参考的**现有文档或模板**？

这一步的目的是：**把你脑子里那些"默认大家都知道"的前提挖出来**。

### Phase 2：优化与结构化（Refinement & Structure）

对齐上下文后，Claude 开始**逐节起草**，而不是一次性输出全文。每节写完后：
- 你审阅 → 提出修改意见
- Claude 根据反馈调整
- 重复直到满意，再进入下一节

这种**增量迭代**的方式比"一次性生成 + 手动改"高效得多。

### Phase 3：读者测试（Reader Testing）

这是最特别的一步：Claude 启动一个**子 Agent**，用"完全不懂这个领域的新读者"视角通读全文，专门找：
- **隐含前提**：作者默认读者知道、但实际没解释的概念
- **逻辑跳跃**：从 A 到 C 跳过了 B
- **术语轰炸**：扔了一堆术语但没定义
- **结构混乱**：读者预期的顺序和实际顺序不一致

子 [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 会标记出问题位置并说明原因，你据此修改。

## 适用场景

| 场景 | 为什么适合用 |
|------|-------------|
| 技术文档（API 文档、README） | 读者技术水平差异大，容易有盲区 |
| 提案（Proposal） | 需要说服别人，逻辑必须严密 |
| 技术规范（Spec） | 细节多，容易漏边界情况 |
| 决策记录（Decision doc） | 需要说清"为什么选 A 不选 B" |
| PRD（产品需求文档） | 涉及多方（产品、开发、设计），上下文要对齐 |
| RFC（征求意见文档） | 写出来是给别人审的，读者测试特别有用 |

## 新手先记住什么

- **不是内置命令**，需要先安装：`npx skills add anthropics/skills`
- **三个阶段**，按顺序走：先对齐上下文 → 再逐节写 → 最后用"假读者"挑刺
- 和"甩一个 prompt 让 AI 一次性输出"完全不同——这个工作流是**增量协作**，质量高得多
- 安装后也会一并获得其他 Anthropic 官方技能（如 `code-reviewer`、`mcp-builder` 等）
- 已纳入 [Claude Code 命令参考](./Claude Code 命令参考.md) 的 Skills 章节

## 在这个知识库里的作用

当前知识库**尚未安装**此技能。记录在这里作为：
1. Claude Code Skills 生态的完整拼图——知道有哪些官方技能可用
2. 三阶段文档协作工作流本身是可复用的方法论——即使不用这个 Skill，手动按这三个阶段走也能写出更好的文档

## 相关概念

- [Claude Code 命令参考](./Claude Code 命令参考.md) — Skills 章节已收录此技能
- [Claude Code - 官方插件](./Claude Code - 官方插件.md) — Skills/插件生态总览
- [Claude Code - Subagent](./Claude Code - Subagent.md) — Phase 3 读者测试用到子 [Agent](./../../02-ai-concepts/agent-与工具/Agent.md)

## 相关来源

- [Anthropic 官方 Skills 仓库 ([GitHub](./../../01-basics/git-版本控制/GitHub.md))](https://github.com/anthropics/skills)
- [SkillsMP - doc-coauthoring](https://skillsmp.com/zh/skills/hoang604-get-thing-done-gemini-skills-doc-coauthoring-skill-md)

## 我还没搞懂的点

- 三个阶段的衔接是纯靠 Claude 提示词控制，还是有底层的状态机？
- Phase 3 的"读者测试"子 [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 和普通子 [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 有什么配置差异？
- 能否自定义 Phase 1 的提问清单（比如针对特定文档类型的模板）？
