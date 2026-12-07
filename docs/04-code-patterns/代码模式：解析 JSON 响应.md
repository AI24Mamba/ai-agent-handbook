---
type: concept
status: active
created: 2026-05-03
updated: 2026-05-03
tags:
  - code-pattern
  - api
---

# 代码模式：解析 JSON 响应

## 适用场景

当 API 返回 JSON 数据，而你想从里面取字段时。

## 代码

```python
import requests

response = requests.get("https://example.com/api")
data = response.json()
print(data)
```

## 每部分在干什么

- `requests.get(...)`：发送请求
- `response.json()`：把响应内容解析成 [Python](./../07-tools/Python.md) 可用的数据结构
- `data`：保存解析结果

## 哪些地方可以替换

- 接口地址可以换
- 后续可以从 `data` 里继续取具体字段

## 相关概念

- [JSON](./../01-basics/数据格式与配置/JSON.md)
- [响应（response）](./../01-basics/网络与http/响应（response）.md)
- [request 术语卡](./../08-glossary/http-与-api-术语.md)
