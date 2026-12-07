---
type: comparison
status: active
created: 2026-05-03
updated: 2026-05-03
tags:
  - comparison
  - ai
---

# Prompt vs System Prompt

## 一句话区别

- `Prompt` 是给模型的输入说明
- `System Prompt` 是更高优先级的系统级说明

## 用人话解释

普通 prompt 更像“这次我想让你做什么”，system prompt 更像“你整体应该以什么身份和规则做事”。

## 各自更像什么

### Prompt

- 当前任务说明
- 当前输入内容
- 当前输出要求

### System Prompt

- 角色设定
- 回答风格
- 行为边界
- 全局规则

## 初学者最容易混淆的点

- 它们都属于给模型的输入，但层级不同
- system prompt 往往不是每次都改
- prompt 常随着具体任务变化

## 一个最小例子

- system prompt：你是一位面向初学者的中文老师
- prompt：请把下面这段文章总结成 3 点

## 相关页面

- [Prompt](./../02-ai-concepts/llm-基础/Prompt.md)
- [System Prompt](./../02-ai-concepts/llm-基础/System Prompt.md)
- [Agent](./../02-ai-concepts/agent-与工具/Agent.md)
