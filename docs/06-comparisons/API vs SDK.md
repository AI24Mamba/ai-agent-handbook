---
type: comparison
status: active
created: 2026-05-03
updated: 2026-05-03
tags:
  - comparison
  - api
---

# API vs SDK

## 一句话区别

- `API` 是能力接口
- `SDK` 是为了更方便调用 API 而提供的一套开发工具包

## 用人话解释

API 更像“服务开放出来的门”，SDK 更像“帮你更容易打开这扇门的一套现成工具”。

## 各自侧重点

### API

- 定义程序怎么请求服务
- 定义输入输出格式
- 可以直接用 HTTP 调用

### SDK

- 封装常见调用细节
- 减少手写请求代码
- 提供更顺手的编程接口

## 初学者最容易混淆的点

- SDK 不是 API 的替代物，它通常是 API 的友好封装
- 没有 SDK，也往往还能直接调 API
- 学会 API 的基本结构后，用 SDK 会更轻松

## 一个最小例子

- 直接发 HTTP 请求：更接近直接调 API
- `from openai import OpenAI`：更接近用 SDK

## 相关页面

- [API](./../01-basics/网络与http/API.md)
- [OpenAI API](./../07-tools/OpenAI API.md)
- [HTTP](./../01-basics/网络与http/HTTP.md)
- [代码模式：发送最小 API 请求](./../04-code-patterns/代码模式：发送最小 API 请求.md)
