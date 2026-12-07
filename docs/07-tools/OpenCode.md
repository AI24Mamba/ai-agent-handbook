---
type: entity
status: active
created: 2026-06-12
updated: 2026-06-12
source_count: 0
tags: [tool, cli, agent, terminal, ai-coding]
---

# OpenCode

## 这是什么

**OpenCode** 是一个开源的终端 AI 编码助手（AI coding assistant for the terminal）。它运行在你的命令行里，以 TUI（Text User Interface，文本用户界面）的形式交互，支持 75+ 个 LLM 提供商。

简单理解：它是一个在终端里跟你对话的 AI 编程搭档——你看代码、它写代码、你敲命令、它帮你跑。

## 它解决什么问题

- 相比网页版 ChatGPT，OpenCode 能直接读写你电脑上的文件、执行命令
- 相比 [VS Code](./VS Code.md) 插件（如 Cursor），OpenCode 让你不离开终端就能完成开发
- 开源、可自定义 agent、支持本地模型（Ollama），隐私可控
- 本知识库的 AI 助手"Claudian"就是运行在 OpenCode 之上的

## 安装

```bash
# npm（本机已安装）
npm i -g opencode-ai@latest

# macOS / Linux
curl -fsSL https://opencode.ai/install | bash

# Homebrew
brew install anomalyco/tap/opencode

# Windows Scoop
scoop install opencode

# Windows Chocolatey
choco install opencode
```

本机 OpenCode 路径：`C:\Users\你的用户名\AppData\Roaming\npm\opencode`

---

## 核心 CLI 命令

### 启动与运行

| 命令 | 说明 |
|------|------|
| `opencode` | 在当前目录启动交互式 TUI 界面 |
| `opencode <project-dir>` | 在指定项目目录启动 TUI |
| `opencode run "<prompt>"` | 一次性运行（非交互模式），适合脚本调用 |
| `opencode run --format json "<prompt>"` | 以 JSON 格式输出结果 |
| `opencode --continue` / `-c` | 继续上一次的会话 |
| `opencode --session <id>` / `-s <id>` | 恢复指定 ID 的会话 |
| `opencode --fork` | 复制一份历史会话（不修改原会话） |
| `opencode --model <provider/model>` | 使用指定的模型启动（如 `anthropic/claude-sonnet-4-7`） |
| `opencode --agent <name>` | 使用指定的 agent 启动（如 `build`, `plan`） |
| `opencode --prompt "..."` | 预填初始 prompt |
| `opencode --file <path>` / `-f <path>` | 附加文件到初始对话（可重复使用） |
| `opencode --title "..."` | 指定新会话的标题 |
| `opencode --share` | 通过 URL 共享会话 |
| `opencode --pure` | 无插件模式运行 |

### 服务器模式

| 命令 | 说明 |
|------|------|
| `opencode serve` | 启动无界面 HTTP API 服务器 |
| `opencode serve --port 4096` | 指定端口 |
| `opencode web` | 启动服务器 + 网页 UI |
| `opencode web --port 4096` | 指定端口 |
| `opencode attach <url>` | 将 TUI 连接到远程运行的服务器 |

### 认证与提供商

| 命令 | 说明 |
|------|------|
| `opencode auth login` | 交互式配置 API 密钥 |
| `opencode auth list` | 列出已认证的提供商 |
| `opencode auth logout` | 移除认证信息 |
| `opencode models` | 列出可用模型（加 `--refresh` 刷新缓存） |
| `opencode models <provider>` | 查看特定提供商的模型 |

### 会话管理

| 命令 | 说明 |
|------|------|
| `opencode session list` | 列出所有历史会话 |
| `opencode stats` | 查看 Token 使用量和费用统计 |
| `opencode stats --days 30` | 查看近 30 天统计 |
| `opencode export <sessionID>` | 将会话导出为 JSON |
| `opencode import <file>` | 从 [JSON](./../01-basics/数据格式与配置/JSON.md) 文件或分享 URL 导入会话 |

### Agent 管理

| 命令 | 说明 |
|------|------|
| `opencode agent create` | 交互式创建自定义 agent |
| `opencode agent list` | 列出所有可用 agent |
| `opencode mcp` | 管理 MCP 服务器（add / list / auth / debug / logout） |

### GitHub 集成

| 命令 | 说明 |
|------|------|
| `opencode github install` | 在仓库中安装 GitHub agent |
| `opencode github run` | 运行 [GitHub](./../01-basics/git-版本控制/GitHub.md) agent（通常在 [GitHub](./../01-basics/git-版本控制/GitHub.md) Actions 中） |
| `opencode pr <number>` | 获取 GitHub PR 分支并在其上运行 OpenCode |

### 插件与调试

| 命令 | 说明 |
|------|------|
| `opencode plugin <module>` | 安装一个 npm 插件 |
| `opencode debug` | 调试工具（config / paths / agent / LSP 等） |
| `opencode debug paths` | 查看所有存储路径 |
| `opencode upgrade [target]` | 升级 OpenCode |
| `opencode uninstall` | 卸载并删除相关文件 |
| `opencode completion` | 打印 shell 自动补全脚本 |
| `opencode --help` / `-h` | 查看帮助 |
| `opencode --version` / `-v` | 查看版本 |

### 全局 Flags

| Flag | 简写 | 说明 |
|------|------|------|
| `--model` | `-m` | 选择 `provider/model` |
| `--continue` | `-c` | 继续上次会话 |
| `--session` | `-s` | 继续指定 ID 的会话 |
| `--fork` | | 派生会话（不修改原记录） |
| `--prompt` | | 启动时预填提示词 |
| `--agent` | | 选择 agent（build / plan / 自定义） |
| `--share` | | 生成可分享的 URL |
| `--file` | `-f` | 附加文件（可重复） |
| `--title` | | 新会话的标题 |
| `--attach` | | 连接到远程 OpenCode 服务器 |
| `--port` | | 本地服务器端口 |
| `--hostname` | | 绑定地址（默认 `127.0.0.1`） |
| `--mdns` | | 启用 mDNS 服务发现 |
| `--format` | | `default` 或 `json`（ND-JSON 格式输出） |
| `--dangerously-skip-permissions` | | 自动批准所有权限（仅用于一次性/CI 环境） |
| `--pure` | | 无外部插件运行 |
| `--log-level` | | 日志级别：`DEBUG` / `INFO` / `WARN` / `ERROR` |

---

## TUI 内斜杠命令（Slash Commands）

在 TUI 输入框中输入 `/` 即可使用。下面按类别分组展示所有内置命令：

### 核心会话管理

| 命令 | 别名 | 快捷键 | 说明 |
|------|------|--------|------|
| `/new` | `/clear` | `Ctrl+X N` | 开始新会话 |
| `/sessions` | `/resume`, `/continue` | `Ctrl+X L` | 浏览和切换会话 |
| `/undo` | — | `Ctrl+X U` | 撤销上一条消息并恢复文件修改（基于 Git） |
| `/redo` | — | `Ctrl+X R` | 重做已撤销的操作 |
| `/compact` | `/summarize` | `Ctrl+X C` | 压缩/总结当前会话上下文（节省 Token） |
| `/exit` | `/quit`, `/q` | `Ctrl+X Q` | 退出 OpenCode |

### 项目与上下文

| 命令 | 别名 | 快捷键 | 说明 |
|------|------|--------|------|
| `/init` | — | `Ctrl+X I` | 扫描当前仓库，创建/更新 `AGENTS.md`（项目上下文文件） |
| `/add` | — | | 添加文件到上下文（支持通配符，如 `*.ts`），另一种加文件方式 |
| `/web` | — | | 启用联网搜索 / 浏览当前 API 文档 |

### 查看与显示

| 命令 | 别名 | 快捷键 | 说明 |
|------|------|--------|------|
| `/help` | — | `Ctrl+X H` | 显示帮助对话框和快捷键参考 |
| `/details` | — | `Ctrl+X D` | 切换显示工具调用的执行详情 |
| `/thinking` | — | | 切换显示模型推理/思维链内容 |
| `/models` | — | `Ctrl+X M` | 浏览可用模型列表并切换 |
| `/themes` | — | `Ctrl+X T` | 浏览和切换 TUI 主题 |

### 编辑与导出

| 命令 | 别名 | 快捷键 | 说明 |
|------|------|--------|------|
| `/editor` | — | `Ctrl+X E` | 用系统外部编辑器（`$EDITOR`）撰写消息内容 |
| `/export` | — | `Ctrl+X X` | 将会话导出为 Markdown 并打开 |
| `/share` | — | `Ctrl+X S` | 生成当前会话的公开分享链接 |
| `/unshare` | — | | 移除之前生成的分享链接 |

### 认证与配置

| 命令 | 别名 | 快捷键 | 说明 |
|------|------|--------|------|
| `/connect` | — | | 添加/切换提供商并配置 API 密钥 |

### 扩展命令（来自 kits/plugins）

以下命令可能来自你安装的 OpenCode Kit 或插件，不一定所有环境都有：

| 命令 | 说明 |
|------|------|
| `/plan` | 进入 Plan 规划模式（只读分析） |
| `/review` | 审查分支或 PR 中的修改 |
| `/test` | 分析测试套件并修复失败 |
| `/debug` | 启动调试模式的子 agent 会话 |
| `/orchestrate` | 多 agent 编排 |
| `/deploy` | 部署工作流 |

### 输入区小技巧

- `@文件名` —— 模糊匹配文件并附加到上下文，例如 `@src/auth.ts review this`
- `!命令` —— 执行 shell 命令并把输出注入对话
- 拖拽图片到输入区 —— 上传图片给支持视觉的模型看

---

## TUI 快捷键大全

OpenCode 的快捷键以 `Ctrl+X` 为**引导键（leader key）**，按完 `Ctrl+X` 后再按对应的字母。

### 应用控制

| 操作 | 快捷键 |
|------|--------|
| 退出 | `Ctrl+C` / `Ctrl+D` / `Ctrl+X Q` |
| 命令面板 | `Ctrl+P` |
| 切换主题 | `Ctrl+X T` |
| 切换侧边栏 | `Ctrl+X B` |
| 显示状态 | `Ctrl+X S` |
| 打开外部编辑器 | `Ctrl+X E` |
| 中断正在执行的操作 | `Esc` |

### 会话与导航

| 操作 | 快捷键 |
|------|--------|
| 新会话 | `Ctrl+X N` |
| 会话列表 | `Ctrl+X L` |
| 导出会话 | `Ctrl+X X` |
| 压缩上下文 | `Ctrl+X C` |
| 滚动到顶部 | `Ctrl+G` 或 `Home` |
| 滚动到底部 | `Ctrl+Alt+G` 或 `End` |
| 复制上一条消息 | `Ctrl+X Y` |
| 撤销 | `Ctrl+X U` |
| 重做 | `Ctrl+X R` |

### 模型、Agent 与模式

| 操作 | 快捷键 |
|------|--------|
| 打开模型选择器 | `Ctrl+X M` |
| 切换到下一个最近模型 | `F2` |
| 切换到上一个最近模型 | `Shift+F2` |
| 打开 Agent 选择器 | `Ctrl+X A` |
| Tab 切换 Agent 选项 | `Tab` / `Shift+Tab` |
| 切换 Plan 模式 | 输入框中按 `Tab` |

### 输入框

| 操作 | 快捷键 |
|------|--------|
| 发送消息 | `Enter` |
| 换行 | `Shift+Enter` / `Ctrl+Enter` / `Alt+Enter` |
| 清空输入 | `Ctrl+C` |
| 粘贴 | `Ctrl+V` |

---

## 内置 Agent（Built-in Agents）

| Agent | 模式 | 工具权限 | 用途 |
|-------|------|----------|------|
| **Build**（默认） | Primary | 读写文件、执行命令、搜索等全部权限 | 日常开发工作 |
| **Plan** | Primary | 只读（read-only） | 分析、规划、审查代码——不会改文件 |
| **Compaction** | Primary | — | 总结和压缩长会话 |
| **Explore** | Subagent | 只读 | 代码库调查，不会意外改代码 |
| **General** | Subagent | — | 多步研究、复杂搜索 |

**切换技巧：** 输入框中按 `Tab` 在 Build 和 Plan 之间切换。Subagent 用 `@` 调用，例如 `@explore 帮我找到所有认证相关的中间件`。

### Plan → Build 工作流

这是 OpenCode 最推荐的用法：

1. 按 `Tab` 切换到 **Plan 模式**——先问"这个功能怎么做？"，此时 AI 只读不改
2. 讨论方案、确认思路
3. 再按 `Tab` 切回 **Build 模式**——让 AI 开始写代码

这样不会浪费 Token 在"先写了再发现不对"上。

---

## 自定义命令（Custom Commands）

可以把常用的 prompt 保存成快捷命令：

**项目级命令：** `.opencode/commands/<名称>.md`
**用户级命令：** `~/.config/opencode/commands/<名称>.md`

示例 `.opencode/commands/test.md`：

```yaml
---
description: 运行测试并修复失败
agent: build
model: anthropic/claude-sonnet-4-6
subtask: false
---
运行项目测试套件，定位失败原因并修复。
测试命令输出：
!`npm test`
重点关注：$ARGUMENTS
```

**占位符支持：** `$ARGUMENTS`（全部参数）、`$1` `$2` `$3`（位置参数）、`!`（内联命令）、`@`（文件引用）

---

## 上下文注入技巧（`@` 和 `!`）

在 TUI 中输入时，可以直接嵌入文件内容和命令输出：

```
# 附加文件内容给 AI 看
review @src/auth.ts 看看安全问题

# 执行命令并把输出发给 AI
!pnpm test --reporter=verbose
```

- `@<文件路径>` —— 把文件内容作为上下文发送
- `!<shell命令>` —— 执行 shell 命令并把输出注入对话

---

## OMO（Oh My OpenAgent）多 Agent 编排插件

> 注：使用 OpenCode 本机功能之前**不需要装 OMO**。OMO 是为"一个提示词搞定整个功能"这类复杂场景准备的扩展。

### 这是什么

**OMO（Oh My OpenAgent）** 是一个开源插件，把 OpenCode 从"单个 AI 助手"升级成"一队 AI 专家"协同工作。它以前叫 `oh-my-opencode`，现在更名为 `oh-my-openagent`。

核心思路：你不是只跟一个 AI 对话，而是由**编排器（Sisyphus）** 把你的任务拆解，分发给不同的专家 agent 并行处理。

社区有句话形容它的能力："如果 Claude Code 7 天干完人 3 个月的活，Sisyphus 1 小时干完。"

### 安装

```bash
# 交互式安装（推荐）
bunx oh-my-openagent install
# 或者
npx oh-my-openagent install

# 无交互安装（自动化/CI 场景）
bunx oh-my-openagent install --no-tui \
  --claude=yes \
  --openai=yes
```

安装后验证：

```bash
# 检查 OMO 配置
cat ~/.config/opencode/oh-my-opencode.json
```

### 魔法词（Magic Keywords）

这是 OMO 最核心的用法——**只要在对话里提到这些词，就会触发对应的工作模式**：

| 魔法词                       | 效果                                           |
| ------------------------- | -------------------------------------------- |
| `ulw` 或 `ultrawork`       | **全力模式**——激活所有 agent，自动拆解任务、并行执行、验证结果，不完成不罢休 |
| `ultrathink`              | 深度思考模式——适合复杂逻辑 bug、架构决策                      |
| `search` 或 `find`         | 增强搜索——并行搜索整个代码库                              |
| `analyze` 或 `investigate` | 深度分析模式                                       |
| `@agent名`                 | 显式调用某个专家 agent，如 `@oracle 分析这个架构`            |

**最小示例：**

```
ulw 帮我实现一套完整的用户认证系统：JWT + 登录/注册/刷新 Token
```

### 斜杠命令

| 命令 | 说明 | 适用场景 |
|------|------|----------|
| `/init-deep` | 生成层级化的 `AGENTS.md` 知识图谱 | 新项目上手 |
| `/ralph-loop` | 自我引用循环——不断执行、自检、修复，直到完成 | 实现完整功能 |
| `/ulw-loop` | Ultrawork + Ralph Loop 合体——最大火力 | 大型任务 |
| `/cancel-ralph` | 停止正在运行的 Ralph Loop | 想停的时候 |
| `/refactor` | 安全重构——结合 LSP + AST-grep + TDD | 有风险的代码改动 |
| `/refactor auth --scope=module` | 重构指定模块 | 模块级重构 |
| `/refactor src/utils.ts --scope=file` | 重构单个文件 | 文件级重构 |
| `/start-work` | 执行 Prometheus 生成的方案 | 规划完成后 |
| `/handoff` | 生成当前会话的上下文摘要，在新会话继续 | 后续接着干 |
| `/stop-continuation` | 停止所有延续机制 | 紧急停止 |

### 专家 Agent 团队

#### 核心 Agent

| Agent | 角色 | 默认模型 | 说明 |
|-------|------|----------|------|
| **Sisyphus** | 总编排器 | Claude Opus 4.6/4.7 | 规划、分派、驱动并行执行——永不停止直到完成 |
| **Hephaestus** | 深度执行者 | GPT-5.3/5.5 Codex | 全程自主编码，适合架构推理和长编码会话 |
| **Prometheus** | 战略规划师 | Claude Opus 4.6 | 像产品经理一样访谈你，产出详细方案 |
| **Atlas** | 方案执行者 | Claude Sonnet 4.6 | 按照 Prometheus 的方案逐步执行 |

#### 专家 Agent

| Agent | 角色 |
|-------|------|
| **Oracle** | 只读架构顾问——调试、设计评审、给建议但不动文件 |
| **Librarian** | 文档搜索专家——查文档、搜外部资源 |
| **Explore** | 极速代码搜索——上下文感知的 grep |
| **Multimodal Looker** | 视觉内容分析——看 PDF、图片、图表 |
| **Metis** | 风险评估师——识别隐藏风险、模糊点 |
| **Momus** | 方案审查员——验证方案的清晰度和完整性 |

### 三种工作模式

#### 1. Ultrawork 模式（最常用）

在 prompt 里加上 `ulw` 即可。Sisyphus 会自动：

1. 搜索代码库理解现有模式
2. 让 Librarian 研究最佳实践
3. 按代码规范实现功能
4. 用诊断和测试验证
5. 发现问题继续修复，直到完成

**适用场景：** 新功能、重构、跨模块修改——不适合单文件小改动

#### 2. Prometheus 模式（精确规划）

在输入框按 **Tab** 切换到 Prometheus。它会像高级工程师一样：
- 问清楚你要什么功能
- 确认约束条件和技术栈
- 生成详细的 `.md` 方案文件

然后运行 `/start-work`，Atlas 来执行。

**适用场景：** 多日项目、生产环境改造、需要记录决策过程的场景

#### 3. Hephaestus 模式（深度编码）

切到 Hephaestus 做架构推理、复杂调试、全程自主编码。它会大量调用 explore/librarian 子 agent 后才开始写代码。

**适用场景：** 复杂架构、深度推理、需要 GPT-5 Codex 特定优势的场景

### 配置参考

配置文件支持注释（JSONC 格式），按优先级：

1. `.opencode/oh-my-opencode.json`（项目级）
2. `~/.config/opencode/oh-my-opencode.json`（用户级，macOS/Linux）
3. `%APPDATA%\opencode\oh-my-opencode.json`（Windows）

```jsonc
{
  "$schema": "https://raw.githubusercontent.com/code-yeongyu/oh-my-openagent/master/assets/oh-my-opencode.schema.json",

  "agents": {
    "sisyphus": {
      "model": "anthropic/claude-opus-4-5",
      "thinking": { "budget": 32000 }
    },
    "oracle": {
      "model": "openai/gpt-5.2"
    }
  },

  "background_task": {
    "defaultConcurrency": 5,    // 默认并行数
    "providerConcurrency": {
      "anthropic": 3,           // Anthropic 最多 3 个并行
      "openai": 2
    }
  },

  "ralph_loop": {
    "enabled": true,
    "default_max_iterations": 100
  }
}
```

**注意事项：**
- 并行数从 2 开始，不要一上来就设很高，否则容易触发 API 限流
- 生产环境建议：主力用付费云模型，子 agent 用本地模型省成本
- 如果某个 provider 不可用，OMO 会自动降级到 fallback 链（[GitHub](./../01-basics/git-版本控制/GitHub.md) Copilot → OpenCode Zen → Z.ai Coding Plan）

### Sisyphus + ulw  vs  Hephaestus 怎么选

| 对比维度 | Sisyphus + `ulw` | Hephaestus |
|----------|------------------|------------|
| 底层模型 | Claude Opus 4.6（你的默认模型） | GPT-5.3 Codex |
| 触发方式 | 关键词 `ulw` 激活 | 切换到 Hephaestus agent |
| 最擅长 | "帮我搞定"类的复杂任务 | 复杂架构、深度推理 |
| 规划方式 | 用 Prometheus 方案（如果有） | 执行中自主规划 |
| 分包方式 | 按分类分派子任务 | 大量调用 explore/librarian |

---

## 环境变量

| 变量 | 说明 |
|------|------|
| `ANTHROPIC_API_KEY` | Anthropic API 密钥 |
| `OPENAI_API_KEY` | OpenAI API 密钥 |
| `GEMINI_API_KEY` | Google Gemini API 密钥 |
| `OPENROUTER_API_KEY` | OpenRouter API 密钥 |
| `OPENCODE_SERVER_PASSWORD` | serve/web 模式的 Basic Auth 密码 |
| `OPENCODE_SERVER_USERNAME` | 覆盖默认的 `opencode` 用户名 |
| `OPENCODE_CONFIG_DIR` | 配置文件目录 |
| `OPENCODE_DISABLE_AUTOUPDATE` | 禁用自动更新检查 |
| `OPENCODE_PERMISSION` | 内联 JSON 权限配置 |
| `OPENCODE_ENABLE_EXA` | 启用 Exa 网络搜索工具（本机已启用） |
| `OPENCODE_EXPERIMENTAL` | 启用所有实验性功能 |
| `OPENCODE_EXPERIMENTAL_PLAN_MODE` | 启用实验性 Plan 模式 |

---

## 存储路径

通过 `opencode debug paths` 查看：

| 路径 | 用途 |
|------|------|
| `~/.local/share/opencode` | 数据（[SQLite](./SQLite.md) 会话数据库、auth.json） |
| `~/.cache/opencode` | 缓存（模型列表、LSP 二进制文件） |
| `~/.config/opencode` | 配置（opencode.json、agents、commands、themes） |
| `~/.local/state/opencode` | 状态（项目运行历史、快照） |
| `~/.local/share/opencode/log` | 日志文件 |

---

## 本知识库的 OpenCode 配置

本 vault 深度集成了 OpenCode 作为 AI 助手的载体。

### Agent 配置

定义在 `.claudian/opencode/config.json`，共有 4 个 agent：

| Agent 名称 | 模式 | 权限 | 说明 |
|------------|------|------|------|
| `build` | primary（默认） | 标准权限 | 默认的构建 agent |
| `claudian-yolo` | primary | 自动批准 plan_enter 和 question | "畅行无阻"模式 |
| `claudian-safe` | primary | plan_enter 和 question 自动批准，bash 和 edit 需确认 | "安全"模式（当前选中的模式） |
| `plan` | primary | 标准权限 | 只读规划 agent |

所有 agent 共享同一个系统提示词（system.md），定义了"Claudian"这个 AI 助手的身份。

### Claudian Settings 中的 OpenCode 配置

记录在 `.claudian/claudian-settings.json`：

- **CLI 路径：** `C:\Users\你的用户名\AppData\Roaming\npm\opencode`
- **环境变量：** `OPENCODE_ENABLE_EXA=1`（开启联网搜索）
- **选中模式：** `claudian-safe`（当前使用的 agent 模式）
- **权限模式：** `normal`（需要确认危险操作）
- **Effort：** `default`
- **Thinking Budget：** `off`（不开启思考模式）

### Obsidian 集成

本 vault 通过两个方式实现从 [Obsidian](./Obsidian.md) 一键启动 OpenCode：

1. **Open in Terminal 插件**（`.obsidian/plugins/open-in-terminal/`）
   - 配置了 `enableOpencode: true`
   - 注册了 `open-in-terminal:open-opencode` 命令

2. **快捷键 `Ctrl+M`**
   - 在 [Obsidian](./Obsidian.md) 中按 `Ctrl+M` 即可在当前 vault 目录打开 OpenCode TUI

---

## 新手先记住什么

1. **安装完先登录：** `opencode auth login` —— 没配 API 密钥什么也干不了
2. **最常用的就是 `opencode`：** 直接在终端敲 `opencode` 启动 TUI
3. **Tab 切换模式：** Build（改代码）↔ Plan（只看不改），这是最核心的技巧
4. **`/compact` 节省 Token：** 会话太长时用这个压缩历史
5. **`@` 和 `!` 是上下文神器：** `@文件路径` 发给 AI 看，`!命令` 把执行结果也发给 AI
6. **本机从 [Obsidian](./Obsidian.md) 用 `Ctrl+M`：** 当前笔记的目录直接启动 OpenCode
7. **自定义命令解放双手：** 把重复工作写成 `.opencode/commands/` 下的 markdown 文件
8. **用 `/init` 生成 `AGENTS.md`：** 告诉 OpenCode 你的项目规则，团队共享
9. **`ulw` 是 OMO 的核心魔法词：** 装了 OMO 插件后，遇到复杂功能直接说 `ulw 实现 xxx`，它会自动分派一队 agent 帮你干完

## 在这个知识库里的作用

OpenCode 是本知识库 AI 助手"Claudian"的运行载体。所有你看到的回答、创建的笔记、执行的沉淀流程，背后都是 OpenCode TUI + 配置的 claudian-safe agent。关于这套 Hook 系统的设计，详见 [代码模式：自动知识沉淀 Hook 系统](./../04-code-patterns/代码模式：自动知识沉淀 Hook 系统.md)。

## 相关概念

- [Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md) —— 同类工具（OpenCode 的开源替代，但 [Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md) 闭源）
- [Agent](./../02-ai-concepts/agent-与工具/Agent.md) —— AI agent 的基本概念
- MCP（Model Context Protocol）—— OpenCode 支持 MCP 服务器扩展能力
- OMO（Oh My OpenAgent）—— 多 [Agent](./../02-ai-concepts/agent-与工具/Agent.md) 编排插件
- 自动知识沉淀 Hook 系统 —— 基于 OpenCode 的自动化工作流

## 相关来源

- [OpenCode 官网](https://opencode.ai)
- [OpenCode [GitHub](./../01-basics/git-版本控制/GitHub.md)](https://github.com/anomalyco/opencode)
- [OpenCode CLI 文档（英文）](https://opencode.ai/docs/cli/)
- [OpenCode CLI 文档（中文）](https://opencode.ai/docs/zh-cn/cli/)
- [OpenCode 完整指南（社区）](https://github.com/wesammustafa/OpenCode-Everything-You-Need-to-Know)
- [OpenCode 中文操作手册（掘金）](https://juejin.cn/post/7623266346479927296)
- [OpenCode CLI Cheat Sheet](https://computingforgeeks.com/opencode-cli-cheat-sheet/)
- [Warp 集成设置指南](https://docs.warp.dev/guides/external-tools/how-to-set-up-opencode/)
- [OMO [GitHub](./../01-basics/git-版本控制/GitHub.md)（oh-my-openagent）](https://github.com/code-yeongyu/oh-my-openagent)
- [OMO 安装指南](https://docs.olares.cn/use-cases/opencode-omo.html)
- [OpenCode + OMO 深度使用教程](https://blog.csdn.net/qq_38007683/article/details/157019751)
- [OpenCode + Oh-My-OpenCode 学习笔记](https://grapecity.csdn.net/69e5e6550a2f6a37c5a10e5c.html)

## 我还没搞懂的点

- [Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md)、OpenCode、Cursor 这类工具的边界和差异到底是什么？（记录在 [Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md) 中）
- OpenCode 的 MCP 服务器具体怎么配置和用在这个 vault 里？
- OMO（Oh My OpenAgent）的 `ralph-loop` 有没有在实战中用出过好效果？
