---
type: entity
status: active
created: 2026-06-13
updated: 2026-06-13
source_count: 0
tags:
  - claude-code
  - command
  - tutorial
  - learning
---

# Claude Code - Powerup 交互式教程

## 这是什么

`/powerup` 是 Claude Code **v2.1.90**（2026 年 4 月）引入的**内置交互式教程系统**，直接在终端内运行，无需打开浏览器或观看视频。

它像玩游戏一样把 [Claude Code](./Claude Code.md) 的核心功能拆成 **10 个关卡（Power-ups）**，每个关卡是一个不到 2 分钟的互动课程——有动画演示，有实操提示，让你边学边练。

## 为什么需要它

Claude Code 最大的学习门槛是**功能太多、入口太散**——光是内置斜杠命令就有 50+ 个，新手不知道从哪开始。

`/powerup` 解决的就是这个问题：

- **零门槛启动**：不需要翻文档，在终端里输入 `/powerup` 就能开始
- **肌肉记忆**：你亲手执行命令并看到实时效果，不是看视频
- **渐进解锁**：10 个关卡像游戏一样循序渐进，进度跨会话保存
- **发现隐藏功能**：即使是老用户也常发现之前没注意到的功能

## 10 个 Power-up 关卡

| #   | 关卡主题                                   | 涉及的命令/概念                                                          |
| --- | -------------------------------------- | ----------------------------------------------------------------- |
| 1   | 与代码库对话（Talk to your codebase）          | `@files`、行引用                                                      |
| 2   | 用模式引导 AI（Steer with modes）             | Shift+Tab、plan 模式、auto 模式                                         |
| 3   | 撤销一切（Undo anything）                    | `/rewind`、按 Esc 两次                                                |
| 4   | 后台运行（Run in the background）            | `命令末尾加 &`、`/tasks`、后台通知                                           |
| 5   | 教 Claude 你的规则（Teach Claude your rules） | `CLAUDE.md`、`/memory`                                             |
| 6   | 用工具扩展能力（Extend with tools）             | MCP、`/mcp`                                                        |
| 7   | 自动化工作流（Automate your workflow）         | Skills、Hooks、`/install-github-app`（装 GitHub App 让 Claude 自动审查 PR） |
| 8   | 让自己多出来（Multiply yourself）              | Subagent、`/agents`                                                |
| 9   | 随时随地编码（Code from anywhere）             | `/remote-control`、`/teleport`                                     |
| 10  | 调节模型参数（Dial the model）                 | `/model`、`/effort`                                                |

## 怎么用

```bash
# 1. 检查版本（需要 v2.1.90+）
claude --version

# 2. 如果版本不够，更新
npm update -g @anthropic-ai/claude-code

# 3. 在 Claude Code 会话中输入
/powerup
```

然后用**方向键**选择关卡，**回车**打开，**Esc** 关闭。进度自动保存，下次继续。

## 新手先记住什么

- `/powerup` 是**内置的、免费的、终端里的**教程——不是外部网站
- 全部学完大概 **20-30 分钟**，就能掌握 [Claude Code](./Claude Code.md) 80% 的日常功能
- 进度是**跨会话保存**的，学一半关掉下次回来继续
- 可以推荐给新队友作为**上手指南**，比写文档更直观

## 相关概念

- [Claude Code - 命令速查](./Claude Code - 命令速查.md) — 快速查阅所有命令（含 `/install-github-app`）
- [Claude Code](./Claude Code.md) — [Claude Code](./Claude Code.md) 概览
- [Claude Code - Subagent](./Claude Code - Subagent.md) — 第 8 关的 Subagent 详解
- [Claude Code Hooks 参考](./Claude Code Hooks 参考.md) — 第 7 关的 Hooks 详解

## 相关来源

- [Claude Code Docs - What's New W14 2026](https://code.claude.com/docs/en/whats-new/2026-w14)
- [Claude Code's /powerup Command - Dev.to](https://dev.to/gentic_news/claude-codes-powerup-command-39j0)

## 我还没搞懂的点

- 每个关卡的详细教学内容（目前只知主题，不知具体演示内容）
