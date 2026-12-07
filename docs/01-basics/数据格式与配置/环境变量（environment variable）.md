---
type: concept
status: active
created: 2026-05-03
updated: 2026-09-12
source_count: 0
tags:
  - basics
  - config
---

# 环境变量（environment variable）

## 一句话解释

环境变量是系统或程序运行时可读取的配置值，常用来保存密钥、路径和环境配置。

## 它到底是什么

程序运行时，很多信息不适合硬写死在代码里，比如 API key、数据库地址、当前运行环境。这些值常常放在环境变量里，让程序在运行时去读取。

## 为什么重要

- AI 开发里经常要设置 `OPENAI_API_KEY` 这类变量
- 把敏感信息放环境变量里，比直接写在代码里更安全
- 很多教程默认你知道怎么设置和读取环境变量

## 最小例子

```text
OPENAI_API_KEY=xxxx
```

## 怎么设置环境变量（几种常见方式）

| 方式 | 例子 | 说明 |
|---|---|---|
| 终端里临时设置 | `export OPENAI_API_KEY=xxx` | 只对当前终端窗口有效，关掉就没了 |
| 写进 `.env` 文件 | `OPENAI_API_KEY=xxx` | 项目级配置文件，程序启动时读取 |
| 配置文件的 `env` 字段 | `{ "env": { "KEY": "value" } }` | 比如 [Claude Code](./../../03-agent-architecture/claude-code-实践/Claude Code.md) 的 settings.json 就支持 |
| Windows 系统环境变量 | 系统设置里添加 | 全局永久，但要重启程序才生效 |

> 关键点：环境变量是「程序启动时读取」的，改完通常要重启程序/终端才生效。

## 常见误解

- 环境变量不是 [Python](./../../07-tools/Python.md) 专属，是系统层和程序层常见机制
- 放进环境变量里不等于绝对安全，但比硬编码更合理

## 相关工具或对象

- [API](./../网络与http/API.md)
- [JSON](./JSON.md)

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- `.env` 文件和真正的环境变量是什么关系？
