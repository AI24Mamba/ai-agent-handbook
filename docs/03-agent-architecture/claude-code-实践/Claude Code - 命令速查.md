---
type: entity
status: active
created: 2026-05-25
updated: 2026-06-07
source_count: 0
tags:
  - entity
  - tool
  - agent
  - cheat-sheet
---

# Claude Code - 命令速查

在交互会话中输入 `/` 即可弹出所有命令列表，按 **Tab 键** 自动补全。

## 会话与上下文管理

| 命令 | 别名 | 用途 |
|---|---|---|
| `/clear` | `/reset`, `/new` | 清空对话历史，释放上下文 |
| `/compact [说明]` | — | 压缩对话历史，保留关键信息，可附加聚焦说明 |
| `/rewind` | `/checkpoint` | 回滚对话与代码到指定检查点 |
| `/resume [会话名]` | `/continue` | 恢复历史会话 |
| `/recap` | — | 生成会话回溯摘要，离开后回来快速找回上下文（v2.1.108+） |
| `/branch [名称]` | `/fork` | 从当前节点创建对话分支 |
| `/rename [名称]` | — | 重命名当前会话 |
| `/export [文件名]` | — | 导出当前对话为纯文本 |
| `/focus` | — | 切换聚焦视图（精简界面，只显示最近一轮对话） |

### 聚焦视图说明

`/focus` 需要全屏渲染模式才能工作。如果遇到报错：

```bash
/tui fullscreen    # 切换到全屏模式（会自动重启并恢复会话）
/tui standard      # 切回标准模式
```

或设置环境变量跳过检查：`set CLAUDE_CODE_NO_FLICKER=1`（Windows）

### 查看历史会话与回溯

- `/resume [会话名]` — 恢复之前会话，查看完整聊天记录
- `/recap` — 离开会话后回来时，生成一行摘要快速找回上下文（v2.1.108+）
- `/export [文件名]` — 导出当前会话为纯文本文件（没有内置的 `/copy` 命令，这是最接近的替代方式）
- `/insights` — 生成近期会话分析报告
- `/stats` — 可视化每日用量、会话历史

`/recap` 默认依赖遥测判断离开状态，如果遥测已关闭，可设置环境变量强制启用：

```bash
set CLAUDE_CODE_ENABLE_AWAY_SUMMARY=1
```

本知识库的 `SessionEnd` Hook 还会自动把每次对话存档到 `00 Inbox/`。

### 误关会话怎么办

如果不小心关闭了正在进行的会话（比如 Claude 在问问题列表你还没答完）：

1. **首选 `/resume`** — 恢复会话后，Claude 会回到关闭前的状态，问题和上下文都在
2. **去 `00 Inbox/` 找记录** — 如果 `/resume` 找不到，读最近的 Session 记录文件就能看到问题和已答内容
3. **新会话引用记录** — 在新会话中说"请帮我读 `00 Inbox/` 里最近的会话记录，继续之前的问题"

### 检查点（Checkpoint）系统说明

[Claude Code](./Claude Code.md) 的 `/rewind` 背后是一套自动检查点机制：

- **自动创建**：每次你发送消息，系统自动拍一个检查点（快照）
- **恢复选项**：执行 `/rewind` 后，选中一个检查点可选择：

| 选项                                | 作用                        |
| --------------------------------- | ------------------------- |
| **Restore code and conversation** | 文件和对话都回退到该点               |
| **Restore conversation**          | 只回退对话，保留当前文件状态            |
| **Restore code**                  | 只恢复文件（删除新创建、还原被改的），保留对话   |
| **Summarize from here**           | 把该点之后的对话压缩成摘要（释放上下文，不改文件） |
|                                   |                           |

- **保留时长**：检查点默认保留 30 天（可配置）
- **限制**：通过 Bash 命令（`rm`、`touch`、`sed` 等）改动的文件**不被追踪**，无法通过 `/rewind` 撤销。只有 Claude 用 Write/Edit/NotebookEdit 工具创建或修改的文件才会被记录
- **跨会话恢复**：如果已换了新会话，可以用 CLI 命令把上一个会话的文件恢复到特定检查点：

```bash
claude -p --resume <会话ID> --rewind-files <检查点UUID>
```

### `/compact` vs `/clear` 选择策略

- **用 `/compact`**：上下文快满但需保留项目背景（如长重构任务中途休息）
- **用 `/clear`**：切换到完全不相关的新任务，需从零开始

## 代码分析与质量

| 命令                  | 用途                                      |
| ------------------- | --------------------------------------- |
| `/diff`             | 交互式差异查看器，展示 git 未提交的修改                  |
| `/security-review`  | 分析待提交更改中的安全漏洞                           |
| `/simplify [聚焦]`    | 并行启动 3 个审查 Agent 检查代码质量（Bundled Skill）  |
| `/batch <指令>`       | 大规模并行改造，拆解为 5–30 个独立单元执行（Bundled Skill） |
| `/autofix-pr [提示]` | 云端持久 Agent，持续自动修复 CI 失败和 PR 评论 |
| `/pr-comments [PR号]` | 获取 GitHub PR 审查评论 |
| `/pr [描述]` | 从当前改动创建 GitHub Pull Request |
| `/install-github-app` | 安装 GitHub App，允许 Claude 在 PR 中被 @ 时自动审查代码 |
| `/plan [描述]`        | 进入计划模式——只分析不执行，先探路再动手                   |

### code-review 后的工作流

`/code-review` 或内置的 `/review` 执行完后，输出结果分三类：

| 类型 | 含义 | 例子 |
|------|------|------|
| 🐛 **Bug** | 真实的逻辑错误 | 空指针、边界条件没处理、异步没 await |
| ♻️ **Cleanup** | 可简化的代码 | 重复代码、死代码、可提取的公共逻辑 |
| ⚠️ **Warning** | 潜在风险 | 类型不安全、错误被静默吞掉 |

修复有三种方案：

**方案 A：自动修复（最省事）**
```bash
# 加 --fix 参数，code-review 自动应用修改
code-review --fix

# 针对特定文件
code-review --fix --include src/your-file.ts
```

**方案 B：手动修复（想学东西）**
逐个理解每项发现 → 切到对应文件手动改 → `git diff` 看效果

**方案 C：分段处理（改动多时）**
Bug 优先修，Cleanup 可以放后面，分批处理。

**修完后的标准收尾：**
```bash
git diff                 # 看看改了什么
git add . && git commit  # 确认没问题后提交
npm test                 # 跑测试确保没破坏功能


## 上下文与资源管理

| 命令 | 别名 | 用途 |
|---|---|---|
| `/context` | — | 彩色网格可视化上下文使用情况 |
| `/cost` | — | 显示当前会话 Token 用量和费用 |
| `/memory` | — | 编辑 `CLAUDE.md` 记忆文件，切换自动记忆 |
| `/init` | — | 初始化项目，自动生成 `CLAUDE.md` 项目记忆文件 |
| `/add-dir [路径]` | — | 在当前会话中添加额外工作目录 |
| `/model [模型名]` | — | 切换 AI 模型（sonnet/opus/haiku） |
| `/effort [级别]` | — | 设置推理强度：low / medium / high / max / auto |
| `/config` | `/settings` | 打开设置界面 |
| `/permissions` | `/allowed-tools` | 管理工具权限规则 |

## 扩展与集成

| 命令 | 用途 |
|---|---|
| `/plugin` | 管理插件——安装、启用、禁用或卸载 |
| `/agents` | 管理 Subagent 配置（创建、编辑、删除自定义 Agent） |
| `/mcp` | 管理 MCP 服务器连接和 OAuth 认证 |
| `/ide` | 管理 IDE 集成 |
| `/hooks` | 查看和管理 Hook 配置 |
| `/skills` | 列出可用技能 |
| `/run-skill-generator` | 录制项目启动方法，教 `/run` 和 `/verify` 正确启动你的项目（v2.1.145+） |
| `/design-sync` | 与 claude.ai/design 设计系统项目双向同步组件库（需配合 DesignSync MCP 工具） |
| `/reload-plugins` | 重新加载活动插件 |

## 系统与账户

| 命令 | 别名 | 用途 |
|---|---|---|
| `/login` / `/logout` | — | 登录/登出 Anthropic 账户 |
| `/status` | — | 显示版本、模型、账号状态 |
| `/stats` | — | 可视化每日用量、会话历史和连续天数 |
| `/usage` | — | 查看账户用量和配额 |
| `/doctor` | — | 诊断安装和配置问题 |
| `/insights` | — | 生成会话分析报告 |
| `/release-notes` | — | 查看更新日志 |
| `/bug` | `/feedback` | 提交 Bug 报告 |
| `/help` | — | 列出所有可用命令 |
| `/powerup` | — | 内置交互式教程，在终端内逐步学习 Claude Code 核心功能（v2.1.90+） |
| `/stickers` | — | 打开页面订购 Claude Code 实体贴纸周边 |
| `/statusline` | — | 配置终端底部实时状态栏（上下文/费用/模型/Git 状态等） |

## 高级与自动化

| 命令 | 别名 | 用途 |
|---|---|---|
| `/workflows` | — | 查看和管理多 Agent 工作流，支持并行编排（保存到 `.claude/workflows/`） |
| `/workflows run <名称>` | — | 运行指定工作流 |
| `/schedule [描述]` | — | 创建/管理云端定时任务 |
| `/debug [描述]` | — | 开启调试日志并分析（Bundled Skill） |
| `/goal <条件>` | — | 按目标持续工作，条件达成即停（v2.1.139+） |
| `/loop [间隔] [提示]` | — | 按周期重复运行提示 |
| `/sandbox` | — | 切换沙盒模式 |
| `/tasks` | — | 列出/管理后台任务（`命令 &` 后台运行的 bash + Subagent 共用同一队列） |
| `/fast [on\|off]` | — | 切换快速模式 |
| `/voice` | — | 切换语音听写 |
| `/mobile` | — | 显示移动端二维码 |
| `/desktop` | `/app` | 转到桌面应用继续 |
| `/teleport` | — | 将 Web/iOS 会话拉入终端 |
| `/terminal-setup` | — | 配置终端键绑定 |
| `/keybindings` | — | 打开键绑定配置 |
| `/theme` | — | 更改颜色主题 |
| [vim 术语卡](./../../08-glossary/编程基础术语.md)`/vim` | — | 切换 Vim 键绑定模式 |
| `/remote-control` | `/rc` | 从 claude.ai 远程控制 |

## 团队协作

| 命令 | 用途 |
|---|---|
| `/team-onboarding` | 分析最近 30 天使用习惯，生成团队新人上手指南（v2.1.101+）。需人工审核去噪，可靠规则应提升到 `CLAUDE.md` |

## 自定义命令

在 `.claude/commands/`（项目级）或 `~/.claude/commands/`（全局级）中创建 `.md` 文件即可扩展自定义 slash 命令。

```markdown
# .claude/commands/deploy.md
# 部署到生产环境

1. 运行 npm run build
2. 检查构建产物
3. 推送到 production 分支
```

然后输入 `/deploy` 即可执行。

## 相关页面

- [Claude Code](./Claude Code.md)
- [Claude Code - 架构体系](./Claude Code - 架构体系.md)
- [Claude Code - Subagent](./Claude Code - Subagent.md)
- [Claude Code - 实战技巧](./Claude Code - 实战技巧.md)
- [Claude Code - Powerup 交互式教程](./Claude Code - Powerup 交互式教程.md) — 内置交互式教程，终端内学会 10 个核心功能
- [Claude Code - Design Sync](./Claude Code - Design Sync.md) — 与 claude.ai/design 设计系统双向同步
- [Claude Code - 趣味命令](./Claude Code - 趣味命令.md) — `/stickers` 贴纸订购和 `/buddy` 电子宠物
