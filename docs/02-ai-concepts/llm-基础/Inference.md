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

# Inference

## 一句话解释

Inference 就是模型真正“运行起来并给出结果”的过程。

## 它到底是什么

模型训练完成后，真正被用户调用、根据输入生成输出的过程，通常叫 inference，中文常说“推理”或“推断”。

比如你把 prompt 发给模型，模型返回答案，这一整次生成过程就属于 inference。

## 为什么重要

- 很多 AI 工程问题，如延迟、成本、吞吐量，都发生在 inference 阶段
- 你以后看到“推理速度”“推理成本”“推理服务”，都是在说这一步

## 最小例子

```text
输入 prompt -> 模型运行 -> 输出回答
```

## 常见误解

- inference 不是训练模型
- 这里的“推理”不等于人类严格逻辑推理，而是模型生成结果的运行过程

## 相关工具或对象

- [模型（model）](./模型（model）.md)
- [Token](./Token.md)
- [日志（logging）](./../../01-basics/部署与运行/日志（logging）.md)

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- 为什么模型的推理成本会这么高？
