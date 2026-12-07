---
type: concept
status: active
created: 2026-05-03
updated: 2026-05-03
source_count: 0
tags:
  - ai
  - prompt
---

# System Prompt

## 一句话解释

System [Prompt](./Prompt.md) 是在对话最开始给模型的一层高优先级行为说明。

## 它到底是什么

在很多聊天或 agent 系统里，除了用户输入，还会有一段系统级说明，用来定义模型的角色、边界、风格、规则和目标。这段说明就叫 system prompt。

## 为什么重要

- 它会影响模型整体行为，而不只是单次回答
- 很多 AI 应用的“产品逻辑”其实一部分就写在 system prompt 里
- 理解它，能帮助你分清“用户说了什么”和“系统要求模型怎么做”

## 最小例子

```text
你是一名面向初学者的中文 AI 代码老师，回答要尽量通俗。
```

## 常见误解

- system prompt 不是万能控制器，模型仍然可能偏离
- 它不是普通用户每次都能直接看到的内容

## 相关工具或对象

- [Prompt](./Prompt.md)
- [Agent](./../agent-与工具/Agent.md)
- [模型（model）](./模型（model）.md)

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- system prompt、developer prompt、user prompt 的优先级关系是什么？
