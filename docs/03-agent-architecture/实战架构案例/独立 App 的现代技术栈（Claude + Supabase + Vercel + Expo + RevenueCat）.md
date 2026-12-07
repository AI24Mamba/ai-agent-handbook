---
type: synthesis
status: active
created: 2026-10-15
updated: 2026-10-15
source_count: 0
tags:
  - 综合
  - 独立app
  - 技术栈
  - baas
  - 移动开发
---

# 独立 App 的现代技术栈（Claude + Supabase + Vercel + Expo + RevenueCat）

## 这是什么

从一位**不懂编程的采访者**那里看到的一套真实技术栈——他用它一个人做出了一个能上架、能收钱的 App：

> **Claude 写代码 + Supabase 做后端 + Expo 做手机 App + Vercel 托管网页 + RevenueCat 收钱**

这套是 2024–2026 最火的"**一人独立开发者（indie hacker）标配栈**"。

## 完整链路（"拼乐高"流）

```
Claude 写代码
   ├→ Expo：把代码打包成手机 App（iOS + Android 一套代码）
   ├→ Supabase：整个后端（存用户、存数据、登录），App 直接连它
   ├→ Vercel：托管官网 / 落地页（网页）
   └→ RevenueCat：用户付费 / 订阅收钱
```

**关键判断：这个采访者很可能一行"后端服务器代码"都没写**——他的"后端"就是 Supabase 现成给的，所以他**不需要 Render**。

## 五个角色分工

| 角色 | 是什么 | 管什么 |
|------|--------|--------|
| Claude | AI 编程助手 | 写代码 |
| [Supabase](./../../07-tools/Supabase.md) | 后端即服务（BaaS） | 数据库、登录、存文件、API |
| Expo | 手机 App 工具链 | 打包 iOS/Android、上架 App Store |
| Vercel | 网页托管 | 官网、落地页 |
| RevenueCat | 支付 / 订阅 SDK | 内购、订阅、收钱 |

补充说明几个容易混的：

- **Expo** 本身是 React Native 上的框架（"做手机 App 的工厂"）；它的 **EAS（Expo Application Services）** 负责云端打包和上架。所以"Expo 是托管"其实指 EAS 帮你构建、分发。
- **Vercel** 托管的是**网页**；手机 App 的"前端"其实住在用户手机里，不在云端。
- **RevenueCat** 只负责**收钱**（iOS / Android 的内购和订阅），跟"后端 / 托管"不是一类，别混进部署那一堆里。

## 和 Shopify App 架构的对比（拼乐高 vs 自己盖房）

| | 独立 App（采访者） | Shopify App（我） |
|---|---|---|
| 做的东西 | 独立 App，上架卖钱 | 寄生在 Shopify 生态 |
| 上架手机商店 | ✅ → Expo | ❌ 不用 |
| 收钱方式 | 订阅 / 内购 → RevenueCat | Shopify 账单 |
| 后端 | 不想管 → Supabase 现成 | 有业务逻辑 → 自己写 + Render |
| 官网 | Vercel | 不需要 |

详见 [Shopify App 架构实战：VIP 积分与 Gift Card 后端](./Shopify App 架构实战：VIP 积分与 Gift Card 后端.md)。

**共同点**：都在回答同一个问题——"我不想管服务器，怎么把后端跑起来？" 答案两条路：**用现成的（Supabase）** 或 **自己写、找地方跑（Render）**。见 [Supabase vs Render（BaaS vs PaaS）](./../../06-comparisons/Supabase vs Render（BaaS vs PaaS）.md)。

## 为什么这套能火

1. **对新手友好**：Supabase 和 Expo 都是"少写代码、多拼现成"的典型，Claude 又特别熟它们，生成代码质量高。
2. **一个人能干完**：不用招人、不用买服务器、不用自己写支付。
3. **一套代码通吃**：Expo 让一套 React Native 代码同时出 iOS + Android。

## 新手先记住什么

1. 这是"**拼乐高**"路线，跟"**自己盖房**"（Render）是两条不同的路，没有谁更好，看场景。
2. 两个"后端"要分清：Render 是"服务器"，Supabase 是"现成后端"。
3. Vercel / Expo / Render 都叫"托管"，但各管一摊：网页 / 手机 App / 后端服务。
4. RevenueCat 只管收钱，别混进部署。

## 相关页面

- [Supabase vs Render（BaaS vs PaaS）](./../../06-comparisons/Supabase vs Render（BaaS vs PaaS）.md) — 两条路的核心对比
- [Supabase](./../../07-tools/Supabase.md) — 后端主角
- [Render](./../../07-tools/Render.md) — 另一条路的代表
- [Shopify App 架构实战：VIP 积分与 Gift Card 后端](./Shopify App 架构实战：VIP 积分与 Gift Card 后端.md) — 我自己的"自己盖房"案例
- [前端与后端（frontend vs backend）](./../../01-basics/前端与网页/前端与后端（frontend vs backend）.md)
- [部署（deployment）](./../../01-basics/部署与运行/部署（deployment）.md)
- [SaaS（软件即服务）](./../../01-basics/部署与运行/SaaS（软件即服务）.md) — 独立 App 常做成的形态
