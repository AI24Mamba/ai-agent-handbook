---
type: concept
status: active
created: 2026-05-03
updated: 2026-05-03
source_count: 0
tags:
  - ai
  - retrieval
---

# RAG

## 一句话解释

RAG 是一种先找资料、再让模型回答的工作方式。

## 它到底是什么

RAG 是 `Retrieval-Augmented Generation` 的缩写，常译为“检索增强生成”。

它的基本流程是：

1. 先从资料库里找出相关内容
2. 把这些内容连同问题一起发给模型
3. 让模型基于这些资料生成答案

## 为什么重要

- 当模型本身不知道最新信息时，RAG 可以把外部资料带进来
- 很多知识库、客服、文档问答系统都在用 RAG
- 理解 RAG，有助于理解为什么 Karpathy 提出“[LLM Wiki](./LLM Wiki.md)”这种替代或补充思路

## 最小例子

```text
问题 -> 检索相关文章片段 -> 把片段交给模型 -> 生成回答
```

## 常见误解

- RAG 不是“模型自己突然知道了资料”，而是把资料临时塞进上下文
- RAG 不是所有场景的最佳答案，有时维护好的 wiki 更适合长期知识积累

## 相关工具或对象

- [Context Window](./../llm-基础/Context Window.md)
- [Embedding](./Embedding.md)
- [LLM Wiki](./LLM Wiki.md)

## 相关来源

- [02 Wiki/Syntheses/LLM Wiki](./LLM Wiki.md)

## 我还想继续弄懂的问题

- RAG 和自己维护的 wiki，到底分别适合什么场景？
