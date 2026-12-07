---
type: comparison
status: active
created: 2026-10-15
updated: 2026-10-15
tags:
  - comparison
  - 后端
  - 部署
  - baas
  - paas
---

# Supabase vs Render（BaaS vs PaaS）

## 一句话区别

- **Render（PaaS，平台即服务）** = 租来的"永远开机的电脑"，跑**你自己写的后端代码**。后端逻辑在你写的代码里。
- **Supabase（BaaS，后端即服务）** = 直接给你一个**现成的后端**（数据库 + 登录 + 存文件 + API），几乎不用写后端代码。

一句话锚点：**Render 是"租地自己盖房"，Supabase 是"直接住精装现房"。**

## 用人话解释

两个都让你"不用管服务器"，但方式相反：

- **Render**：服务器帮你管，但**代码得你自己（或 Claude）写**。积分规则、发卡逻辑都是写出来的，Render 只负责跑。
- **Supabase**：后端**整包给你**——数据库、用户注册登录、文件存储、API 全都现成，App 直接调它就行，连"后端代码"都不用写。

## 核心对比表

| | Render | Supabase |
|---|---|---|
| 类型 | PaaS（平台即服务） | BaaS（后端即服务） |
| 要不要写后端代码 | ✅ 要（Claude 写） | ❌ 几乎不用 |
| 数据库 | 附带的 PostgreSQL，**自己写查询逻辑** | PostgreSQL，**自带 API 直接调** |
| 登录 / 注册 | 自己实现 | 自带 |
| 后端逻辑放哪 | 你写的 Node.js 代码里 | 客户端直接调，或它的 Edge Functions |
| 类比 | 租地自己盖房 | 住精装现房 |

## 一个关键区分：两个"后端"不是一回事

新手容易混：这里的"后端"有两个意思。

- **Render 的"后端" = 服务器**——跑代码的地方。
- **Supabase 的"后端" = 现成后端**——连代码都不用你写。

所以"Supabase 是 backend，Render 也是跑 backend 的"，看似矛盾，其实一个指**服务**、一个指**你写的程序**。

## 同一批工具的快速定位

| 工具 | 一句话 | 管什么 |
|------|--------|--------|
| [Supabase](./../07-tools/Supabase.md) | 现成后端 | 数据库、登录、存文件、API |
| [Render](./../07-tools/Render.md) | 跑你写的后端 | 服务器 + PostgreSQL |
| Vercel | 托管**网页** | 官网、落地页 |
| Expo | 做**手机 App** | 打包 iOS/Android、上架 |
| RevenueCat | 手机 App 收钱 | 内购、订阅 |

注意：Vercel / Expo 都叫"托管"，但托管的**不是一回事**——Vercel 托管网页，Expo 把 App 打包成安装包送进 App Store（手机 App 的"前端"住在用户手机里，不在云端）。

## 我能不能用 Supabase 替代 Render？

**能，但不能完全替代。** 以 [Shopify App 架构实战：VIP 积分与 Gift Card 后端](./../03-agent-architecture/实战架构案例/Shopify App 架构实战：VIP 积分与 Gift Card 后端.md) 为例：Shopify 会用 [Webhook 术语卡](./../08-glossary/http-与-api-术语.md) 主动来敲门通知（"客户下单了"），需要一个一直在线、能接收请求的服务。这个服务可以是 Render 上的 Node.js，也可以是 Supabase 的 Edge Functions。但"算积分、调 Shopify API 发卡"这些**业务逻辑**，还是得有地方写。所以对 Shopify App 来说，Render 这套更自然、更直接。

## 一句话总结

- 想省事、做简单 App → **Supabase**（现成后端）
- 有真实业务逻辑、要接 Webhook / 第三方 API → **Render**（自己写、找地方跑）

## 相关页面

- [Render](./../07-tools/Render.md)：PaaS 那一头的代表
- [Supabase](./../07-tools/Supabase.md)：BaaS 那一头的代表
- [部署（deployment）](./../01-basics/部署与运行/部署（deployment）.md)：PaaS / BaaS 都属于"部署"这个大类
- [独立 App 的现代技术栈（Claude + Supabase + Vercel + Expo + RevenueCat）](./../03-agent-architecture/实战架构案例/独立 App 的现代技术栈（Claude + Supabase + Vercel + Expo + RevenueCat）.md)：一个真实案例
- [前端与后端（frontend vs backend）](./../01-basics/前端与网页/前端与后端（frontend vs backend）.md)：两个"后端"为什么容易混
- [Shopify App 架构实战：VIP 积分与 Gift Card 后端](./../03-agent-architecture/实战架构案例/Shopify App 架构实战：VIP 积分与 Gift Card 后端.md)：为什么 Shopify 场景选 Render
