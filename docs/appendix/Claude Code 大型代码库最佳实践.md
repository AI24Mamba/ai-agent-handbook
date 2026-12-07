---
type: source
status: active
created: 2026-05-26
updated: 2026-05-26
source_files: []
tags:
  - claude-code
  - best-practices
  - large-codebase
  - harness
---

# Claude Code 大型代码库最佳实践

## 这份资料在讲什么

Anthropic 官方在 2026 年 5 月发布的博文。核心论点：**Claude Code 在大型代码库中的表现，更多取决于你为它搭建的 [harness（套件/系统）](./../08-glossary/ai-与-llm-术语.md)，而不是模型本身**。文章详细介绍了 Claude Code 的内部工作原理、7 个配置组件、3 个配置模式，以及如何分阶段在团队中推广。

## 关键要点

### 核心原理：Agentic Search（代理式搜索）vs RAG

- Claude Code **不使用**传统的向量索引/嵌入（[RAG](./../02-ai-concepts/检索与知识/RAG.md)）
- 它像人类工程师一样浏览代码：用 `glob`、`grep`、读文件、追踪引用
- 优势：始终从**实时代码库**出发，没有过时的索引，不需要维护嵌入管道
- 代价：需要足够的初始上下文才知道从哪开始找。模糊的查询在上亿行代码库里会撞上下文窗口上限

### Harness 的 7 个组件（按构建顺序）

| 组件 | 作用 | 加载时机 |
|------|------|----------|
| **CLAUDE.md** | 会话启动时自动读取的上下文文件 | 每次会话 |
| **[Hooks](./../03-agent-architecture/claude-code-实践/Claude Code Hooks 参考.md)** | 关键事件（stop/start）时触发的脚本 | 事件触发 |
| **Skills** | 特定任务类型的打包指令 | 按需调用 |
| **Plugins** | 打包的 Skills + Hooks + MCP 配置 | 始终可用 |
| **LSP** | 语言服务器协议，符号级导航 | 始终可用 |
| **MCP Servers** | 连接内部工具/数据 | 始终可用 |
| **Subagents** | 独立的 Claude 实例，用于探索 vs 编辑分离 | 按需调用 |

### 三个配置模式

**模式 1：让代码库在大规模下可导航**
- CLAUDE.md 保持精简和分层（根目录 = 大局，子目录 = 局部约定）
- 在子目录中初始化，而不是总在仓库根目录
- 每个子目录限定 test/lint 命令范围
- 用 `.ignore` 排除生成文件和构建产物
- 当目录结构不够直观时，建立 CODEMAP.md
- 运行 LSP 服务器做符号级搜索

**模式 2：主动维护 CLAUDE.md**
- 为旧模型写的规则，可能会限制新模型
- 每 3-6 个月安排一次配置回顾
- 重大模型更新后立即审查

**模式 3：分配维护和推广的负责人**
- 先投入基础配置基础设施，再开放广泛访问
- 新兴角色：**Agent Manager**（混合 PM/工程师）
- 最低要求：一个 **DRI**（直接负责人）掌管配置
- 建立跨职能工作组（工程 + 安全 + 治理）

## 用人话解释

想象你带了一个新同事（Claude Code）加入团队。它很聪明，但完全不熟悉你们的代码库。如果你给它一份清晰的"团队手册"（CLAUDE.md）、教会它用哪些工具（grep、LSP）、告诉它哪些文件不能碰（hooks）、分配合适的任务（skills），它就能高效工作。如果你什么都不做，直接把它丢进几百万行的代码库里说"帮我改个东西"，它会迷失方向。

## 重要术语

- **[Agentic Search](./../08-glossary/ai-与-llm-术语.md)（代理式搜索）**：AI 自己决定搜什么、怎么搜，而不是靠预先建好的索引
- **[Harness](./../08-glossary/ai-与-llm-术语.md)（套件/系统）**：围绕 AI 搭建的控制系统，包括指令、工具、约束、校验
- **Hooks（钩子）**：在特定事件（如生成代码前、报错时）自动触发的脚本
- **LSP（Language Server Protocol，语言服务器协议）**：为编辑器提供代码补全、跳转定义、查找引用等功能的标准协议
- **DRI（Directly Responsible Individual，直接负责人）**：对某件事负全责的单一责任人

## 值得记住的例子或数据

- 一个团队通过添加 AGENTS.md（类似 CLAUDE.md）到 FastAPI 项目中，成功率从 0% 提升到 100%，上下文效率提升约 60%
- 一个 TypeScript + React 项目加入完整 harness 后，成功率从 20% 提升到 100%（模型从未更换）
- LSP 是**回报率最高的投资**，尤其是对多语言代码库（C/C++/Java）

## 相关工具或对象

- [Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md)
- CLAUDE.md
- [MCP](./../02-ai-concepts/agent-与工具/MCP.md)
- LSP

## 相关来源

- 原文：[How Claude Code works in large codebases](https://claude.com/blog/how-claude-code-works-in-large-codebases-best-practices-and-where-to-start)
- 配套演示仓库：[helpline by coleam00](https://github.com/coleam00/helpline)

## 我目前还没懂的地方

- LSP 在实际项目中怎么搭建和配置
- Skills 和 Plugins 的具体编写方式
- Subagents 的实际使用场景和效果

## 相关页面

- [02 Wiki/Syntheses/Claude Code 与 Harness Engineering 知识蒸馏](./../03-agent-architecture/harness-与工作流/Claude Code 与 Harness Engineering 知识蒸馏.md)
- [harness 术语卡](./../08-glossary/ai-与-llm-术语.md)
- [agentic search 术语卡](./../08-glossary/ai-与-llm-术语.md)
- [Claude Code Hooks 参考](./../03-agent-architecture/claude-code-实践/Claude Code Hooks 参考.md)
