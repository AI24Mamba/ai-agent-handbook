---
type: comparison
status: active
created: 2026-06-14
updated: 2026-06-14
tags:
  - comparison
  - claude-code
  - automation
  - commands
---

# Claude Code `/loop` vs `/goal`

## 一句话区别

> **`/goal` = 条件驱动**（"一直干，直到达成目标"）  
> **`/loop` = 间隔驱动**（"每隔一段时间，跑一次这个任务"）

它们解决的是**不同的问题**，不是同一件事的两个版本。

---

## 核心对比表

| 维度            | `/goal`                    | `/loop`                         |
| ------------- | -------------------------- | ------------------------------- |
| **组织原则**      | 收敛（条件驱动）                   | 节拍（时间驱动）                        |
| **下一轮什么时候开始** | 上一轮**一结束**立即开始             | **时间间隔到了**才开始                   |
| **什么时候停止**    | 条件达成（或你清除 goal）            | 你手动停止 / 7 天自动过期 / Claude 判断无需继续 |
| **最适合**       | 有可验证终态的任务                  | 轮询、监控、周期性杂务                     |
| **费用模式**      | 轮数 × 每轮模型费用                | 频率 × 每轮模型费用                     |
| **间隔控制**      | 无                          | 固定 [cron](./../08-glossary/工程与工具术语.md) 或动态（1 分钟～1 小时）          |
| **逃逸 / 预算控制** | 在条件里写 `stop after N turns` | 7 天自动过期，Esc 取消                  |
| **会话范围**      | 是——`--resume` 恢复后仍在        | 是——未过期前 `--resume` 恢复           |
| **最低版本**      | v2.1.139+                  | v2.1.72+                        |
| **实现机制**      | 每轮结束后用 Haiku 模型检查条件是否满足    | 按时间间隔重新触发 prompt                |
| **是否支持嵌套**    | 可以放在 `/loop` 里             | 可以包裹 `/goal`                    |

---

## 各自怎么工作的

### `/goal` 工作机制

1. 你输入一个**完成条件**（比如"所有测试通过"）
2. Claude 开始干活
3. 每轮结束后，一个轻量模型（默认 Haiku）**自动检查条件是否满足**
4. 不满足→自动开始下一轮；满足→停止，告诉你"目标达成"
5. 你也可以在条件里加上 `stop after N turns` 做预算控制

本质上是一个**自动驾驶模式**：你不需要在每轮结束后说"继续"，它自己判断要不要继续。

### `/loop` 工作机制

1. 你输入一个**时间间隔** + **要执行的 prompt**
2. Claude 跑完一轮后进入**休眠**
3. 时间到了→自动唤醒→再跑一轮→再休眠
4. 你可以随时按 Esc 中断
5. 最长自动运行 7 天后过期

本质上是一个**定时任务调度器**：它关心的是"按时执行"，而不是"有没有做完"。

---

## 实战案例

### 🎯 `/goal` 实战案例

| 场景 | 命令 |
|------|------|
| **修好所有测试** | `/goal all tests pass and lint is clean` |
| **从零到上线一个 PR** | `/goal a PR is open and every CI check passes — implement, test, push, open PR, fix CI until green; stop after 10 turns` |
| **达到覆盖率目标** | `/goal test coverage is at least 80% with all tests passing; stop after 12 turns` |
| **新建一个 API 端点** | `/goal the /users endpoint returns 200 with a paginated JSON body, all tests pass, lint is clean` |
| **清理草稿代码** | `/goal the recent diff is clean and convention-aligned — review for debug code, dead branches, fix until lint + test passes; stop after 4 turns` |
| **修复构建** | `/goal npm run build exits 0 — run build, fix first error, repeat; stop after 10 turns` |

### 🔁 `/loop` 实战案例

| 场景 | 命令 |
|------|------|
| **轮询部署状态** | `/loop 5m check if the deployment finished and tell me what happened` |
| **盯一个 PR** | `/loop 20m check PR #1234 — if CI fails, fix it; if review pending, summarize what's needed` |
| **盯所有 PR** | `/loop 15m check every open PR labeled 'codex-watch' — fix CI failures, rebase, nudge if review pending` |
| **等 CI 结果** | `/loop 10m run gh pr checks 1234; if all pass, tell me ready to merge; if any fail, summarize why` |
| **动态间隔（不用给具体时间）** | `/loop check whether CI passed and address any review comments`（Claude 自动选 1 分钟～1 小时间隔） |
| **消灭不稳定测试** | `/loop run test suite 20 times, fix intermittent failures, don't stop until 5 consecutive green runs` |
| **日常维护** | 不传 prompt（自动跑内置维护 agenda） |

---

## 🔗 组合拳：最强大的用法

高级用户最常用的模式是**把两者嵌套**：

```
/loop 30m /goal all PR review comments resolved via /review, stop after 10 turns
```

意思：**每 30 分钟检查一下 PR，如果有 review 意见就改，改完为止**。

- `/loop` 负责：按节奏醒来看看
- `/goal` 负责：一旦条件满足就停，不浪费钱

另一个常见组合工作流：

1. **先用 `/goal` 生成初稿**：`/goal write a user registration API with validation, tests passing, stop after 8 turns`
2. **再用 `/loop` 持续打磨**：`/loop 10m review the code I just wrote and suggest improvements; stop when no new actionable suggestions for 2 consecutive cycles`

---

## 如何选择

### 选 `/goal` 当：
- 你知道**终点长什么样**（"测试全过"、"部署完成"、"覆盖率 80%"）
- 任务可能需要**不确定的轮数**
- 你想让 Claude **一口气干完**不管时间
- 你不想手动控制"继续/停止"

### 选 `/loop` 当：
- 你不知道终点在哪，但需要**定期检查状态**
- 你在**等外部事件**（CI 跑完、部署完成、PR 有评论）
- 你想**持续监控**某个状态
- 任务本身不重，但需要**持久存在**

### 选 `组合拳` 当：
- **既要定期检查，又要检查到就做完**
- 上一个循环留下的工作，下一个循环继续

---

## ⚠️ 费用注意事项

这两个命令都可能**消耗大量 token**，需要注意：

- `/goal` 一轮紧接一轮，如果不设 `stop after N turns`，可能一口气跑很多轮
- `/loop` 虽然每轮之间有间隔，但如果间隔太短（比如 `/loop 2m`），一天下来也能跑几百轮
- 官方建议：能用事件驱动（webhook/Monitor tool）就不要用轮询，非要轮询也要给合理间隔

**成本控制黄金法则：**
1. `/goal` 永远加 `stop after N turns` 兜底
2. `/loop` 间隔不要太短，5 分钟以下很少有场景真正需要
3. 组合使用时，内层 `/goal` 的 `stop after N` 是真正的救命稻草

---

## 相关页面

- [Claude Code - 命令速查](./../03-agent-architecture/claude-code-实践/Claude Code - 命令速查.md)
- Claude Code 完整命令参考
- [Claude Code 大型代码库最佳实践](./../appendix/Claude Code 大型代码库最佳实践.md)
- [Claude Code 与 Harness Engineering 知识蒸馏](./../03-agent-architecture/harness-与工作流/Claude Code 与 Harness Engineering 知识蒸馏.md)
- [harness 术语卡](./../08-glossary/ai-与-llm-术语.md)
- [Claude Code - 实战技巧](./../03-agent-architecture/claude-code-实践/Claude Code - 实战技巧.md)
