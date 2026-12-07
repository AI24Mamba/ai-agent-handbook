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

# Token

## 一句话解释

Token 是模型处理文本时使用的基本计数单位，不完全等于“一个字”或“一个单词”。

## 它到底是什么

模型不会直接把整段话当成一个整体理解，而是会先把文本切分成更小的片段来处理，这些片段就叫 token。

不同语言、不同写法，拆出来的 token 数量会不同。

## 为什么重要

- 模型价格通常按 token 计费
- 模型一次能处理多少内容，受 token 限制
- 提示词太长、上下文太多、输出太长，都和 token 有关

## 最小例子

```text
Hello world
```

这句话会被拆成若干 token，但不一定正好等于两个英文单词。

## 常见误解

- token 不是字符数
- token 也不一定等于单词数

## 相关工具或对象

- [Prompt](./Prompt.md)
- [Context Window](./Context Window.md)
- [API](./../../01-basics/网络与http/API.md)

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- 中文和英文在 token 计费上差异大吗？
