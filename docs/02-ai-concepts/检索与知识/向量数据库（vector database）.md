---
type: concept
status: active
created: 2026-05-03
updated: 2026-05-03
source_count: 0
tags:
  - ai
  - retrieval
---

# 向量数据库（vector database）

## 一句话解释

向量数据库是专门用来存储和检索向量数据的数据库，常用于语义搜索和 RAG。

## 它到底是什么

当文本先被转成 embedding 向量后，普通数据库不一定适合做“找最相近内容”这类操作。向量数据库就是为了高效存储这些向量并按相似度检索而设计的。

## 为什么重要

- 很多 RAG 系统都离不开向量数据库
- 理解它，有助于你把 `Embedding -> 检索 -> 生成` 这一条链路串起来
- 以后看到 Pinecone、Weaviate、Milvus、Chroma 这类名字时，就知道它们大致属于什么类别

## 最小例子

```text
文章 -> embedding -> 存入向量数据库 -> 相似度检索 -> 返回相关片段
```

## 常见误解

- 向量数据库不是“更高级的普通数据库”这么简单，它主要针对相似度检索
- 有向量数据库不代表 RAG 一定做得好，前面的切分、清洗、检索策略同样重要

## 相关工具或对象

- [Embedding](./Embedding.md)
- [RAG](./RAG.md)
- [缓存（cache）](./../../01-basics/部署与运行/缓存（cache）.md)

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- 小项目里是不是一定要上向量数据库？
