---
type: concept
status: active
created: 2026-05-03
updated: 2026-05-03
source_count: 0
tags:
  - ai
  - agent
---

# Agent

## 一句话解释

Agent 可以理解成“会调用工具、会分步骤做事的 LLM 助手”。

## 它到底是什么

普通聊天模型更像一次性回答问题；而 agent 往往不只是回答，还会：

- 读取文件
- 搜索信息
- 调用 API
- 执行命令
- 根据结果继续下一步

所以 agent 更像一个带行动能力的系统，而不只是一个会说话的模型。

## 为什么重要

- 现在很多 AI 编程工具，本质上都在做 agent
- 你以后和 [Claude Code](./../../03-agent-architecture/claude-code-实践/Claude Code.md)、[OpenCode](./../../07-tools/OpenCode.md)、Cursor 这类工具协作，本质上就是在和 agent 协作
- 理解 agent，有助于理解为什么“知识库”“工具”“上下文管理”会变得重要

## 最小例子

```text
用户说：帮我读这个文件并总结。
Agent：先读取文件，再分析内容，最后输出总结。
```

## 常见误解

- agent 不等于“更聪明的聊天机器人”这么简单
- agent 的强大之处常常来自工具和流程，而不只是模型本身

## 相关工具或对象

- [Prompt](./../llm-基础/Prompt.md)
- [MCP](./MCP.md)
- [API](./../../01-basics/网络与http/API.md)

## 相关来源

- [02 Wiki/Syntheses/LLM Wiki](./../检索与知识/LLM Wiki.md)

## 我还想继续弄懂的问题

- workflow 和 agent 的边界在哪里？
