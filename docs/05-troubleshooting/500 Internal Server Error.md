---
type: query
status: active
created: 2026-05-03
updated: 2026-05-03
tags:
  - error
  - api
---

# 500 Internal Server Error

## 报错原文

```text
500 Internal Server Error
```

## 发生场景

- 调 API 时
- 访问网页服务时
- 本地后端服务异常时

## 原因

这通常表示服务端内部出错了，不一定是你客户端写错，但也可能是你的输入触发了服务端 bug。

## 解决方法

1. 先看服务端日志。
2. 检查请求数据是否异常。
3. 用更小、更简单的输入再试一次。
4. 如果是第三方服务，查看服务状态页或稍后重试。

## 下次怎么避免

- 调 API 时记录请求和响应日志
- 把复杂输入拆小一点测试
- 不要把所有 500 都直接归因于自己

## 相关页面

- [日志（logging）](./../01-basics/部署与运行/日志（logging）.md)
- [响应（response）](./../01-basics/网络与http/响应（response）.md)
- [状态码（status code）](./../01-basics/网络与http/状态码（status code）.md)
