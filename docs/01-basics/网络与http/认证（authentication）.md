---
type: concept
status: active
created: 2026-05-03
updated: 2026-05-03
source_count: 0
tags:
  - basics
  - security
---

# 认证（authentication）

## 一句话解释

认证就是系统确认“你是谁”或“你有没有资格访问”的过程。

## 它到底是什么

很多服务不会允许任何人随便调用，所以客户端需要带上某种凭证，比如 API key、token、账号信息。服务端验证这些凭证的过程，就是 authentication。

## 为什么重要

- AI API 几乎都涉及认证
- 认证失败是新手最常见的报错来源之一
- 看懂认证，才能理解为什么需要 API key、token、secret

## 最小例子

```text
请求头里带上 API key，服务端验证后才允许请求继续。
```

## 常见误解

- 认证不等于授权，两者有关但不是同一个概念
- API key 能用，不代表权限一定完整

## 相关工具或对象

- [API](./API.md)
- [状态码（status code）](./状态码（status code）.md)
- [环境变量（environment variable）](./../数据格式与配置/环境变量（environment variable）.md)

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- 认证（authentication）和授权（authorization）应该怎么区分？
