---
type: concept
status: active
created: 2026-05-03
updated: 2026-05-03
source_count: 0
tags:
  - basics
  - web
---

# 响应（response）

## 一句话解释

响应就是服务端对请求返回的结果。

## 它到底是什么

你的程序发出 request 之后，服务端会返回 response。返回内容可能包括：

- 成功或失败状态
- 数据内容
- 错误信息
- 额外说明

## 为什么重要

- 调 API 时，你真正要处理的通常就是 response
- 看懂 response，才能继续解析 [JSON](./../数据格式与配置/JSON.md)、显示结果或处理错误
- 很多“为什么没成功”都要从 response 里找答案

## 最小例子

```text
请求模型总结文章 -> 响应里返回总结文本或错误消息
```

## 常见误解

- 响应不一定只有成功结果，也可能是报错信息
- 收到 response 不代表数据已经是你想要的格式，还可能需要再解析

## 相关工具或对象

- [请求（request）](./请求（request）.md)
- [API](./API.md)
- [JSON](./../数据格式与配置/JSON.md)

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- 状态码 200、400、401、500 分别是什么意思？
