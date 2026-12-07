---
type: concept
status: active
created: 2026-05-03
updated: 2026-05-03
source_count: 0
tags:
  - engineering
  - debugging
---

# 日志（logging）

## 一句话解释

日志就是程序运行过程中留下的记录。

## 它到底是什么

程序运行时会发生很多事情，比如启动、读取文件、发送请求、报错、返回结果。为了以后能排查问题或了解程序在做什么，开发者会把关键事件写进日志。

## 为什么重要

- 出问题时，日志往往是第一现场
- AI 工程里请求失败、模型超时、解析异常，都很依赖日志定位
- 如果只看最终报错而不看日志，通常很难快速找到根因

## 最小例子

```text
[INFO] start request
[ERROR] API key missing
```

## 常见误解

- 日志不只是报错时才有，正常流程也应该有关键记录
- `print` 可以临时调试，但不等于正式日志系统

## 相关工具或对象

- [请求（request）](./../网络与http/请求（request）.md)
- [响应（response）](./../网络与http/响应（response）.md)
- [部署（deployment）](./部署（deployment）.md)

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- 开发时 `print` 和 logging 最关键的区别是什么？
