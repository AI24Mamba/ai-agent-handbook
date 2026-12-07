---
type: entity
status: active
created: 2026-05-25
updated: 2026-06-04
source_count: 0
tags:
  - entity
  - tool
  - agent
  - plugin
---

# Claude Code - 官方插件

## 前置概念

在了解具体插件之前，需要先搞清楚三个层次的逻辑关系：

| 层级 | 名称 | 类比 | 说明 |
|---|---|---|---|
| **Marketplace** | 插件市场 | 超市货架清单 | 一个 `marketplace.json` 文件，告诉你"有哪些插件可以装、去哪下载" |
| **Plugin Source** | 插件源 | 商品仓库 | 插件代码实际存放的位置（GitHub 仓库或目录） |
| **Local Install** | 本机安装 | 从货架拿回家 | `/plugin install` 下载到 `~/.claude/plugins/`，重启会话后生效 |

**安装流程：**
```
/plugin marketplace add 市场名   →  注册超市的货架清单
/plugin install 插件名@市场名     →  从货架拿商品回家
重启会话                         →  拆包装，东西开始用
```

### claude-plugins-official 是什么

它是 Anthropic 官方维护的插件仓库（`github.com/anthropics/claude-plugins-official`，26000+ Star），在 [Claude Code](./Claude Code.md) v1.0.33+ 中已**预配置为默认市场**，无需手动添加。

仓库结构：

```
claude-plugins-official/
├── .claude-plugin/marketplace.json   ← 插件索引（告诉 Claude 有哪些插件）
├── plugins/                          ← Anthropic 内部开发的插件
│   ├── feature-dev/
│   ├── security-guidance/
│   ├── commit-commands/
│   ├── ...（约 20+ 个）
└── external_plugins/                 ← 第三方合作插件
    ├── context7/
    ├── playwright/
    ├── linear/
    └── ...（60+ 个）
```

---

## 安装与使用

```bash
# 通过 UI 浏览（推荐新手）
/plugin                        # 打开插件管理器 → 点击 "Discover"

# 命令行安装官方插件
/plugin install <插件名>@claude-plugins-official

# 查看已安装
/plugin list

# 卸载
/plugin uninstall <插件名>

# 添加社区市场
/plugin marketplace add 用户/仓库名

# 查看已注册的市场
/plugin marketplace list
```

---

## 一、开发工作流插件

### feature-dev — 完整功能开发流程

- **作者**: Siddharth Bidasaria（Anthropic）
- **命令**: `/feature-dev`
- **干什么**: 启动一个 7 阶段功能开发工作流，内置 3 个专业 Subagent：

| 阶段 | 干什么 |
|---|---|
| 1. Discovery | 理解需求 |
| 2. Codebase Exploration | 了解现有代码库 |
| 3. Clarification | 澄清模糊点 |
| 4. Architecture Design | 设计多套方案 |
| 5. Implementation | 写代码 |
| 6. Quality Review | 代码审查 |
| 7. Summary | 归档完成的工作 |

- **内置 [Agent](./../../02-ai-concepts/agent-与工具/Agent.md)**: `code-architect`（架构设计）、`code-explorer`（代码探索）、`code-reviewer`（代码审查）
- **适合谁**: 所有开发者，特别是做中大型功能时

### commit-commands — Git 快捷命令

- **命令**: `/commit`、`/push`、`/commit-push-pr`、`/clean_gone`
- **干什么**: 告别手打 git 命令
  - `/commit` — 自动生成 Conventional Commit 信息，只 stage 相关文件，跳过敏感文件（`.env`、`credentials.json` 等）。如果在 main 分支上会自动建新分支
  - `/commit-push-pr` — 一条命令完成 提交 → 推送 → 创建 PR（含摘要 + 测试清单）
  - `/clean_gone` — 清理远程已删除的本地分支
- **适合谁**: 所有用 Git 的开发者

### code-review — 自动 PR 审查

- **干什么**: 自动审查 Pull Request，带置信度评分，可并行启动多个审计 [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 同时检查不同维度（bug、性能、安全、风格）
- **适合谁**: 团队开发，特别是代码审查流程严格的项目

### code-simplifier — 代码简化重构

- **干什么**: 分析复杂逻辑，自动建议简化方案——把嵌套深的 if-else 拆平、把重复代码提取成函数、把长函数拆小
- **适合谁**: 所有开发者，特别是接手别人代码想重构时

### code-modernization — 代码现代化

- **干什么**: 把遗留代码升级到现代语法和框架。比如把 [Python](./../../07-tools/Python.md) 2 迁移到 [Python](./../../07-tools/Python.md) 3、把旧版 React 类组件改写成函数组件 + Hooks
- **适合谁**: 维护老旧项目的团队

### pr-review-toolkit — 专项审查工具箱

- **干什么**: 6 个专项审查 [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 各司其职：
  - 测试质量审查
  - 代码质量审查
  - 简化建议审查
  - 安全审查
  - 性能审查
  - 文档审查
- **适合谁**: 团队开发，需要多维度审查时

---

## 二、安全插件

### security-guidance — 实时安全防护

- **作者**: David Dworken（Anthropic）
- **干什么**: 一个 PreToolUse Hook，在每次文件写入前自动扫描 **9 种 OWASP Top 10 安全模式**：
  - 命令注入（Command Injection）
  - SQL 注入
  - 跨站脚本（XSS）
  - 硬编码凭证（Hardcoded Credentials）
  - 不安全反序列化（pickle、eval、[YAML](./../../01-basics/数据格式与配置/YAML.md)）
  - 路径遍历（Path Traversal）
  - 危险子进程调用
  - 不安全的文件权限
  - 敏感信息泄露
- **怎么用**: 装了就自动生效，不需要任何操作。检测到危险代码时会拦截并解释漏洞原因 + 给出安全写法
- **适合谁**: **所有开发者，第一个要装的插件**

---

## 三、学习与输出

### explanatory-output-style — 实现思路解说

- **干什么**: 每次生成代码时，自动附带详细的实现思路说明——不只是给你代码，还解释"为什么这么做"、"有什么替代方案"、"这个设计选择的权衡是什么"
- **适合谁**: 初学者，想通过 AI 学编程的人

### learning-output-style — 交互式学习模式

- **干什么**: 在关键决策点停下来**问你问题**，让你参与代码编写，而不是 AI 直接替你写完。比如"这里你想用 for 循环还是 while 循环？为什么？"
- **适合谁**: 编程初学者，想真正理解代码而不是复制粘贴的人

### frontend-design — 生产级前端生成

- **干什么**: 生成前端页面时遵循专业性设计原则——非通用化 AI 美学、合理的布局系统、响应式设计、可维护的 CSS 架构
- **适合谁**: 前端开发者

---

## 四、插件/Skill/Agent 开发

### plugin-dev — 插件开发工具包

- **命令**: `/plugin-dev:create-plugin`
- **干什么**: 脚手架命令快速创建插件项目结构，内含 7 个专业 Skill 教你插件的各个方面（结构、manifest、skills、hooks、agents、测试、发布）
- **适合谁**: 想自己写插件的人

### skill-creator — Skill 创建与评测

- **干什么**: 创建、改进、评测 Skill 文件的全流程工具：
  1. 写 test cases 到 `evals/evals.json`
  2. 并行跑有 skill / 无 skill 的对比
  3. 量化断言（如"输出必须包含 401 测试用例"）
  4. 聚合基准评分（通过率、耗时、[Token](./../../02-ai-concepts/llm-基础/Token.md) 用量）
  5. 自动迭代优化
- **适合谁**: 想写自定义 Skill 的进阶用户

### agent-sdk-dev — Agent SDK 开发

- **命令**: `/new-sdk-app`
- **干什么**: [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) SDK 开发工具包，快速搭建用 Claude [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) SDK 开发的应用
- **适合谁**: 用 Claude [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) SDK（[Python](./../../07-tools/Python.md)/[TypeScript](./../../01-basics/编程语言基础/TypeScript.md)）的开发者

### mcp-server-dev — MCP 服务器开发

- **干什么**: 设计和构建 MCP 服务器的完整工具链
- **适合谁**: 后端开发者，想让 Claude 连接内部 API/数据库

---

## 五、语言服务器 LSP 插件（12 个）

增强 Claude Code 对特定语言的代码导航能力（跳转到定义、查找所有引用、智能重构、悬停类型信息）。

| 插件 | 语言 | 为什么装它 |
|---|---|---|
| `clangd-lsp` | C / C++ | C/C++ 项目导航必备 |
| `csharp-lsp` | C# | .NET 项目 |
| `gopls-lsp` | Go | Go 项目（官方 LSP） |
| `jdtls-lsp` | Java | Java 项目 |
| `kotlin-lsp` | Kotlin | Android / Kotlin 项目 |
| `lua-lsp` | Lua | 游戏或配置脚本开发 |
| `php-lsp` | PHP | PHP 项目 |
| `pyright-lsp` | **Python** | Pyright 静态类型检查，Python 项目首选 |
| `ruby-lsp` | Ruby | Rails 等 Ruby 项目 |
| `rust-analyzer-lsp` | Rust | Rust 项目必备 |
| `swift-lsp` | Swift | iOS/macOS 开发 |
| `typescript-lsp` | TypeScript / JavaScript | TS/JS 项目必备 |

**为什么需要 LSP 插件？**
没有 LSP 时，Claude 靠**文本匹配**去找函数定义——如果有两个同名函数在不同文件里，它可能找错。装了 LSP 后，"查找所有引用"直接返回指向**同一个符号**的引用。

**装哪个？** 你主要用什么语言就装对应的。你用 [Python](./../../07-tools/Python.md) + [TypeScript](./../../01-basics/编程语言基础/TypeScript.md) 的话，装 `pyright-lsp` + `typescript-lsp`。

---

## 六、工具与辅助

### hookify — Markdown 写 Hook

- **干什么**: 通过简洁的 Markdown 文件创建自定义 Hook 规则，不需要写脚本。写一个 `.md` 文件就能定义"什么时候触发、阻止什么操作"，hookify 自动把它转成可执行的 Hook
- **适合谁**: 不想写 [Python](./../../07-tools/Python.md)/Shell 但想配置安全规则的人

### session-report — 会话报告

- **干什么**: 生成会话分析报告，包括工作内容摘要、[Token](./../../02-ai-concepts/llm-基础/Token.md) 消耗、花费时间、关键决策点
- **适合谁**: 想回顾自己的工作效率的人

### claude-code-setup — 初始化向导

- **干什么**: [Claude Code](./Claude Code.md) 初始配置和设置向导，帮你完成首次安装后的配置（CLAUDE.md 初始化、权限设置、模型选择）
- **适合谁**: 第一次用 [Claude Code](./Claude Code.md) 的人

### ralph-loop — 自主循环模式

- **命令**: `/ralph-loop`
- **干什么**: 让 Claude 进入自主循环——持续工作数小时，自动执行任务，不需要你每一步都输入指令。适合让它跑长时间的批处理工作
- **适合谁**: 需要 AI 长时间自主工作的场景

---

## 七、外部合作插件（200+ 个）

这些不是 Anthropic 内部开发的，但通过了审核被收录到官方市场。来自 **50+ 家合作伙伴**，覆盖了完整的开发生态。

安装方式：`/plugin install 插件名@claude-plugins-official`

---

### ☁️ 云服务商

#### AWS（亚马逊云 — 6 个插件，34 个 Skill，11 个 Agent，3 个 MCP）

| 插件                     | 做什么                                        |
| ---------------------- | ------------------------------------------ |
| **aws-core**           | 在 AWS 上构建、部署、运行应用（IaC、核心服务）                |
| **aws-agents**         | 用 Amazon Bedrock AgentCore 构建 AI Agent     |
| **aws-amplify**        | 全栈应用开发（认证、数据、GraphQL、Lambda）               |
| **aws-serverless**     | 无服务器应用的设计、构建、调试                            |
| **aws-data-analytics** | 数据湖、分析、ETL（S3 Tables、Glue、Athena）          |
| **aws-dev-toolkit**    | 集大成者：34 个 Skill + 11 个 Agent + 3 个 MCP 服务器 |

来源：`github.com/awslabs/agent-plugins`

#### Azure（微软云 — 3 个插件）

| 插件 | 做什么 |
|---|---|
| **azure** | 完整的 Azure MCP + 专业 Skills——列出资源、验证部署、诊断基础设施、优化 50+ 服务成本 |
| **azure-cosmos-db-assistant** | Cosmos DB 专家助手——数据建模、查询优化、性能调优 |
| **microsoft-docs** | 查询 Azure、.NET、Windows 官方文档和 API 参考 |

来源：`github.com/microsoft/azure-skills`

#### Google Cloud（谷歌云 — 4 个插件）

| 插件 | 做什么 |
|---|---|
| **firebase** | Firestore NoSQL、认证、云函数、托管、存储（MCP 集成） |
| **alloydb** | 创建、连接和操作 AlloyDB for PostgreSQL |
| **cloud-sql-postgresql** | Google Cloud SQL for PostgreSQL 管理 |
| **data-agent-kit-starter-pack** | 在 Google Cloud 上开发 Data Agent |

来源：`github.com/gemini-cli-extensions/`

#### Cloudflare

| 插件 | 做什么 |
|---|---|
| **cloudflare** | Workers、Durable Objects、Agents SDK 插件 |

---

### 🛒 电商与支付

| 插件          | 做什么                                            |
| ----------- | ---------------------------------------------- |
| **shopify** | Shopify 商店/主题开发工具包 + Liquid LSP                |
| **stripe**  | Stripe API 集成——支付处理、订阅管理、测试卡号查询、错误码中文解释、最佳实践建议 |
| **apollo**  | 销售和客户数据                                        |

---

### 🗄️ 数据库

| 插件 | 做什么 |
|---|---|
| **mongodb** | MongoDB 操作 |
| **pinecone** | 向量数据库（RAG 常用） |
| **qdrant** | 向量数据库（RAG 常用） |
| **redis** | Redis 缓存和数据结构操作 |
| **prisma** | Prisma ORM 集成 |
| **neon** | Serverless PostgreSQL |
| **planetscale** | MySQL 兼容的 Serverless 数据库 |
| **clickhouse** | 列式分析数据库 |
| **cockroachdb** | 分布式 SQL 数据库 |
| **duckdb** | 嵌入式分析数据库 |
| **supabase** | Firebase 替代品——数据库 + 认证 + 存储 |

---

### 📊 监控与可观测性

| 插件 | 做什么 |
|---|---|
| **datadog** | 基础设施和应用监控 |
| **sentry** | 错误追踪和性能监控 |
| **posthog** | 产品分析和功能开关 |
| **logfire** | Pydantic 出品的日志和可观测性 |
| **dash0** | OpenTelemetry 可观测性 |
| **fullstory** | 用户体验分析 |
| **amplitude** | 产品分析 |

---

### 🛠️ 开发工具

| 插件 | 做什么 |
|---|---|
| **context7**（71K+） | 实时拉取最新库文档，避免 AI 教过时的 API |
| **playwright**（28K+） | 浏览器端到端测试自动化 |
| **figma**（18K+） | Figma 设计稿直接转代码 |
| **postman** | API 开发和测试 |
| **expo** | React Native / Expo 移动开发 |
| **buildkite** | CI/CD 流水线 |
| **netlify** | 前端快速部署 |
| **railway** | 应用快速部署 |
| **vercel** | 前端一键部署 |
| **terraform** | HashiCorp 基础设施即代码 |
| **snyk** | 安全漏洞扫描 |
| **databricks** | 数据分析和 ML 平台 |

---

### 📋 项目管理与协作

| 插件 | 做什么 |
|---|---|
| **linear**（9.5K+） | 项目管理和 issue 追踪 |
| **notion** | 知识库和团队工作区 |
| **asana** | 任务和项目管理 |
| **atlassian** | Jira + Confluence 集成 |
| **airtable** | 电子表格式数据库 |
| **miro** | 白板协作 |
| **intercom** | 客户沟通平台 |
| **pagerduty** | 事件响应和告警 |
| **box** | 文件管理和内容协作 |
| **linear** | 线性项目管理 |
| **sap** | SAP 企业系统集成 |

---

### 💬 沟通与通知

这些插件的用途是让你**不用守在终端前**——[Claude Code](./Claude Code.md) 可以通过手机消息找你，甚至双向聊天。

有两种用法：
- **双向频道（Channels）**：在手机 Telegram/Discord/iMessage 上发消息给 [Claude Code](./Claude Code.md)，它在电脑上执行并回复
- **单向通知**：任务完成、出错、需要你确认时，推送到手机

> ⚠️ **对初学者的实际建议**：这些插件对现在的你来说**暂时不需要装**。它们最适合的场景是"人离开电脑，让 AI 长时间自主工作"——等你学到跑长时间任务时再考虑。

| 插件 | 做什么 | 适用平台 | 难度 | 推荐度 |
|---|---|---|---|---|
| **telegram** | 即时消息双向聊天 | Windows/macOS/Linux | ⭐⭐ | ⭐⭐⭐ 最推荐，跨平台 |
| **discord** | 社区消息双向聊天 | Windows/macOS/Linux | ⭐⭐⭐ | ⭐⭐ 设置稍复杂 |
| **imessage** | iMessage 双向聊天 | **仅 macOS** | ⭐⭐⭐ | ⭐ 仅限 Mac 用户 |
| **slack** | 团队消息通知 | 需社区方案 | ⭐⭐⭐⭐ | — 官方暂未支持 |

#### Telegram 设置步骤（最简单，推荐尝鲜）

**1. 安装插件：**
```
/plugin install telegram@claude-plugins-official
```

**2. 创建 Telegram Bot：**
- 打开 Telegram，搜索 **@BotFather**
- 发送 `/newbot`，按提示起名字
- BotFather 会给你一个 **[Token](./../../02-ai-concepts/llm-基础/Token.md)**（类似 `123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11`）

**3. 配置并启动：**
```
/telegram:configure <你的Token>
```
然后退出 Claude Code，重新启动：
```
claude --channels plugin:telegram@claude-plugins-official
```

**4. 配对：**
- 在 Telegram 里给你的 Bot 发一条消息
- Bot 会回复一个配对码
- 回到终端输入配对码，完成

之后你在 Telegram 上给 Bot 发消息，就等于在 [Claude Code](./Claude Code.md) 里输入指令。

#### iMessage 设置步骤（仅 macOS）

```
/plugin install imessage@claude-plugins-official
claude --channels plugin:imessage@claude-plugins-official
```

**注意**：需要给终端**完全磁盘访问权限**（系统设置 → 隐私 → 完全磁盘访问权限），因为插件要读 iMessage 数据库。

#### 技术要求

所有 Channels 插件都需要：
- [Claude Code](./Claude Code.md) **v2.1.80+**
- 已登录 claude.ai 账号
- 安装了 **Bun** 运行时（`bun --version` 检查）

#### 什么时候真正有用

| 场景                     | 适合的插件               |
| ---------------------- | ------------------- |
| 跑 `/batch` 大规模重构，做完通知你 | Telegram 最简单        |
| 躺在床上看 Claude 写了什么代码    | Telegram / iMessage |
| 让 AI 晚上自动跑批处理，早上看结果    | 任一个                 |

---

### 🔒 安全

| 插件 | 做什么 |
|---|---|
| **auth0** | 认证和身份管理 |
| **42crunch** | API 安全测试 |
| **crowdstrike** | 端点安全 |
| **aikido** | SAST + 密钥扫描 + IaC 扫描 |
| **jfrog** | 软件供应链安全 |
| **nightvision** | 安全测试 |

---

### 🎨 设计与创意

| 插件 | 做什么 |
|---|---|
| **adobe-for-creativity** | 图片编辑、背景去除、矢量化、专业修图、设计工作流自动化 |
| **figma** | 设计稿转代码 |

---

### 🔧 安装外部插件

```bash
# 直接安装
/plugin install stripe@claude-plugins-official
/plugin install aws-core@claude-plugins-official
/plugin install shopify@claude-plugins-official

# 或通过 UI 浏览
/plugin → Discover → 选择插件 → Install
```

---

## 编程初学者插件选择指南

如果你是编程初学者，官方 30+ 个插件里绝大部分现在用不上。以下 4 个插件足够起步：

### ✅ 一定要装的

**1. security-guidance — 安全防护**
- **为什么有用**：装了就自动生效。刚写代码时容易不小心把 API Key 写死在代码里、或者写出有注入漏洞的代码。它会在你犯错前拦截并告诉你"为什么这是危险的"
- **安装**：`/plugin install security-guidance@claude-plugins-official`
- **配置**：不需要任何配置，装完自动在后台工作

**2. pyright-lsp — [Python](./../../07-tools/Python.md) 代码导航**
- **为什么有用**：如果你主要学 [Python](./../../07-tools/Python.md)，装了它，[Claude Code](./Claude Code.md) 就能精准跳转到函数定义、找到所有引用。不装的话靠文本匹配，经常找错
- **安装**：`/plugin install pyright-lsp@claude-plugins-official`

### ⭐ 推荐装的

**3. commit-commands — Git 快捷命令**
- **为什么有用**：刚学 Git 时，`/commit` 一条命令自动生成规范化的提交信息、自动 stage 相关文件、跳过 `.env` 这类敏感文件。不用记复杂的 git 命令
- **安装**：`/plugin install commit-commands@claude-plugins-official`

**4. learning-output-style — 交互式学习**
- **为什么有用**：学习阶段非常有用。装了它，[Claude Code](./Claude Code.md) 写代码时会停下来**问你问题**而不是直接写完——比如"这里你想用 for 循环还是 while？" 逼你自己思考
- **安装**：`/plugin install learning-output-style@claude-plugins-official`

### 安装与验证

```bash
# 依次安装
/plugin install security-guidance@claude-plugins-official
/plugin install pyright-lsp@claude-plugins-official
/plugin install commit-commands@claude-plugins-official
/plugin install learning-output-style@claude-plugins-official

# 验证是否装成功
/plugin list

# 重启会话后，插件才会加载生效
```

**验证学习插件是否生效**：让 [Claude Code](./Claude Code.md)"帮我写一个计算器程序"——如果它中途停下来问你问题，说明 `learning-output-style` 生效了。

### 以后会用到

| 插件 | 什么时候用 |
|------|-----------|
| **feature-dev** | 开始做完整项目（如写小工具），不只是单文件练习时 |
| **code-review** | 开始用 Git 做项目、有 PR 需要审查时 |

### 现在不需要的

| 插件分类 | 为什么跳过 |
|---------|-----------|
| AWS/Azure/GCP 等云插件 | 还没用到云服务 |
| Shopify、Stripe | 电商/支付，超出当前学习范围 |
| Linear、Notion、Jira | 项目管理工具，当前不需要 |
| Datadog、Sentry | 监控/错误追踪，以后再说 |
| Terraform | 基础设施即代码，还太早 |
| MongoDB、Pinecone 等数据库 | 学到数据库时再说 |
| plugin-dev、agent-sdk-dev | 写插件的人才需要 |

### 卸载方法

如果装了觉得不合适：

```bash
/plugin uninstall learning-output-style@claude-plugins-official
```

---

## 新手推荐安装顺序

从实用性和安全角度出发：

1. **security-guidance** — 安全防护，装了就自动生效 🔒
2. **pyright-lsp** 或 **typescript-lsp** — 你用的语言的代码导航
3. **commit-commands** — 告别手打 git 命令
4. **code-review** — 每次 PR 自动审查
5. **feature-dev** — 完整的功能开发流程
6. **learning-output-style** — 如果你在学编程，边学边用
7. **context7** — 确保 AI 不用过时的 API

## 相关页面

- [Claude Code](./Claude Code.md)
- [Claude Code - 架构体系](./Claude Code - 架构体系.md)
- [Claude Code - 命令速查](./Claude Code - 命令速查.md)
- [Claude Code - 实战技巧](./Claude Code - 实战技巧.md)
