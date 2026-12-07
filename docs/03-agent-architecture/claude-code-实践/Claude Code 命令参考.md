---
type: concept
status: active
created: 2026-05-26
updated: 2026-06-18
source_count: 0
tags:
  - claude-code
  - reference
  - commands
---

# Claude Code 完整命令参考

[Claude Code](./Claude Code.md) 的命令分为两类：**内置斜杠命令**（core slash commands）和 **Skills/技能**（插件式扩展）。在会话中输入 `/` 可交互式浏览全部可用命令。

---

## 一、会话与上下文管理

| 命令 | 用途 | 别名 |
|------|------|------|
| `/clear` | 清空对话历史，重置上下文窗口 | `/reset`, `/new` |
| `/compact [主题]` | 压缩对话历史节省 token，可指定保留主题 | — |
| `/rewind` | 回滚对话和/或代码修改到上一个 checkpoint | `/checkpoint` |
| `/resume [会话名]` | 恢复之前的某个会话 | `/continue` |
| `/rename [名称]` | 给当前会话命名（便于之后 resume） | — |
| `/fork` | 从当前对话分支出一个新会话（用于对比不同方案） | — |
| `/export [文件名]` | 把对话导出为纯文本文件 | — |
| `/copy` | 交互式选择并复制代码块（按 `w` 可写入文件） | — |
| `/diff` | 交互式查看未提交的 git 改动 diff | — |
| `/context` | 可视化查看上下文窗口使用情况 + 优化建议 | — |
| `/cost` | 查看当前会话 token 用量和费用明细 | — |
| `/usage` | 查看 plan 限制内的 token 用量 | — |
| `/status` | 显示当前会话状态、版本、上下文占比 | — |
| `/exit` | 退出 Claude Code | `/quit` |

---

## 二、模型与输出控制

| 命令 | 用途 |
|------|------|
| `/model [名称]` | 切换模型：sonnet / opus / haiku |
| `/effort [级别]` | 设置推理强度：low / medium / high / auto |
| `/fast` | 切换高速模式（Opus 4.6 约 2.5 倍速，费用更高） |
| `/output-style` | 切换输出风格 |
| `/extra-usage` | 启用额外用量额度 |

---

## 三、配置与功能管理

| 命令                | 用途                                       | 说明                                     |
| ----------------- | ---------------------------------------- | -------------------------------------- |
| `/config`         | 打开交互式设置编辑器（20+ 可配置项）                     | 主题、模型、快捷键等                             |
| `/permissions`    | 查看和修改工具权限规则（allow/ask/deny）              | —                                      |
| `/hooks`          | 查看和管理事件驱动 hooks                          | [29 个 hook 事件](./Claude Code Hooks 参考.md) |
| `/agents`         | 创建和管理 sub-agent                          | —                                      |
| `/skills`         | 技能管理菜单（显示已安装的 skills）                    | —                                      |
| `/plugin`         | 插件管理（添加、删除、浏览市场）                         | —                                      |
| `/reload-plugins` | 重新加载所有插件                                 | —                                      |
| `/design-sync` | 与 claude.ai/design 设计系统双向同步本地组件库 | 需配合 DesignSync MCP 工具 |
| `/mcp`            | 管理 MCP 服务器（添加、删除、状态、OAuth）               | —                                      |
| `/sandbox`        | 启用[沙箱执行模式](./../../08-glossary/ai-与-llm-术语.md)                                 | —                                      |
| `/keybindings`    | 打开/创建快捷键绑定配置文件                           | —                                      |
| `/status-line`    | 设置终端状态栏                                  | —                                      |
| `/terminal-setup` | 安装终端集成（VS Code / Alacritty / Zed / Warp） | —                                      |
| `/vim`            | 开关 Vim 键位模式                              | 部分版本已移至 `/config`                      |
| `/voice`          | 切换语音输入模式                                 | —                                      |
| `/desktop`        | 将会话转到桌面应用                                | —                                      |
| `/theme`          | 切换颜色主题                                   | —                                      |

---

## 四、项目与代码工具

| 命令 | 用途 | 说明 |
|------|------|------|
| `/init` | 自动生成或更新项目的 `CLAUDE.md` | 新项目起点 |
| `/memory` | 查看/编辑 CLAUDE.md 记忆文件 | 用 `$EDITOR` 打开 |
| `/plan [描述]` | 进入计划模式（只读探索，不做修改） | 先规划再动手 |
| `/execute` | 退出计划模式，开始实施修改 | — |
| `/add-dir [路径]` | 添加另一个目录到工作上下文 | — |
| `/todos` | 查看当前待办项 | — |
| `/debug [描述]` | 启用调试日志并分析问题 | — |

### Git 与代码审查

| 命令 | 用途 |
|------|------|
| `/review` | 对当前未提交的改动进行代码审查 |
| `/review <PR#>` | 审查指定的 GitHub PR（需 `gh` CLI） |
| `/security-review` | 扫描未提交改动的安全漏洞 |
| `/simplify` | 3 个并行审查 Agent：架构/重复代码/性能，自动修复 |
| `/commit` | AI 生成 conventional commit 信息并提交 |
| `/branch` | Git 分支管理 |
| `/pr` | 创建 GitHub Pull Request |
| `/pr_comments` | 获取当前分支的 GitHub PR 审查评论 |
| `/autofix-pr [提示]` | 云端持久 Agent，持续自动修复 CI 失败和 PR 评论 |
| `/install-github-app` | 安装 GitHub App，被 @ 时自动审查 PR |
| `/diff` | 查看 git diff |
| `/batch [指令]` | 大规模并行重构：自动拆分为 5-30 个单元，隔离 worktree 执行 |

---

## 五、系统与账户

| 命令 | 用途 |
|------|------|
| `/help` | 显示所有可用命令（含自定义和 MCP 命令） |
| `/doctor` | 全面诊断：API 连接、Node.js、认证、MCP 等 |
| `/login` | 登录/重新认证 Anthropic 账号（OAuth） |
| `/logout` | 登出当前账号 |
| `/bug` | 提交 bug 报告给 Anthropic（自动附会话日志） |
| `/release-notes` | 浏览版本更新日志 |
| `/insights` | 生成会话使用分析报告 |
| `/stats` | 查看使用模式、连续天数、会话历史（HTML 报告） |
| `/tasks` | 监控后台 Tasks API 状态 |
| `/schedule` | 创建/列出/运行云端定时任务（cron） |
| `/goal <条件>` | 按目标持续工作，条件达成即停（v2.1.139+）|
| `/loop [间隔] [提示]` | 定期重复执行（如 `/loop 5m check deploy`） |
| `/teleport` | 从 Web/iOS 会话导入 session.jsonl 到终端 |
| `/rc` | 切换到远程控制模式 |
| `/remote-env` | 配置远程执行环境 |
| `/setup-bedrock` | 交互式配置 Amazon Bedrock |
| `/setup-vertex` | 交互式配置 Google Vertex AI |

---

## 六、工具类 / 趣味命令

| 命令 | 用途 | 引入版本 |
|------|------|---------|
| `/buddy` | 养一只终端宠物（子命令：pet / card / mute / unmute / off） | v2.1.89 |
| `/powerup` | 内置交互式教程，终端内完成 10 个核心功能的教学关卡 | v2.1.90 |
| `/stickers` | 打开页面订购 Claude Code 实体贴纸周边 | — |
| `/btw [问题]` | 临时只读 Agent，不打断主会话快速查个东西 | v2.1.63 |

---

## 七、Skills（技能插件）

Skills 是 [Claude Code](./Claude Code.md) 的插件式扩展，通过 `/技能名` 调用。以下是你当前环境可用的：

| 命令                          | 用途                                                                                                                                    |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `/update-config`            | **配置 Claude Code 底层设置**：自动化行为、hooks、权限、环境变量。例如："允许 npm 命令"、"设置 DEBUG=true"、"每次会话启动时加载 X"。修改的是 `settings.json`。简单设置（主题/模型）请用 `/config` |
| `/verify`                   | **验证代码改动是否真的按预期工作**：运行应用并观察行为。用于确认修复有效、测试手动改动、验证本地修改                                                                                  |
| `/code-review`              | **审查当前 diff 的正确性 bug**。支持 effort 参数（low/medium/high/max），`--comment` 可发布为 PR 内联评论                                                     |
| `/fewer-permission-prompts` | **减少权限提示**：扫描你的历史记录，找出常用的只读命令（Bash/MCP），自动加入白名单到 `.claude/settings.json`                                                              |
| `/loop`                     | **定时重复执行**（与内置 `/loop` 相同，优先级较低）                                                                                                      |
| `/claude-api`               | **构建、调试和优化 Claude API / Anthropic SDK 应用**。包括 prompt caching、模型迁移（4.5→4.6→4.7）、thinking/tool use/batch/files/citations 等功能调优          |
| `/run`                      | **启动和运行当前项目**：查看改动在真实应用中的效果。先找项目自身的启动方式，否则按项目类型（CLI/Server/TUI/Electron）使用内置模式                                                        |
| `/init`                     | **初始化 CLAUDE.md**（与内置 `/init` 相同功能）                                                                                                   |
| `/review`                   | **审查 Pull Request**（与内置 `/review` 相同）                                                                                                 |
| `/security-review`          | **安全审查**当前分支的待定改动（与内置 `/security-review` 相同）                                                                                          |
| `/doc-coauthoring`          | **文档协作编写**：三阶段引导式工作流（上下文收集 → 逐节起草优化 → 子 Agent 模拟读者找盲点）。适用于技术文档、提案、规范、PRD、RFC 等。需先安装：`npx skills add anthropics/skills`           |

> **提示**：上表中的 `/doc-coauthoring` 来自 Anthropic 官方技能仓库，**当前环境尚未安装**。安装命令：
> ```bash
> npx skills add anthropics/skills
> ```
> 安装后即可用 `/doc-coauthoring` 调用。其他官方技能（如 `/code-reviewer`、`/mcp-builder` 等）也会一并安装。

---

## 八、自定义命令

两种方式：

### 方式 1：`.claude/commands/`（简单版）

```
项目级：项目根目录/.claude/commands/
全局：~/.claude/commands/
```

格式示例（`deploy.md`）：

```markdown
将应用部署到 $ARGUMENTS 环境。

1. 运行测试：`npm test`
2. 测试通过后构建：`npm run build`
3. 部署到 $ARGUMENTS：`npm run deploy:$ARGUMENTS`
```

输入 `/deploy staging`，`$ARGUMENTS` 自动替换为 `staging`。

### 方式 2：`.claude/skills/`（推荐，功能更强）

```
.skills/<名称>/SKILL.md
```

支持 frontmatter 配置：name、description、context（fork 子 Agent）、allowed-tools、hooks、model 等。

---

## 完整速查表

| 你想做什么 | 用什么 |
|-----------|--------|
| 清空上下文重来 | `/clear` |
| 节省 token | `/compact` |
| 回退到之前的状态 | `/rewind` |
| 继续之前的会话 | `/resume` |
| 分支对比方案 | `/fork` |
| 换模型 | `/model opus` |
| 改设置 | `/config` |
| 加自动化规则 | `/update-config` |
| 初始化 CLAUDE.md | `/init` |
| 先规划再动手 | `/plan` → `/execute` |
| 审查当前改动 | `/review` |
| 安全扫描 | `/security-review` |
| 简化和优化 | `/simplify` |
| 提交代码 | `/commit` |
| 创建 PR | `/pr` |
| 大规模并行重构 | `/batch` |
| 看花了多少钱 | `/cost` |
| 看上下文使用 | `/context` |
| 管理 MCP | `/mcp` |
| 配置 Hooks | `/hooks` |
| 管理插件 | `/plugin` / `/skills` |
| 运行项目 | `/run` |
| 验证改动 | `/verify` |
| 临时查个东西 | `/btw 问题` |
| 养个终端宠物 | `/buddy` |
| 定时任务 | `/loop` / `/schedule` |
| 诊断问题 | `/doctor` |
| 导出会话 | `/export 文件名` |
| 提交 bug | `/bug` |
| 协作写文档 | `/doc-coauthoring` |
| 退出 | `/exit` |

## 相关页面

- [Claude Code Hooks 参考](./Claude Code Hooks 参考.md) — 全部 29 个 Hook 事件详解
- [harness 术语卡](./../../08-glossary/ai-与-llm-术语.md) — Harness Engineering 核心概念
- [agentic search 术语卡](./../../08-glossary/ai-与-llm-术语.md) — Agentic Search 工作原理
- [Claude Code - Powerup 交互式教程](./Claude Code - Powerup 交互式教程.md) — 终端内交互式入门教程
- [Claude Code - Design Sync](./Claude Code - Design Sync.md) — 设计系统同步工具
- [Claude Code - Doc Coauthoring](./Claude Code - Doc Coauthoring.md) — 三阶段文档协作编写技能详解
- [Claude Code - 趣味命令](./Claude Code - 趣味命令.md) — 贴纸订购、电子宠物等趣味功能
- [Claude Code 与 Harness Engineering 知识蒸馏](./../harness-与工作流/Claude Code 与 Harness Engineering 知识蒸馏.md)
- [Claude Code 大型代码库最佳实践](./../../appendix/Claude Code 大型代码库最佳实践.md)
