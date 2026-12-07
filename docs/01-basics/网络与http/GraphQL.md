---
type: concept
status: active
created: 2026-09-06
updated: 2026-09-06
source_count: 0
tags:
  - 基础概念
  - API
  - 数据查询
---

# GraphQL

## 一句话解释

GraphQL 是一种「你要什么数据，它就给你什么数据」的 API 查询语言，而不是像传统 REST API 那样固定返回一大包东西。

## 它到底是什么

GraphQL 是给「前后端之间要数据」这件事定的一套查询语法。你写一条查询，精确列出你要哪些字段，服务器就只返回那些字段——不多不少。

### 用点餐理解

```
传统 REST API → 套餐模式
  你：我要一份套餐A
  厨房：给你（饭+菜+汤+甜点+饮料+水果）
  你：其实我只想要饭和菜...
  厨房：不行，套餐就是这么配的

GraphQL → 自选模式
  你：我要饭和菜，不要其他
  厨房：好的，只给你饭和菜 ✅
```

## 为什么重要

它解决传统 REST 的两个痛点：

1. **过度获取（over-fetching）** — REST 接口返回的字段比你需要的多，白白传一堆用不上的数据
2. **多次请求（under-fetching）** — 一个页面要的数据散在多个接口里，得请求好几趟才能拼齐

GraphQL 让你**一次请求、精确拿取**。

## 最小例子

假设要查「一个用户的名字、头像，以及他的文章列表」。

**REST（传统方式，两次请求）：**

```bash
GET /api/users/1        # 返回一大堆字段（含不需要的）
GET /api/users/1/posts  # 又返回一大堆
```

**GraphQL（一次请求，只拿要的）：**

```graphql
query {
  user(id: 1) {
    name
    avatar
    posts {
      title
      created_at
    }
  }
}
```

```json
{
  "user": {
    "name": "VINO",
    "avatar": "xxx.jpg",
    "posts": [
      { "title": "GraphQL 入门", "created_at": "2026-07-07" }
    ]
  }
}
```

## 常见误解

- **「GraphQL 是数据库」** — ❌ 它只是「查数据的语言/协议」，不是存储数据的地方
- **「GraphQL 只能查不能改」** — ❌ 它也有 `mutation`（写操作）和 `subscription`（订阅/实时推送），不只是 `query`
- **「GraphQL 一定比 REST 好」** — ❌ 各有适用场景，简单项目用 REST 更省事；复杂数据关系、前端要灵活取数时才考虑 GraphQL

## 相关资料或证据

- [API](./API.md)：GraphQL 本质是 API 的一种「问法」——传统 REST 和 GraphQL 是两种风格
- [HTTP](./HTTP.md)：GraphQL 通常还是走 HTTP，但用单个 URL（如 `/graphql`）接收所有查询

## 相关工具或对象

- **AWS Amplify**：全栈开发平台，用 GraphQL 作为数据层查询语言（第一次在 [Claude Code - 官方插件](./../../03-agent-architecture/claude-code-实践/Claude Code - 官方插件.md) 里见到它的场景）
- **Apollo / Relay**：常见的 GraphQL 客户端库
- **Hasura / GraphQL 服务**：帮你把数据库自动变成 GraphQL 接口的工具

## 相关来源

- 用户在 [Claude Code - 官方插件](./../../03-agent-architecture/claude-code-实践/Claude Code - 官方插件.md) 里看到「GraphQL」一词后提问（2026-09-06 对话）

## 我还想继续弄懂的问题

- GraphQL 的 `query`、`mutation`、`subscription` 三者具体怎么用？
- GraphQL 和 REST 在实际项目中可以混用吗？什么时候该选哪个？
- 为什么有些项目从 REST 迁移到 GraphQL，有些又从 GraphQL 改回 REST？
