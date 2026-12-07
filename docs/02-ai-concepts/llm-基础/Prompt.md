---
type: concept
status: active
created: 2026-05-03
updated: 2026-05-03
source_count: 0
tags:
  - ai
  - llm
---

# Prompt

## 一句话解释

Prompt 就是你给模型的输入说明。

## 它到底是什么

你希望模型做什么、按照什么格式回答、参考哪些信息，通常都通过 prompt 告诉它。

Prompt 不只是“提问一句话”，也可以包含角色说明、上下文、输出格式要求、示例等。

## 为什么重要

- 同一个模型，prompt 不同，结果差别可能很大
- 写 AI 应用时，prompt 往往是核心逻辑的一部分
- 看懂 AI 代码时，经常会看到长字符串、多段说明、模板文本，这些通常就是 prompt

## 最小例子

```text
请把下面这段文字总结成 3 个要点。
```

## 常见误解

- prompt 不是“越长越好”
- prompt 也不是“随便写一句话就一定稳定”

## 相关工具或对象

- [Token](./Token.md)
- [Context Window](./Context Window.md)
- [Agent](./../agent-与工具/Agent.md)

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- system prompt 和 user prompt 有什么区别？
