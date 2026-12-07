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

# Embedding

## 一句话解释

Embedding 是把文本变成数字向量的一种表示方法，方便程序比较“语义上像不像”。

## 它到底是什么

程序本身不懂“这两段话意思接近”，但如果把文本转成向量，就可以通过向量距离来近似判断语义相似度。

这就是很多语义搜索和 RAG 检索背后的关键技术之一。

## 为什么重要

- 很多向量数据库和语义搜索都依赖 embedding
- 你以后看到“向量检索”“相似度搜索”，大概率都和 embedding 有关
- 它是理解现代 AI 知识库系统的重要一环

## 最小例子

```text
“猫在睡觉” 和 “小猫正在休息” 的 embedding 可能会比较接近。
```

## 常见误解

- embedding 不是模型最终回答本身
- embedding 不是给人直接阅读的内容，而是给程序比较用的表示形式

## 相关工具或对象

- [RAG](./RAG.md)
- [Token](./../llm-基础/Token.md)

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- embedding 模型和聊天模型是同一种东西吗？
