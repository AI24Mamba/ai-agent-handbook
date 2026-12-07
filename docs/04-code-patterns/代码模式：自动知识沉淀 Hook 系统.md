---
type: concept
status: active
created: 2026-06-02
updated: 2026-06-29
tags:
  - code-pattern
  - hooks
  - claude-code
  - knowledge-base
  - automation
---

# 代码模式：自动知识沉淀 Hook 系统

## 适用场景

当你想让 Claude Code 在每轮对话后**自动检测**是否有值得保存的知识，并在知识分累积到阈值时**自动触发**知识库更新。

## 触发决策树（v2，2026-06-29）

Stop Hook 每次触发时按以下优先级判断是否要触发 `/ingest`：

```
每个回复 → Stop Hook 评分
              │
              ├─ 🥇 force_trigger（25轮未沉淀 + 有≥4分）→ Block + /ingest
              ├─ 🥈 clippings_trigger（Clippings/ 有≥3个.md文件 + 冷却达标）→ Block + /ingest
              ├─ 🥉 should_trigger（累积知识分 ≥12 + 冷却达标）→ Block + /ingest
              └─ 以上都不满足 → allow（继续对话）

会话结束 → SessionEnd Hook
              ├─ session_ingested=True → 跳过保存（知识已实时沉淀）
              └─ session_ingested=False → 保存转录到 00 Inbox/
新会话开始 → SessionStart Hook → 检查 pending_sessions
```

### 三种触发条件

| 触发器 | 条件 | 优先级 | 提示消息 |
|--------|------|--------|---------|
| **force_trigger** | ≥25 轮未沉淀 + 累积 ≥4 分 | 🥇 最高 | "已经进行了 N 轮对话..." |
| **clippings_trigger** | Clippings/ 有 ≥3 个 `.md` + 冷却达标 | 🥈 | "📰 Clippings 文件夹里有 N 篇待处理文章" |
| **should_trigger** | 累积知识分 ≥12 + 冷却达标 | 🥉 默认 | "本轮对话积累了 N 分的新知识" |

冷却机制：两次触发至少间隔 `MIN_TURN_GAP=4` 轮，防止频繁骚扰。

## 架构图（原始）

## 完整文件结构

```
.claude/
├── settings.json              ← Hook 配置
├── commands/
│   └── ingest.md              ← /ingest 命令（知识沉淀工作流）
└── hooks/
    ├── stop.py                ← Stop Hook 入口
    ├── session_end.py         ← SessionEnd Hook 入口
    ├── session_start.py       ← SessionStart Hook 入口
    └── lib/
        ├── config.py          ← 路径和评分阈值
        ├── state_manager.py   ← 状态机
        ├── heuristics.py      ← 消息评分引擎
        └── session_log.py     ← 滚动日志
```

## settings.json 配置

```json
{
  "hooks": {
    "Stop": [{
      "hooks": [{
        "type": "command",
        "command": "python \".claude/hooks/stop.py\"",
        "timeout": 30
      }]
    }],
    "SessionEnd": [{
      "hooks": [{
        "type": "command",
        "command": "python \".claude/hooks/session_end.py\"",
        "timeout": 30
      }]
    }],
    "SessionStart": [{
      "hooks": [{
        "type": "command",
        "command": "python \".claude/hooks/session_start.py\"",
        "timeout": 30
      }]
    }]
  }
}
```

## Stop Hook 评分引擎

评分引擎用**纯规则匹配**判断一条消息是否包含有价值知识（不需要调 LLM）：

### 加分项

| 特征          | 分值  | 说明              |
| ----------- | --- | --------------- |
| 有 `##` 标题结构 | +4  | 说明消息有组织         |
| 超过 5 个列表项   | +3  | 说明信息量大          |
| 包含代码块       | +3  | 说明有可操作内容        |
| 英文术语 + 中文解释 | +4  | 说明在做概念教学        |
| 回答用户问题的标记   | +2  | "换句话说"、"简单来说" 等 |
| 消息超过 500 字  | +2  | 长度奖励            |

### 直接拒绝（score = -100）

- 以 "让我来..." / "我先..." / "Let me..." 开头
- 消息 < 150 字
- 错误回溯输出

### 触发阈值

- `KNOWLEDGE_SCORE_THRESHOLD = 12`：累积分 >= 12 时触发
- `MIN_TURN_GAP = 4`：两次触发至少间隔 4 轮
- `MAX_TURNS_WITHOUT_INGEST = 25`：强制触发上限
- `CLIPPINGS_TRIGGER_COUNT = 3`：Clippings 累积 N 篇时触发

## 状态机（防死循环）

```python
@dataclass
class IngestState:
    phase: str              # "idle" | "ingesting"
    current_score: int      # 当前累积知识分
    current_turn_count: int # 当前会话轮数
    last_ingest_turn: int   # 上次触发时的轮数
    pending_sessions: list  # 未处理的会话记录列表
```

**防死循环机制：**
1. **状态机** — Stop 第一次触发时设置 `phase = "ingesting"`，下一轮 Stop 检测到后清除标记并 allow
2. **回合冷却** — `last_ingest_turn` 确保 MIN_TURN_GAP 内不会再次触发
3. **锁文件** — `.claude/INGEST_LOCK` 5 分钟超时保护

## 补充说明：阻塞 ≠ 自动执行

一个常见的误解是以为 Hook 会**自动运行 `/ingest` 命令**。实际上 Hook 只做一件事：**阻塞 + 显示提示文字**。

### 为什么设计成这样

| 如果自动执行 `/ingest` | 如果只阻塞 + 提示 |
|------------------------|-------------------|
| 聊天中途被强制打断 | 用户控制沉淀时机 |
| 可能在讨论一半时错误写页面 | 确认后再写入知识库 |
| 安全风险（Hook 自动写文件到 vault） | 用户始终有最终决定权 |
| AI 可能在错误上下文里创建内容 | AI 看到提示后主动执行，上下文完整 |

### 谁来执行 `/ingest`

```
Stop Hook → 评分达标 → block + 显示 "请运行 /ingest"
                            ↓
                     Claude 看到提示 → 主动调用 Skill("ingest")
                            ↓
                     按 ingest.md 工作流执行：去重 → 写页面 → 更新索引
```

**Hook 只管"提醒"，Claude 负责"执行"。** 看到 Stop 提示后，Claude 应该主动运行 `/ingest`，不等用户打字。

### 空轮问题

"Continue"、"好的"之类的空轮会中断知识分积累节奏。如果中间夹了多轮对话但知识分散在多条消息中，需要等待 Stop 自然触发——或者用户直接说 `/ingest` 手动触发。

## SessionEnd：保存会话记录

```python
# 输入：stdin JSON {"reason": "...", "session_id": "..."}
# 输出：00 Inbox/Session YYYY-MM-DD-HHMMSS.md

transcript = f"""---
type: source
status: draft
tags: [session-transcript, pending-ingest]
---

# 会话记录 {timestamp}

## 对话内容
{rolling_log_content}
"""
```

## SessionStart：提醒待处理

```python
# 输入：stdin JSON {"source": "startup"}
# 如果有 pending_sessions 非空 → block + 提醒运行 /ingest
# 如果没有 → allow
```

## 每部分在干什么

- **`config.py`**：所有魔法数字（阈值、分权、路径）集中管理
- **`state_manager.py`**：[JSON](./../01-basics/数据格式与配置/JSON.md) 文件的原子读写，状态转换
- **`heuristics.py`**：纯规则的评分逻辑，不调 LLM
- **`session_log.py`**：追加式滚动日志
- **`stop.py`**：每轮触发，评分 + 决策
- **`session_end.py`**：会话结束时触发的快照保存
- **`session_start.py`**：新会话时提醒用户

## 哪些地方可以替换

- **评分权重**：修改 `config.py` 中的 `SCORE_*` 常量
- **触发阈值**：修改 `KNOWLEDGE_SCORE_THRESHOLD`（当前 12）
- **冷却时间**：修改 `MIN_TURN_GAP`（当前 4 轮）
- **评分规则**：在 `heuristics.py` 中添加新的正则模式
- **Hook 脚本语言**：[Python](./../07-tools/Python.md) 可替换为 Node.js/Bash，改 `settings.json` 中的 `command` 字段即可

## 相关概念

- [Claude Code Hooks 参考](./../03-agent-architecture/claude-code-实践/Claude Code Hooks 参考.md) — 全部 29 个 Hook 事件详解
- [Claude Code Hooks 参考](./../03-agent-architecture/claude-code-实践/Claude Code Hooks 参考.md) — Hook 概念 + 29 事件全表 + 实战玩法
- [Claude Code 命令参考](./../03-agent-architecture/claude-code-实践/Claude Code 命令参考.md) — `/hooks` 命令
- [Claude Code 与 Harness Engineering 知识蒸馏](./../03-agent-architecture/harness-与工作流/Claude Code 与 Harness Engineering 知识蒸馏.md) — Harness 系统方法论

## 扩展 ingest 工作流

`/ingest` 命令定义在 `.claude/commands/ingest.md` 中，本质上是一个**可编程的工作流文件**——AI 执行 `/ingest` 时会逐条按里面的说明操作。

这意味着你可以通过编辑 `ingest.md`，在知识沉淀的**末尾追加后处理步骤**，例如：

- **清理来源文件**：知识提取完成后，删除 `Clippings/` 中已处理的原始文件，避免堆积
- **发送通知**：沉淀完成后发一条 Slack/Telegram 消息通知你
- **触发下游操作**：比如重新生成导航地图、运行 lint 检查、或更新外部索引
- **数据统计**：记录本次沉淀新增/更新了多少页面，汇总到月度统计

### 实现方法

直接在 `ingest.md` 末尾加新步骤即可。AI 会按顺序执行：

```markdown
## N. 后处理步骤名称

在这里写 AI 需要执行的操作说明，包括：
- 什么条件下执行
- 安全边界（比如"不确定的文件留着不动"）
- 具体命令（Bash、文件操作等）
```

AI 会理解这些说明并准确执行，不需要改 Python Hook 脚本。

### 与 Hook 的关系

```
Stop Hook 触发沉淀（评分达标）
  → /ingest 命令启动
    → 步骤 1-5：提取知识、去重、写页面、更新索引
    → 步骤 6-N：后处理（清理、通知、统计等） ← 可自由扩展
  → 完成
```

Hook 只管"触发"，`ingest.md` 管"怎么做"。两者职责分离，扩展时互不干扰。

### Clippings 自动触发闭环（v2 新增）

```
Obsidian Clipper 捕获网页 → Clippings/*.md
    → 攒到 3 篇 → Stop Hook 检测 clippings_count >= 3
    → 触发 /ingest → AI 读文章 → 提取知识 → 去重 → 写入 wiki
    → 步骤 6 清理已处理的 Clippings 文件 ✅
    → 文件归零 → 不再触发（直到下次攒够 3 篇）
```

整个过程全自动：你只管用 Clipper 收藏文章，系统自己处理、自己清理。

## Windows 实战踩坑记录

实际在 Windows (中文版) 上部署这套系统时遇到了几个编码问题，以下已全部修复：

### 坑 1：stdout 中文/emoji 输出乱码

**现象**：Hook 脚本输出 [JSON](./../01-basics/数据格式与配置/JSON.md) 中的 emoji（如 📚）或中文时，抛出 `UnicodeEncodeError: 'gbk' codec can't encode character`

**原因**：Windows 中文版的 `sys.stdout.encoding` 默认是 `'gbk'`，不支持 emoji 和部分 Unicode 字符。

**修复**：在每个 Hook 入口脚本开头强制 UTF-8 输出：

```python
import sys
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
```

### 坑 2：stdin 读取 [JSON](./../01-basics/数据格式与配置/JSON.md) 时出现 surrogate 字符

**现象**：`json.loads(sys.stdin.read())` 抛出 `UnicodeDecodeError`，[JSON](./../01-basics/数据格式与配置/JSON.md) 中包含 `\udcaa` 等 surrogate 字符。

**原因**：Windows 管道传输时可能产生 surrogate 字符，`sys.stdin.read()` 默认编码无法处理。

**修复**：改用 buffer 读取并显式指定 surrogateescape：

```python
raw = sys.stdin.buffer.read().decode("utf-8", errors="surrogateescape")
hook_input = json.loads(raw)
# 清理可能残留的 surrogate 字符
message = message.encode("utf-8", errors="surrogateescape").decode("utf-8", errors="replace")
```

### 坑 3：中文消息被误判为"确认语"而直接拒绝

**现象**：120~140 字的短中文知识消息（如"## 什么是 [Token](./../02-ai-concepts/llm-基础/Token.md)"）在 `_is_acknowledgment()` 中被直接拒绝，无法累积知识分。

**原因**：原 `MIN_MESSAGE_LENGTH = 150` 是按英文设置的——中文更紧凑，约 100 中文字能承载的信息量相当于 200+ 英文字符。

**修复**：
1. `MIN_MESSAGE_LENGTH` 从 150 降到 80
2. `_is_acknowledgment()` 增加结构化检测：有 `##` 标题或代码块的消息不再按长度拒绝，只在纯文本短消息（< 50 字）上做确认语判断

```python
def _is_acknowledgment(text: str) -> bool:
    stripped = text.strip()
    # 有标题结构 → 不是确认语
    if re.search(r"^#{2,4}\s+", stripped, re.MULTILINE):
        return False
    # 有代码块 → 不是确认语
    if "```" in stripped:
        return False
    # 匹配确认语模式
    if RE_ACK.match(stripped):
        return True
    # 只有纯文本且很短 (< 50 字) 才按长度拒绝
    if len(stripped) < 50:
        return True
    return False
```

### 坑 4：子进程测试时 stdout 编码冲突

**现象**：用 `subprocess.run()` 测试 Hook 脚本时，`_readerthread` 崩溃：`UnicodeDecodeError: 'gbk' codec can't decode byte 0xac`

**原因**：Hook 脚本已通过 `reconfigure` 输出 UTF-8，但 `subprocess.run()` 的 reader 线程仍用系统 GBK 解码。

**修复**：测试框架用 `encoding="utf-8"` + 环境变量 + **内联导入**（直接 `import hook 模块` 测试逻辑，绕过子进程的编码问题）：

```python
# 方式 A（稳定）：直接导入测试 Hook 库逻辑
sys.path.insert(0, '.claude/hooks')
from lib.heuristics import score_message
from lib.state_manager import load_state, save_state
score, cat = score_message(test_message)  # 无需子进程

# 方式 B（需额外配置）：subprocess 必须指定编码
result = subprocess.run(
    ["python", script],
    input=json.dumps(data, ensure_ascii=False),
    capture_output=True,
    encoding="utf-8",        # ← 必须
    errors="replace",         # ← 推荐
    env={"PYTHONIOENCODING": "utf-8", **os.environ},
)
```

## 补充说明：会话记录的生命周期与清理

### 自动跳过（v2，2026-06-29）

当 Stop Hook 自动触发 `/ingest` 时，`state_manager.py` 会设置 `session_ingested = True`。会话结束时，`session_end.py` 检查这个标志：

```
Stop Hook 触发 /ingest → mark_ingesting() → session_ingested = True
    ↓
AI 执行 /ingest → 知识已写入 wiki
    ↓
会话结束 → SessionEnd → 读 state.session_ingested
    ↓
True → 跳过保存转录 + 跳过添加到 pending_sessions ✅
False → 照常保存转录（手动 /ingest 的情况）
```

**核心逻辑**：既然知识已经在对话中实时沉淀完了，就没必要再保存一份完整转录。

### 手动 /ingest 的情况

当 `/ingest` 是你手动输入的（没有 Stop Hook 触发），`session_ingested` 保持 `False`，SessionEnd 仍会照常保存转录。这是故意设计的——手动触发时系统无法确定你是否处理了整轮对话的全部知识。

### 旧积压文件的清理

如果 `00 Inbox/` 中仍有旧的 session 文件（比如从 v1 系统遗留的），在 `/ingest` 执行时检查其内容是否已被现有 wiki 页面覆盖——已覆盖的可以安全删除。

## 相关页面

- 代码模式导航
- index
