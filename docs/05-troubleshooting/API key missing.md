---
type: query
status: active
created: 2026-05-03
updated: 2026-05-03
tags:
  - error
  - api
---

# API key missing

## 报错原文

```text
API key missing
```

## 发生场景

- 刚开始调用模型 API 时
- `.env` 没生效时
- 环境变量名写错时

## 原因

程序启动后，没有拿到你配置的 API key。

## 解决方法

1. 确认你是否真的设置了环境变量。
2. 确认变量名完全正确。
3. 如果项目用 `.env`，确认 `.env` 文件在正确位置。
4. 确认程序有读取 `.env` 的逻辑。

## 下次怎么避免

- API key 统一放环境变量
- README 里记录所需变量名
- 启动前先检查配置

## 相关页面

- [环境变量（environment variable）](./../01-basics/数据格式与配置/环境变量（environment variable）.md)
- [.env 文件](./../01-basics/数据格式与配置/.env 文件.md)
- [API](./../01-basics/网络与http/API.md)
