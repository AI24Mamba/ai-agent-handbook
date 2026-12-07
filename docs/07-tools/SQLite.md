---
type: concept
status: active
created: 2026-06-14
updated: 2026-06-14
source_count: 0
tags:
  - basics
  - database
  - sql
---

# SQLite

## 一句话解释

SQLite 是一个**把整个数据库装进一个文件**的轻量级数据库引擎——不需要安装服务器，不需要配置，开箱即用。

## 它到底是什么

SQLite 是一个**关系型数据库**（Relational Database），但它和 MySQL、PostgreSQL 这种"大数据库"完全不一样：

|           | SQLite             | MySQL / PostgreSQL |
| --------- | ------------------ | ------------------ |
| **怎么存**   | 一个 `.db` 文件        | 运行一个服务器进程          |
| **怎么用**   | 程序直接读文件            | 程序通过网络连服务器         |
| **需要装什么** | 什么都不装，库文件自带        | 需要安装和配置数据库服务       |
| **适合场景**  | 手机 App、浏览器、桌面软件、测试 | Web 服务、多用户并发访问     |

用人话说：SQLite 就像是 **"数据库界的记事本"**——不需要开一个服务等着你连接，直接打开文件就能读写。

## 为什么重要

- **世界上部署最广泛的数据库**：每台手机（iOS/Android）、每个浏览器（Chrome/Safari）、无数桌面软件里都有它
- **开发零门槛**：不用 `docker run mysql`、不用配用户名密码，创建文件就开始用
- **测试用神器**：写代码时用 SQLite 做本地测试，真正上线再切到 PostgreSQL，结构完全兼容
- **本知识库的 [OpenCode](./OpenCode.md) 就在用 SQLite 存会话记录**（见 [OpenCode](./OpenCode.md) 的存储路径）

## 最小例子

```sql
-- 创建一张表
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE
);

-- 插入一条数据
INSERT INTO users (name, email) VALUES ('张三', 'zhangsan@example.com');

-- 查询数据
SELECT * FROM users WHERE name = '张三';
-- 结果：1 | 张三 | zhangsan@example.com
```

这一切只产生一个文件 `mydata.db`。把这个文件拷到另一台电脑，数据就全过去了。

## SQLite 的"性格"——和你想的可能不一样

### ✅ 它擅长什么
- 给一个 App 单独存数据（手机 App、桌面软件、浏览器插件）
- 本地开发和测试
- 小到中型网站（日访问量几千没问题）
- 数据分析和处理（把 CSV 导进 SQLite 用 SQL 查）
- 嵌入式场景（家电、IoT 设备、游戏存档）

### ❌ 它不擅长什么
- 多个服务器同时写入（只有一个文件，写操作会排队）
- 海量并发用户（MySQL/PostgreSQL 更合适）
- 需要精细权限控制（谁都能读那个文件就没有"谁可以访问"）

## SQLite 和"AI"有什么关系

这是你可能没想到的：**SQLite 在 AI 工具链里非常常见**。

| 工具 | 用 SQLite 存什么 |
|------|------------------|
| **OpenCode** | 会话历史、用户数据 |
| **Claude Code** | 会话记录、检查点状态 |
| **Obsidian** | 插件数据、缓存索引 |
| **Chrome 浏览器** | 历史记录、Cookie、书签 |

这些工具不需要"分布式高并发"，每个用户一个本地数据库就刚好。

## 和向量数据库的区别

你可能已经看过 [向量数据库（vector database）](./../02-ai-concepts/检索与知识/向量数据库（vector database）.md)。简单区分：

| | SQLite | 向量数据库（如 Pinecone） |
|---|---|---|
| **存什么** | 结构化数据：用户、订单、日志 | 向量（一串浮点数），代表语义 |
| **怎么查** | SQL 语句：`SELECT ... WHERE ...` | 相似度搜索：找最接近的向量 |
| **用途** | 传统应用的数据存储 | RAG 检索、语义搜索 |

一句话：SQLite 存"数据"，向量数据库存"含义"。

## 常见误解

- ~~SQLite 只是个玩具，不能用于生产~~：大量的 App 和网站都在用 SQLite 做生产数据库，它只是不适合高并发写入场景
- ~~SQLite 和 MySQL 是同一种东西~~：SQLite 是嵌入式数据库（无服务器），MySQL 是客户端-服务器架构
- ~~数据库就一定是跑在服务器上的~~：SQLite 打破了这一点，它只是一个文件
- ~~SQLite 不支持 SQL~~：支持，而且支持得很好——几乎完整的 SQL 标准

## 新手应该记住什么

1. **SQLite = 一个文件 + SQL 语言**，不需要装任何服务器
2. 手机、浏览器、桌面软件里**到处都有它**，只是你看不到
3. 学 SQL 的最佳入门工具——开了就能用，不用配环境
4. 开发测试时用 SQLite，上线后再换大数据库，这是标准操作
5. 你每天用的 OpenCode/Obsidian 等 AI 工具，后台都有 SQLite 在默默存数据

## 相关页面

- [PostgreSQL 术语卡](./../08-glossary/工程与工具术语.md) — 同 SQL 家族的"大数据库"，开发用 SQLite 测试，上线换 PostgreSQL
- [Redis 术语卡](./../08-glossary/工程与工具术语.md) — 另一种数据库，存在内存里，用来做缓存
- [向量数据库（vector database）](./../02-ai-concepts/检索与知识/向量数据库（vector database）.md) — 和 SQLite 完全不同的另一种数据库
- [OpenCode](./OpenCode.md) — 本知识库的 AI 助手载体，用 SQLite 存会话记录
- 数据库（database） — 数据库的通识概念
- SQL — 和数据库对话的语言
