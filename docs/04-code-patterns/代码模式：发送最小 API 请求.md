---
type: concept
status: active
created: 2026-05-03
updated: 2026-05-03
tags:
  - code-pattern
  - api
---

# 代码模式：发送最小 API 请求

## 适用场景

当你需要用 [Python](./../07-tools/Python.md) 向一个 HTTP API 发送最基本的 POST 请求时。

## 代码

```python
import requests

url = "https://example.com/api"
payload = {"message": "hello"}
response = requests.post(url, json=payload)
print(response.status_code)
print(response.text)
```

## 每部分在干什么

- `url`：接口地址
- `payload`：要发送的数据
- `requests.post(...)`：发送 POST 请求
- `response.status_code`：查看状态码
- `response.text`：查看原始响应内容

## 哪些地方可以替换

- `url` 换成真实 API 地址
- `payload` 换成真实请求数据

## 相关概念

- [API](./../01-basics/网络与http/API.md)
- [请求（request）](./../01-basics/网络与http/请求（request）.md)
- [响应（response）](./../01-basics/网络与http/响应（response）.md)
- [HTTP](./../01-basics/网络与http/HTTP.md)
