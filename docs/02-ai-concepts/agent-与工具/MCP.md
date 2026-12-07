---
type: concept
status: active
created: 2026-05-03
updated: 2026-05-03
source_count: 0
tags:
  - ai
  - tooling
---

# MCP

## 一句话解释

MCP 是一种让 LLM 更规范地调用外部工具和数据源的协议。

## 它到底是什么

MCP 是 `Model Context Protocol` 的缩写。

可以把它理解成一套“标准接口规则”，让模型或 agent 更容易连接外部能力，比如：

- 搜索知识库
- 读取数据库
- 调用本地工具
- 访问第三方服务

## 为什么重要

- 它让“模型连接工具”这件事更标准化
- 你以后看到 Claude Desktop、[Claude Code](./../../03-agent-architecture/claude-code-实践/Claude Code.md)、Cursor 等工具接 MCP server，本质上是在接外部能力
- 对 AI 时代开发来说，MCP 是很值得尽早建立概念的词

## 最小例子

```text
模型 -> MCP server -> 搜索本地知识库 -> 返回结果
```

## 常见误解

- MCP 不是某一个具体工具，它更像一种协议或标准
- 会用 MCP 不代表一定要先自己写 MCP server

## 相关工具或对象

- [Agent](./Agent.md)
- [API](./../../01-basics/网络与http/API.md)

## 相关来源

- [02 Wiki/Syntheses/LLM Wiki](./../检索与知识/LLM Wiki.md)

## 我还想继续弄懂的问题

- MCP 和普通 API 调用在使用感受上有什么不同？
