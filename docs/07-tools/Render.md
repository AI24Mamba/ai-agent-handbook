---
type: entity
status: active
created: 2026-09-27
updated: 2026-09-27
source_count: 0
tags:
  - 实体
  - 云托管
  - paas
  - 部署
  - 后端
---

# Render

## 这是什么

Render 是一个**云托管平台（PaaS，平台即服务）**——你连上 GitHub 仓库，它自动把你的后端代码下载、装依赖、跑起来，然后给你一个公网网址。

- 官网：render.com
- 能托管的东西：**Web 服务（跑后端）**、PostgreSQL 数据库、静态网站、定时任务等
- 本文档里提到的用法：跑 Shopify App 的 VIP 后端，数据库用 Render **自带的 PostgreSQL**

## 一句话类比

**Render = 租来的"永远开机的电脑"。** 你自己电脑一关机，代码就停；Render 的服务器 24 小时不关，客户随时能查到积分余额。

## 它解决什么问题

写完后端代码，代码不能一直躺在你自己电脑上——你关机了客户就访问不到。Render 解决的就是"**把后端跑到一个永远在线、全球都能访问的地方**"：

| 痛点 | Render 怎么解决 |
|------|----------------|
| 自己电脑关机就停 | 云端服务器 24 小时运行 |
| 不懂怎么配服务器 | 连上 GitHub，自动装依赖、自动启动 |
| 没有公网网址 | 部署完自动给一个 `https://xxx.onrender.com` |
| 数据库不知道怎么装 | 自带 PostgreSQL，一键创建 |

对应 [部署（deployment）](./../01-basics/部署与运行/部署（deployment）.md) 里的"**PaaS 部署**"——你只管代码，服务器平台管。

## 和同类平台怎么区分

| 平台 | 主攻 | 备注 |
|------|------|------|
| **Render** | 后端 + 数据库 | 本项目在用 |
| Railway | 后端 | 和 Render 几乎同类 |
| Vercel / Netlify | 前端静态页面 | 跑不动后端逻辑 |
| [微信云托管](./微信云托管.md) | 微信生态后端 | 腾讯家的，思路一样 |

一句话：**前端找 Vercel，后端找 Render/Railway，微信生态找云托管。**

## 新手先记住什么

1. **连 GitHub 就自动部署**——改代码后 push 到 GitHub，Render 自动重新部署，不用手动传。
2. **免费层有"冷启动"**——免费服务闲置一段时间会休眠，下次第一个请求会慢几秒（付费版没有这个问题）。
3. **密钥放环境变量里**——API Key / Secret 不要写进代码，配在 Render 的 [环境变量（environment variable）](./../01-basics/数据格式与配置/环境变量（environment variable）.md) 设置里。
4. **数据库和 Web 服务是两个东西**——Render 上先建 PostgreSQL 数据库，再建 Web 服务，让 Web 服务连接数据库。

## 在这个知识库里的作用

作为 [Shopify App 架构实战：VIP 积分与 Gift Card 后端](./../03-agent-architecture/实战架构案例/Shopify App 架构实战：VIP 积分与 Gift Card 后端.md) 这个真实项目的"服务器主角"，和 [微信云托管](./微信云托管.md) 一起构成"后端云托管平台"的两个实例（一个是国外通用，一个是腾讯生态）。

## 相关概念

- [部署（deployment）](./../01-basics/部署与运行/部署（deployment）.md) — Render 属于 PaaS 部署
- [PostgreSQL 术语卡](./../08-glossary/工程与工具术语.md) — Render 自带的数据库
- [GitHub](./../01-basics/git-版本控制/GitHub.md) — 连仓库自动部署的源头
- [环境变量（environment variable）](./../01-basics/数据格式与配置/环境变量（environment variable）.md) / [.env 文件](./../01-basics/数据格式与配置/.env 文件.md) — 密钥安全存放
- [前端与后端（frontend vs backend）](./../01-basics/前端与网页/前端与后端（frontend vs backend）.md) — Render 跑的是后端
- [微信云托管](./微信云托管.md) — 同类的腾讯生态 PaaS

## 相关来源

- Render 官方文档：https://render.com/docs

## 我还没搞懂的点

- Render 的免费层具体额度（多少请求/月、PostgreSQL 免费空间多大）
- "冷启动"（cold start）的具体机制和应对办法
- Render 怎么和 GitHub 保持自动同步（是 Webhook 还是轮询）
