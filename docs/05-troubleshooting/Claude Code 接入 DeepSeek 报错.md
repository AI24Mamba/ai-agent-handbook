---
type: query
status: active
created: 2026-09-12
updated: 2026-09-12
tags:
  - error
  - claude-code
  - api
  - deepseek
---

# Claude Code 接入 DeepSeek 报错

## 一句话总结

用 [Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md) 接第三方模型（DeepSeek）时，会同时冒出两条信息：一条「模型目录警告」是**无害的**，一条「Connection refused」是**偶发网络问题**。真正要解决的是后者。

## 报错原文

```text
"deepseek-v4-pro" isn't described by this version's model catalog; update Claude Code,
or map it with behavesAs on a modelPicker row (or modelOverrides, if it is a provider id
of a model this version knows). Until then auto-compact keeps this session within 200k
tokens (the context window it assumes); if the model accepts more, append [1m] to the
model name for 1M, or set CLAUDE_CODE_MAX_CONTEXT_TOKENS to its real window;
CLAUDE_CODE_DISABLE_UNKNOWN_MODEL_WINDOW_ENFORCEMENT=1 restores the previous
wait-for-the-API behavior.

API Error: Connection refused — a firewall or proxy may be blocking it (ConnectionRefused)
```

## 发生场景

- 用 Claude Code 通过 [环境变量（environment variable）](./../01-basics/数据格式与配置/环境变量（environment variable）.md) 接入第三方模型（这里是 DeepSeek 的 Anthropic 兼容接口，`ANTHROPIC_BASE_URL=https://api.deepseek.com/anthropic`）
- 模型名是自定义的（`deepseek-v4-pro`），不在 Claude Code 内置的「模型名单」里

## 原因（两条报错是两个独立问题）

1. **模型目录警告（无害）**：Claude Code 自带的模型名单（model catalog）里没有 `deepseek-v4-pro` 这个名字，所以它不知道这个模型的真实 [Context Window](./../02-ai-concepts/llm-基础/Context Window.md) 有多大，默认按 200k 估算。这只影响 auto-compact（长对话自动压缩）的判断，不影响正常对话。
2. **Connection refused（这才是真报错）**：那一瞬间没连上 DeepSeek 服务器。通常是防火墙/安全软件（火绒、360、Windows Defender）瞬间拦截，或网络抖动，是偶发的。

## 解决方法

**先确认网络通不通**（排除偶发，判断是不是配置错了）：

```bash
curl -m 15 -o /dev/null -w "%{http_code}" https://api.deepseek.com/anthropic
# 返回 401 表示服务器在线（没带 token 的正常响应）
```

**消除模型目录警告**（三选一，按省事程度排）：

1. 最省事——加环境变量，让 Claude Code 别猜窗口，等 API 自己返回真实大小：
   ```json
   // .claude/settings.json
   { "env": { "CLAUDE_CODE_DISABLE_UNKNOWN_MODEL_WINDOW_ENFORCEMENT": "1" } }
   ```
2. 如果知道真实窗口——设 `CLAUDE_CODE_MAX_CONTEXT_TOKENS=<真实窗口>`
3. 如果支持 100 万窗口——模型名写成 `deepseek-v4-pro[1m]`

**Connection refused 的应对**：

- 直接重试，八成就好
- 反复出现的话，去防火墙/安全软件给 `claude.exe` 加白名单

## 下次怎么避免

- 改完环境变量要**重启会话**才生效（环境变量是程序启动时读的）
- 看到「model catalog」警告先别慌，它只是窗口估算警告，不是功能坏了
- 看到「Connection refused」优先排查网络/防火墙，别先怀疑模型坏了
- 排查网络时用 `curl` 实测连通性，比盯着报错猜更快

## 相关页面

- [环境变量（environment variable）](./../01-basics/数据格式与配置/环境变量（environment variable）.md)
- [Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md)
- [Context Window](./../02-ai-concepts/llm-基础/Context Window.md)
- [401 Unauthorized](./401 Unauthorized.md)
- [API](./../01-basics/网络与http/API.md)
