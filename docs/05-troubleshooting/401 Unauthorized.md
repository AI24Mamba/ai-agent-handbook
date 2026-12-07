---
type: query
status: active
created: 2026-05-03
updated: 2026-05-03
tags:
  - error
  - api
---

# 401 Unauthorized

## 报错原文

```text
401 Unauthorized
```

## 发生场景

- 调用 API 时
- 登录或认证接口时
- API key 配置错误时

## 原因

服务端认为你的认证信息不对，或者根本没有带认证信息。

## 解决方法

1. 确认 API key 是否存在。
2. 确认是否正确加载了环境变量。
3. 确认请求头或 SDK 配置方式是否正确。
4. 检查 key 是否过期、拼错或没有权限。

## 下次怎么避免

- 把 API key 放进 `.env` 或环境变量
- 调 API 前先确认配置是否生效
- 看到 401 时优先检查认证，不要先怀疑模型坏了

## 相关页面

- [API](./../01-basics/网络与http/API.md)
- [认证（authentication）](./../01-basics/网络与http/认证（authentication）.md)
- [状态码（status code）](./../01-basics/网络与http/状态码（status code）.md)
- [.env 文件](./../01-basics/数据格式与配置/.env 文件.md)
