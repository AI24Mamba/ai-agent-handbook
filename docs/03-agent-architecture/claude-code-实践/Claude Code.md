---
type: entity
status: active
created: 2026-05-03
updated: 2026-09-12
source_count: 4
tags:
  - entity
  - tool
  - agent
---

# Claude Code

## 这是什么

Claude Code 是一种面向代码工作的 AI agent 工具。

## 它解决什么问题

它帮助用户：

- 阅读代码库
- 修改代码
- 运行命令
- 分析报错
- 按任务完成开发工作

## 新手先记住什么

- 它不是普通聊天框，而是更接近"会动手的 AI 助手"
- 它的价值不只是解释，还包括执行和修改
- 你和这类工具协作时，知识库会变得很重要，因为它能帮 agent 更快理解上下文

## 在这个知识库里的作用

你未来很可能会把这类 agent 当成学习伙伴和开发助手，所以理解它能帮助你理解 AI coding workflow。

## Agentic Search（代码导航方式）

Claude Code 不靠 RAG（向量检索）导航代码库。传统 AI 编码工具把整个代码库向量化，查询时检索相关块——但嵌入管道跟不上活跃团队的提交速度。

Claude Code 的做法更像一个工程师：直接遍历文件系统、读文件、用 grep 精准定位、顺着引用跳转。没有需要维护的集中索引，每次面对的都是最新代码。代价是**需要足够的起始上下文**才知道去哪找。

## 深度阅读

Claude Code 的能力由围绕模型的"工具生态"决定，以下是分类整理后的深入文档：

| 主题                         | 说明                                               |
| -------------------------- | ------------------------------------------------ |
| [Claude Code - 架构体系](./Claude Code - 架构体系.md)     | Harness 7 个扩展点、Thin Harness Fat Skills 模式、浏览器自动化 |
| [Claude Code - Subagent](./Claude Code - Subagent.md) | Subagent 系统：内置/自定义/使用模式/任务链                      |
| [Claude Code - 命令速查](./Claude Code - 命令速查.md)     | 所有 `/` 斜杠命令速查表（70+ 条）                            |
| [Claude Code - 官方插件](./Claude Code - 官方插件.md)     | 官方 & 社区实用插件清单，含安装说明和推荐顺序                         |
| [Claude Code - 实战技巧](./Claude Code - 实战技巧.md)     | 代码库导航、CLAUDE.md 管理、组织最佳实践                        |
| [Ultracode 术语卡](./../../08-glossary/ai-协作与提示词术语.md)          | 多智能体编排增强模式——并行审查、对抗性验证、不限 Token                  |

## Harness 架构速览

Claude Code 的 7 个扩展点，从高到低：

1. **CLAUDE.md** — 自动加载的全局/局部上下文文件
2. **Hooks** — 关键节点触发的脚本（自愈循环）
3. **Skills** — 按需加载的专项能力包
4. **Plugins** — Skills + Hooks + MCP 打包成可安装包
5. **LSP 集成** — IDE 级代码导航
6. **MCP Servers** — 连接内部工具/数据源/API
7. **Subagents** — 独立上下文窗口，拆分探索与编辑

> 详见 [Claude Code - 架构体系](./Claude Code - 架构体系.md)

## 常用命令速查

| 场景 | 命令 |
|---|---|
| 清空对话 | `/clear` |
| 压缩上下文 | `/compact` |
| 计划模式 | `/plan` |
| 初始化项目 | `/init` |
| 管理插件 | `/plugin` |
| 管理 Subagent | `/agents` |
| 管理 MCP | `/mcp` |
| 查看用量 | `/cost`, `/usage` |
| 切换模型 | `/model` |
| 分支实验 | `/branch` 或 `/fork` |

> 完整 70+ 条命令见 [Claude Code - 命令速查](./Claude Code - 命令速查.md)

## 更新与诊断命令（终端里直接敲）

这些不是 `/` 斜杠命令，而是在终端（[命令行（command line）](./../../01-basics/命令行与文件系统/命令行（command line）.md)）里直接运行的 shell 命令：

| 场景 | 命令 |
|---|---|
| 查版本号 | `claude --version` |
| 更新到最新版 | `claude update` |
| 检查环境是否正常 | `claude doctor` |
| npm 方式重装/更新 | `npm install -g @anthropic-ai/claude-code@latest` |

> `claude update` 最省事，会自动检测并更新到最新版；如果提示没有这个子命令，说明版本较旧，用 npm 那条重装即可。

## 相关概念

- [Agent](./../../02-ai-concepts/agent-与工具/Agent.md)
- [MCP](./../../02-ai-concepts/agent-与工具/MCP.md)
- [MCP 术语卡](./../../08-glossary/ai-与-llm-术语.md)
- [Prompt](./../../02-ai-concepts/llm-基础/Prompt.md)

## 相关来源

- claude-code-large-codebases-best-practices
- thin-harness-fat-skills-garry-tan
- browserbase-12-skills
- claude-code-subagent

## 我还没搞懂的点

- Claude Code、[OpenCode](./../../07-tools/OpenCode.md)、Cursor 这类工具的边界和差异是什么？（📝 [OpenCode](./../../07-tools/OpenCode.md) 功能已沉淀为 [OpenCode](./../../07-tools/OpenCode.md)，但三者系统性对比尚缺）
- 如何搭建自己的 skill 文件体系？
