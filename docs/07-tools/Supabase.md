---
type: entity
status: active
created: 2026-10-15
updated: 2026-10-15
source_count: 0
tags:
  - 实体
  - baas
  - 后端
  - 数据库
---

# Supabase

## 这是什么

Supabase 是一个**后端即服务（BaaS，Backend as a Service）**平台——把后端最常用的几样东西（数据库、登录注册、文件存储、实时订阅、API）打包好，App 直接连它用，几乎不用自己写后端。

- 官网：supabase.com
- 核心是 **PostgreSQL 数据库**，外面套了一层**自动生成的 API**（REST / GraphQL）
- 开源，常被称为"开源的 Firebase 替代品"

## 一句话类比

**Supabase = 精装现房，拎包入住。** 相比之下 [Render](./Render.md) 是"租地自己盖房"——Supabase 连"盖房"（写后端）都替你省了。

## 它解决什么问题

自己搭一个后端要干一堆活：装数据库、写 API、做登录注册、存文件、处理权限。Supabase 把这些全打包好：

| 痛点 | Supabase 怎么解决 |
|------|------------------|
| 不想写后端代码 | 自带 API，客户端直接调数据库 |
| 要用户注册登录 | 自带 Auth（邮箱 / 手机 / 第三方登录） |
| 要存文件 | 自带 Storage |
| 要实时刷新数据 | 自带 Realtime 订阅 |

## 和同类平台怎么区分

| 平台 | 类型 | 一句话 |
|------|------|--------|
| **Supabase** | BaaS | 现成后端，几乎不写代码 |
| [Render](./Render.md) | PaaS | 跑你自己写的后端 |
| Firebase | BaaS | Google 家的，Supabase 的开源对手 |
| Vercel | 前端托管 | 托管网页 |

详见 [Supabase vs Render（BaaS vs PaaS）](./../06-comparisons/Supabase vs Render（BaaS vs PaaS）.md)。

## 新手先记住什么

1. **数据库直接用**——建好表，客户端就能通过它给的 API 读写，不用自己写接口。
2. **登录是自带的**——不用自己写"注册 / 登录 / 找回密码"那一大套。
3. **后端逻辑复杂时，它也有 Edge Functions**——但很多简单 App 根本用不到。
4. **和 Render 不是简单替代关系**——有真实业务逻辑、要接第三方 Webhook 时，往往还是要写点后端。

## 在这个知识库里的作用

作为 [独立 App 的现代技术栈（Claude + Supabase + Vercel + Expo + RevenueCat）](./../03-agent-architecture/实战架构案例/独立 App 的现代技术栈（Claude + Supabase + Vercel + Expo + RevenueCat）.md) 这个真实案例的"后端主角"，和 [Render](./Render.md) 一起构成"后端怎么落地"的两种路子（现成后端 vs 自己写后端）。

## 相关概念

- [Supabase vs Render（BaaS vs PaaS）](./../06-comparisons/Supabase vs Render（BaaS vs PaaS）.md) — 两种路子的核心对比
- [PostgreSQL 术语卡](./../08-glossary/工程与工具术语.md) — Supabase 底层的数据库
- [API](./../01-basics/网络与http/API.md) — Supabase 自动生成的接口
- [认证（authentication）](./../01-basics/网络与http/认证（authentication）.md) — Supabase 自带的登录
- [部署（deployment）](./../01-basics/部署与运行/部署（deployment）.md) — BaaS 属于"部署"大类的一种思路
- [前端与后端（frontend vs backend）](./../01-basics/前端与网页/前端与后端（frontend vs backend）.md) — 为什么两个"后端"容易混

## 相关来源

- Supabase 官方文档：https://supabase.com/docs

## 我还没搞懂的点

- Supabase 的 Edge Functions 能不能完全替代一个独立后端（比如接 Shopify Webhook）
- Supabase 免费层额度（数据库大小、每月请求数、Auth 用户数）
- 数据安全和权限（RLS，行级安全）具体怎么配
