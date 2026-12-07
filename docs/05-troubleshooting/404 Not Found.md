---
type: query
status: active
created: 2026-05-03
updated: 2026-05-03
tags:
  - error
  - api
---

# 404 Not Found

## 报错原文

```text
404 Not Found
```

## 发生场景

- 调 API 地址写错时
- 打开网页路径不存在时
- 本地服务没有对应路由时

## 原因

你请求的目标地址存在问题，服务端找不到你要的资源。

## 解决方法

1. 检查 URL 是否拼错。
2. 检查路径尾部、版本号、斜杠是否正确。
3. 确认服务是否真的提供这个接口。
4. 如果是本地服务，确认服务已经启动。

## 下次怎么避免

- 复制地址时不要漏 `/v1/` 之类关键路径
- 先看官方文档，不要凭感觉写接口地址

## 相关页面

- [HTTP](./../01-basics/网络与http/HTTP.md)
- [状态码（status code）](./../01-basics/网络与http/状态码（status code）.md)
- [请求（request）](./../01-basics/网络与http/请求（request）.md)
