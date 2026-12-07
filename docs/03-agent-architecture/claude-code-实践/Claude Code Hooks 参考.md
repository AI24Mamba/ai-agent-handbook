---
type: concept
status: active
created: 2026-05-26
updated: 2026-06-29
source_count: 0
tags:
  - claude-code
  - hooks
  - reference
---

# Claude Code Hooks 参考

本知识库已配置了一套完整的 Hook 系统用于自动知识沉淀。详见 [代码模式：自动知识沉淀 Hook 系统](./../../04-code-patterns/代码模式：自动知识沉淀 Hook 系统.md)。

Hooks 是**事件驱动的脚本**，在 [Claude Code](./Claude Code.md) 运行的特定时刻自动触发。你可以通过 [`/hooks` 命令](./Claude Code 命令参考.md)管理和配置它们。

---

## 什么是 Hook

**Hook（钩子）**——当某件事发生时，系统自动触发的一段扩展逻辑。就像智能家居的触发器：到了 10 点窗帘拉开，识别到出门就关灯。

### Hook + Skill 的关系（门铃类比）

> **Hook 是门铃，Skill 是开门以后真正干活的人。**

门铃响了（Hook 触发），说明有事发生。但门铃自己不会处理事情——开门（Skill 启动）后，真正干活的是 Skill（可能需要模型能力）。

```
新文件丢进文件夹
  ↓
Hook 检测到 → "叮咚！有新文件"
  ↓
Skill 启动 → 识别内容 → 分类 → 重命名 → 移动到对应文件夹
```

Hook 本身是写死的规则脚本（**不耗 Token**），复杂处理交给 Skill。

### Hook 出现在哪里

- **[Claude Code](./Claude Code.md)**：在 AI agent 运行的关键节点自动执行脚本（Stop、SessionStart、PreToolUse 等 29 个事件）
- **Git**：commit、push 前后自动运行检查
- **插件系统**：保存文件、打开项目时触发扩展逻辑
- **前端**：按钮点击、页面加载时触发函数
- **智能家居**：定时、传感器触发自动化

### 生命周期

```
用户提问 → [PreToolUse Hook] → AI 调用工具 → [PostToolUse Hook] → AI 回复 → [Stop Hook]
              ↑ 可以拦截/阻止           ↑ 只通知不阻止        ↑ 可以强制继续
```

## 退出码规则 

| 退出码 | 含义 |
|--------|------|
| `0` | 放行——继续执行；stdout 的 JSON 作为决策依据 |
| `2` | **阻止**——动作被拦截；stderr 内容给 AI 看 |
| `1` 或其他 | 非阻塞错误——记录 stderr 首行，继续执行 |

## Hook JSON 输出格式速查

不同 Hook 事件对 stdout 输出的 JSON 格式有不同要求。**格式错误会导致 Hook 被静默拒绝**，不会报错——只能从行为异常中发现。

### 决策型 Hook（Stop、PreToolUse、UserPromptSubmit 等）

可阻止类 Hook 的 stdout JSON 使用 `decision` 字段：

```json
{"decision": "approve"}
{"decision": "block", "reason": "可选：阻止原因"}
```

| decision 值 | 含义 |
|-------------|------|
| `"approve"` | 放行/允许 |
| `"block"` | 阻止 |

> ⚠️ **常见错误**：写 `"decision": "allow"` 而非 `"decision": "approve"`。`"allow"` 不在 Stop Hook 的 schema enum 中（只有 `"approve"` 和 `"block"`），Hook 返回 `"allow"` 时会被拒绝。

### 上下文注入型 Hook（SessionStart）

SessionStart 是**通知型** Hook（不可阻止），不能使用 `decision` 字段。它通过 `hookSpecificOutput` 格式向会话注入额外上下文：

```json
{"hookSpecificOutput": {"hookEventName": "SessionStart", "additionalContext": "要注入给 AI 的上下文内容"}}
```

- `hookEventName`：必须填 `"SessionStart"`
- `additionalContext`：要注入到会话开头的文本（会出现在 system prompt 中）

> ⚠️ **常见错误**：对 SessionStart 使用 `{"decision": "allow"}` 格式。SessionStart 不支持 `decision` 字段，使用此格式会导致 Hook 被拒，且启动时会出现 `blocking error`。

### 快速对照表

| Hook 类型 | 正确格式 | 错误格式（会导致 Hook 被拒） |
|-----------|---------|--------------------------|
| Stop / PreToolUse / UserPromptSubmit 等决策型 | `{"decision": "approve"}` | `{"decision": "allow"}` ❌ |
| SessionStart（上下文注入型） | `{"hookSpecificOutput": {"hookEventName": "SessionStart", "additionalContext": "..."}}` | `{"decision": "allow"}` ❌ |

### 诊断技巧

当 Hook 不生效时，排查顺序：
1. 检查 stdout [JSON](./../../01-basics/数据格式与配置/JSON.md) 的 `decision` 值是否正确（`"approve"` 不是 `"allow"`）
2. 检查是否对不可阻止的 Hook 使用了 `decision` 格式（SessionStart 应改用 `hookSpecificOutput`）
3. 检查退出码（`0` = 放行，`2` = 阻止）
4. 手动运行 Hook 脚本，观察 stdout 输出是否符合预期格式

---

## 全部 29 个 Hook 事件

### 一、可阻止类（5 种 handler 全部支持：command / http / mcp_tool / prompt / agent）

| #   | 事件                      | 触发时机                                                    | 匹配依据                                  | 典型用途                        |
| --- | ----------------------- | ------------------------------------------------------- | ------------------------------------- | --------------------------- |
| 1   | **UserPromptSubmit**    | 用户提交 prompt 后、AI 处理前                                    | 不支持                                   | 关键词过滤、敏感内容拦截、记录日志           |
| 2   | **UserPromptExpansion** | Slash 命令或 skill 展开时（到 AI 之前）                            | 命令/skill 名称                           | 自定义展开逻辑                     |
| 3   | **PreToolUse**          | **任一工具执行前**                                             | 工具名（如 `Bash`、`Edit\|Write`、`mcp__.*`） | **主要的安全检查点**：限制可执行命令、可修改的文件 |
| 4   | **PermissionRequest**   | 权限对话框弹出时                                                | 工具名                                   | 自动授权或拒绝                     |
| 5   | **SubagentStop**        | Subagent 完成任务时                                          | Agent 类型                              | 收集子任务结果，触发下一步               |
| 6   | **TaskCreated**         | 创建后台任务时（实验性：需 `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`） | 不支持                                   | 任务编排                        |
| 7   | **TaskCompleted**       | 后台任务完成时（同上，实验性）                                         | 不支持                                   | 任务编排                        |
| 8   | **PostToolBatch**       | 一批并行工具调用全部完成后                                           | 不支持                                   | 批量结果处理                      |
| 9   | **Stop**                | AI 回复完成时                                                | 不支持                                   | 强制 AI 继续思考/输出               |

### 二、可阻止类（仅 command / http / mcp_tool，不支持 prompt / agent）

| # | 事件 | 触发时机 | 匹配依据 | 典型用途 |
|---|------|---------|---------|---------|
| 10 | **TeammateIdle** | 协作 Agent 空闲时 | 不支持 | 分配新任务 |
| 11 | **ConfigChange** | 配置文件在会话中发生变化时 | 配置来源 | 配置热重载 |
| 12 | **PreCompact** | 上下文压缩**前**（v2.1.105+） | 触发类型（`manual` / `auto`） | 压缩前保存关键状态 |
| 13 | **WorktreeCreate** | 创建 git worktree 隔离时 | 不支持 | 记录 worktree 信息 |
| 14 | **Elicitation** | MCP 服务器请求用户输入时 | MCP 服务器名 | 自动应答或提示 |
| 15 | **ElicitationResult** | 用户响应 MCP 输入请求后 | MCP 服务器名 | 处理用户输入结果 |

### 三、不可阻止类（通知型，全部 5 种 handler）

| # | 事件 | 触发时机 | 匹配依据 | 典型用途 |
|---|------|---------|---------|---------|
| 16 | **PostToolUse** | 工具成功执行**后** | 工具名 | 记录执行结果、性能统计 |
| 17 | **PostToolUseFailure** | 工具调用**失败**后 | 工具名 | 错误处理和重试逻辑 |

### 四、不可阻止类（通知型，仅 command / http / mcp_tool）

| #   | 事件                     | 触发时机                    | 匹配依据                  | 典型用途       |
| --- | ---------------------- | ----------------------- | --------------------- | ---------- |
| 18  | **PermissionDenied**   | 自动模式拒绝了工具调用             | 工具名                   | 记录被拒绝的操作   |
| 19  | **InstructionsLoaded** | CLAUDE.md 或规则文件加载完成 | 加载原因                  | 验证指令是否正确加载 |
| 20  | **Notification**       | Claude Code 发送通知时       | 通知类型                  | 自定义通知处理    |
| 21  | **SubagentStart**      | Subagent 任务开始时          | Agent 类型              | 记录子任务启动    |
| 22  | **StopFailure**        | 因 API 错误导致对话结束时         | 错误类型                  | 错误告警       |
| 23  | **CwdChanged**         | 工作目录变化时                 | 不支持                   | 记录目录切换     |
| 24  | **FileChanged**        | 被监控的文件变化时               | 文件名（如 `.envrc\|.env`） | 配置热加载      |
| 25  | **WorktreeRemove**     | Worktree 被移除时           | 不支持                   | 清理记录       |
| 26  | **PostCompact**        | 上下文压缩**完成**后            | 触发类型                  | 压缩后验证      |
| 27  | **SessionEnd**         | 会话结束时                   | 退出原因                  | 清理资源、记录总结  |

### 五、不可阻止类（仅 command / mcp_tool）

| # | 事件 | 触发时机 | 匹配依据 | 典型用途 |
|---|------|---------|---------|---------|
| 28 | **SessionStart** | 会话开始/恢复/清空/压缩时 | 会话来源（`startup` / `resume` / `clear` / `compact`） | 初始化环境 |
| 29 | **Setup** | [`/setup`](./Claude Code 命令参考.md) 命令执行时 | `init` 或 `maintenance` | 安装依赖、检查环境 |

---

## 完整生命周期顺序

```
Setup（仅 --init 或 --maintenance -p 时）

SessionStart → [每轮循环]:
    UserPromptSubmit / UserPromptExpansion →
        PreToolUse → PermissionRequest →
            PostToolUse / PostToolUseFailure →
                PostToolBatch → SubagentStart / SubagentStop →
                    TaskCreated / TaskCompleted →
                        Stop / StopFailure →
                            TeammateIdle →
                                PreCompact / PostCompact →
                                    SessionEnd

独立异步事件（随时可能触发）:
    Notification, ConfigChange, CwdChanged, FileChanged,
    InstructionsLoaded, WorktreeCreate, WorktreeRemove,
    Elicitation, ElicitationResult, PermissionDenied
```

---

## 实际配置示例

### 阻止修改关键文件（PreToolUse）

```bash
#!/bin/bash
# ↓ 匹配 Edit 或 Write 工具
if | "$CLAUDE_CODE_TOOL_NAME" == "Write"; then
    if schema.prisma"*; then
        echo "✋ 禁止修改数据库 schema 文件"
        exit 2  # 阻止
    fi
fi
exit 0  # 放行
```

### 自动拒绝危险命令（PreToolUse）

```bash
#!/bin/bash
if "$CLAUDE_CODE_TOOL_NAME" == "Bash"; then
    if echo "$CLAUDE_CODE_TOOL_INPUT" | grep -qE "rm -rf /|sudo|chmod 777"; then
        echo "⛔ 危险命令被拦截"
        exit 2
    fi
fi
exit 0
```

### 压缩前保存状态（PreCompact）

```bash
#!/bin/bash
if "$CLAUDE_CODE_MATCH_VALUE" == "auto"; then
    echo "{\"decision\":\"allow\",\"note\":\"auto-compact allowed\"}"
fi
exit 0
```

### WorktreeCreate + WorktreeRemove 配套使用（跟踪清理）

创建一个 `worktracker.py` 脚本，同时处理 worktree 的创建记录和移除清理：

```python
import json, os, sys
from pathlib import Path

TRACKING_FILE = Path.home() / ".claude" / "worktree_tracker.json"

def load():
    if TRACKING_FILE.exists():
        return json.loads(TRACKING_FILE.read_text())
    return {"worktrees": []}

def save(data):
    TRACKING_FILE.parent.mkdir(parents=True, exist_ok=True)
    TRACKING_FILE.write_text(json.dumps(data, indent=2))

action = sys.argv[1] if len(sys.argv) > 1 else ""

if action == "create":
    data = load()
    entry = {
        "path": os.environ.get("CLAUDE_CODE_CWD", ""),
        "created": os.popen("git rev-parse --abbrev-ref HEAD").read().strip() if os.path.exists(".git") else "",
        "pid": os.getpid()
    }
    data["worktrees"].append(entry)
    save(data)

elif action == "remove":
    data = load()
    cwd = os.environ.get("CLAUDE_CODE_CWD", "")
    data["worktrees"] = [w for w in data["worktrees"] if w.get("path") != cwd]
    save(data)
```

在 `.claude/settings.json` 中配置两个 Hook 共用同一个脚本：

```json
{
  "hooks": {
    "WorktreeCreate": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "python \".claude/hooks/worktracker.py\" --action create",
            "timeout": 10
          }
        ]
      }
    ],
    "WorktreeRemove": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "python \".claude/hooks/worktracker.py\" --action remove",
            "timeout": 10
          }
        ]
      }
    ]
  }
}
```

**WorktreeRemove 还能做什么清理：**

| 用途             | 实现方式                                             |
| -------------- | ------------------------------------------------ |
| 清理临时会话记录       | 删除 `.claude/hooks/sessions/` 中对应的 worktree 会话文件  |
| 清理 worktree 日志 | 从 `.claude/ingest_state.json` 去掉已删除 worktree 的条目 |
| 清理进程残留         | 如果 worktree 创建了后台进程，移除时杀掉                        |

**WorktreeRemove 的限制：**
- **不可阻止** — 无法阻止 worktree 被删除，只能做事后清理
- **仅支持 `command` / `http` / `mcp_tool`** — 不能用 `prompt` 或 `agent` 类型
- **异步触发** — 可能在主流程结束后才执行，不能依赖它做关键操作
- **匹配依据**：不支持 `match` 字段，只要 worktree 被移除就触发

---

## 关键用途总结

| 你想做什么 | 用哪个 Hook |
|------------|------------|
| 防止 AI 修改关键文件 | `PreToolUse` 匹配 `Edit\|Write` |
| 防止 AI 执行危险命令 | `PreToolUse` 匹配 `Bash` |
| 压缩前保存重要状态 | `PreCompact` |
| 记录每次工具调用 | `PostToolUse` |
| AI 答完后强制追加内容 | `Stop` |
| 初始化项目环境 | `SessionStart` |
| 清理会话结束时的工作 | `SessionEnd` |
| 自动接受/拒绝权限 | `PermissionRequest` |
| 热加载配置文件 | `ConfigChange` |

## 六个实战 Hook 玩法

来自社区的 6 个 Claude Code Hook 实战案例：

| #   | 玩法          | 用到的事件             | 干什么                                         |
| --- | ----------- | ----------------- | ------------------------------------------- |
| 1   | **权限弹窗提醒**  | PermissionRequest | 调用系统通知弹窗，切走窗口不怕 AI 卡住                       |
| 2   | **开机日程播报**  | SessionStart      | 打开 [Claude Code](./Claude Code.md) 时播报天气、飞书日程、元气问候              |
| 3   | **摘要卡片**    | PreCompact        | 上下文快被压缩时生成"AI 工作日记"，方便以后查找                  |
| 4   | **文件自动整理**  | 自定义               | 新文件丢进文件夹 → 自动识别内容 → 重命名 → 归类（Hook+Skill 组合） |
| 5   | **久坐提醒**    | 定时                | 每坐一小时弹窗提醒站起来活动                              |
| 6   | **长任务完成推送** | 任务完成时             | 通过 [Bark](./../../07-tools/Bark 推送工具.md) 推送到手机/手表，自定义声音       |

## 从 Hook 到 Loop

```
Prompt 解决的    → 一次对话
Skill 解决的     → 一类能力
Hook 解决的      → 一个时刻
Loop 解决的      → 把这些串起来的持续循环
```

未来 AI 工作流的方向是**事件驱动**：新的一天开始→自动启动，文件出现→自动处理，上下文快满→自动归档，任务完成→自动通知，一天结束→自动总结。AI 从一个被动聊天框，变成工作生活的一部分。

## 相关页面

- [代码模式：自动知识沉淀 Hook 系统](./../../04-code-patterns/代码模式：自动知识沉淀 Hook 系统.md) — 本知识库的实际 Hook 配置
- [Claude Code 命令参考](./Claude Code 命令参考.md) — `/hooks` 命令说明
- [harness 术语卡](./../../08-glossary/ai-与-llm-术语.md) — Hooks 是 Harness 的验证层 + 生命周期层
- [Git Hook 术语卡](./../../08-glossary/git-术语.md) — Git 领域的 Hook 应用
- [Webhook 术语卡](./../../08-glossary/http-与-api-术语.md) — 注意区分：Hook 是本地脚本，Webhook 是远程 [HTTP](./../../01-basics/网络与http/HTTP.md) 通知
- [Git Hooks vs Webhooks vs GitHub Actions](./../../06-comparisons/Git Hooks vs Webhooks vs GitHub Actions.md) — 三者的完整对比
- [Bark 推送工具](./../../07-tools/Bark 推送工具.md) — Hook 通知链路的推送工具
- [Claude Code loop vs goal](./../../06-comparisons/Claude Code loop vs goal.md) — Loop 是 Hook 的上层概念
- [plugin 术语卡](./../../08-glossary/工程与工具术语.md) — 插件常通过 Hook 注入逻辑
- [Claude Code 与 Harness Engineering 知识蒸馏](./../harness-与工作流/Claude Code 与 Harness Engineering 知识蒸馏.md)
