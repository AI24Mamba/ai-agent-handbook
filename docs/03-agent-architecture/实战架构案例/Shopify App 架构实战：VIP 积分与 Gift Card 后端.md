---
type: synthesis
status: active
created: 2026-09-27
updated: 2026-09-27
source_count: 0
tags:
  - synthesis
  - shopify
  - app
  - 后端
  - 部署
  - 项目方案
---

# Shopify App 架构实战：VIP 积分与 Gift Card 后端

## 这个项目做了什么（一句话）

给 Shopify 商店装一个"**外挂大脑**"：客户下单赚积分，积分攒够了兑换 Gift Card（礼品卡）。积分系统是 Shopify 没有的原生功能，所以需要自己写后端 + 数据库。

## 先破迷思：主题（theme）vs 应用（app）

这是最容易被"Shopify"三个字迷惑的地方——两个东西完全不同：

| | 主题（theme） | 应用（app） |
|---|---|---|
| 类比 | 装修门面 | 给店铺加一台机器 |
| 改什么 | 长什么样 | 能干什么 |
| 用什么工具 | [Shopify CLI](./../../07-tools/Shopify CLI.md) `theme` 命令 | [Shopify CLI](./../../07-tools/Shopify CLI.md) `app` 命令 + 后端代码 |
| 需要服务器吗 | ❌ 不需要 | ✅ 需要（逻辑要跑在服务器上） |
| 例子 | 改首页排版 | 积分、Gift Card、订阅 |

之前学的 [代码模式：Shopify 主题开发工作流](./../../04-code-patterns/代码模式：Shopify 主题开发工作流.md) 是"改门面"；这个项目是"加功能"，天生需要一个后端服务器——这就是 Render 登场的原因。

## 四个主角 + 各自分工

| 主角 | 是什么 | 在这套架构里负责 |
|------|--------|-----------------|
| **GitHub 私有库** | 代码源头 | 存 Codex 写的后端代码，唯一的"真身" |
| **[Render](./../../07-tools/Render.md)** | 云托管平台（PaaS） | 跑后端代码 + 自带 [PostgreSQL 术语卡](./../../08-glossary/工程与工具术语.md) 数据库 |
| **Shopify App** | 登记处 | 登记、安装、权限、App Proxy、Webhook 配置 |
| **后端代码 + PostgreSQL** | 大脑 + 账本 | 算积分、记流水、调接口发 Gift Card |

## 完整架构图

```
Codex 写后端代码
      │ push
      ▼
GitHub 私有库  ←── 代码唯一源头
      │
      ├──────────────────────────────┐
      │ Render 从这里拉代码部署        │ Shopify App 从这里同步
      ▼                              ▼
Render（跑后端）                  Shopify App（登记处）
├ Web Service                     ├ 安装 + 权限（scopes）
└ PostgreSQL 数据库               ├ App Proxy（前台能调后端）
  给一个网址：                    └ Webhook 配置（下单通知）
  https://你的应用.onrender.com
      │                              │
      └────── API 对暗号（认证）──────┘
           Key / Secret 验身份
```

翻译成人话：

1. 代码写好 → 存进 GitHub（源头）
2. Render 连上 GitHub → 把代码搬到自己服务器跑起来 → 给一个网址
3. 把这个网址填进 Shopify App 的 `App URL` → Shopify 知道"外挂大脑住在哪"
4. 两边用凭证（Key/Secret）对暗号，确认身份
5. 之后客户一有动作，Shopify 通过这个网址叫后端干活，后端也通过 API 反过来操作商店

## 两个核心流程

### 流程 A：赚积分（下单 → 加积分，靠 Webhook）

```
客户下单 ✅
   ↓
Shopify 触发 Webhook（"有新订单"）
   ↓ 主动通知 Render 上的后端
后端收到 → 按规则算"这笔该加多少分" → 写进 PostgreSQL 流水表
   ↓
积分流水 +100 存好
```

用的是 [Webhook 术语卡](./../../08-glossary/http-与-api-术语.md)——Shopify **主动上门通知**，不是后端一直去问。

### 流程 B：花积分（积分 → Gift Card，靠 API 调用）

```
客户点"用 1000 积分换 ¥100 礼品卡"
   ↓
后端收到请求 → 查 PostgreSQL"这人积分够不够"
   ↓ 够
后端调 Shopify 的 Gift Card API
   → "请给这个客户发一张 ¥100 礼品卡"
   ↓
Shopify 收到 → 创建礼品卡（Shopify 原生支持的对象）
   ↓
后端把积分扣 1000，写回 PostgreSQL 流水
   ↓
客户收到礼品卡 ✅
```

**关键理解：**

- **积分**是你自定义的东西，Shopify 不认识 → 存在**你自己的 PostgreSQL** 里。
- **Gift Card 是 Shopify 原生功能** → 不用自己"造"卡，而是**调 Shopify 接口让它发**。
- 后端是"中间调度员"：算积分、判断够不够、指挥 Shopify 发卡。

## App Proxy 是什么（Shopify 特有）

一句话：**Shopify 帮你的后端在商店域名下开一条"捷径"，让前台（主题）能用商店自己的地址调你的后端。**

- 没有 App Proxy：前台要调后端，只能直接访问 `https://你的应用.onrender.com`——暴露了 Render 网址，还会遇到跨域（CORS）问题。
- 有了 App Proxy：Shopify 把 `你的店.com/apps/查余额` 这个地址**转发（proxy）**到你的 Render 后端。前台看到的是"商店自己域名下的一个页面"，其实内容是后端算出来的。

对应 [Webhook 术语卡](./../../08-glossary/http-与-api-术语.md) 里讲的"需要一个公网可访问的 URL"——App Proxy 就是那个被 Shopify 托管、又指向你后端的 URL。

## 最重要的原则：账本 vs 显示（单一事实来源）

这是本项目最关键的一条设计原则，详见 [单一事实来源（single source of truth）](./../../01-basics/数据格式与配置/单一事实来源（single source of truth）.md)：

| | PostgreSQL（流水表） | Shopify Customer Metafield |
|---|---|---|
| 角色 | **账本 / 真相** | **便利贴 / 快照** |
| 存什么 | 每一笔积分进出（+100、-1000…） | 只存"当前余额"一个数字 |
| 用途 | 追溯、验证、结算 | 前台**快速显示**余额 |
| 冲突时听谁的 | ✅ 以它为准 | ❌ 不是唯一账本 |

**Metafield 只同步"当前余额"给前台快速显示**（[Shopify Metafields（元字段）](./Shopify Metafields（元字段）.md)），但它不是账本——真正的积分流水以 PostgreSQL 为准。

## 当前状态与已知限制

- **积分规则目前是写死的**：Codex 根据此前需求把规则写成固定逻辑，改规则要改代码。
- **理想状态**：规则应该做成后台可配置（比如"每 ¥1 = 10 分""满 1000 分可兑 ¥100"能在 Shopify 后台自己改），而不是写死在代码里。

## 新手锚点

1. 这个项目 = **做应用（加功能）**，不是改主题（改门面）——所以必须配后端。
2. **Render = 租的永远开机的电脑**（跑后端）+ 自带 PostgreSQL（存数据）。
3. **GitHub = 代码唯一源头**，Render 和 Shopify 都从它取。
4. **Shopify App = 登记处 + 发凭证**，本身不跑代码，靠 `App URL` 找到 Render。
5. **发 Gift Card = 调 Shopify 接口让它发**，你是中间调度员。
6. **PostgreSQL 是账本，Metafield 只是显示快照**——冲突时听账本的。

## 相关页面

- [Render](./../../07-tools/Render.md) — 跑后端的云托管平台
- [单一事实来源（single source of truth）](./../../01-basics/数据格式与配置/单一事实来源（single source of truth）.md) — 账本 vs 显示的设计原则
- [PostgreSQL 术语卡](./../../08-glossary/工程与工具术语.md) — 积分流水的数据库
- [Shopify Metafields（元字段）](./Shopify Metafields（元字段）.md) — 同步余额做前台显示的机制
- [前端与后端（frontend vs backend）](./../../01-basics/前端与网页/前端与后端（frontend vs backend）.md) — 前端界面 vs 后端大脑
- [部署（deployment）](./../../01-basics/部署与运行/部署（deployment）.md) — Render 属于 PaaS 部署
- [Webhook 术语卡](./../../08-glossary/http-与-api-术语.md) — 下单通知后端的机制
- [认证（authentication）](./../../01-basics/网络与http/认证（authentication）.md) — Shopify App 的 Key/Secret 身份验证
- [GitHub](./../../01-basics/git-版本控制/GitHub.md) / [仓库（repository）](./../../01-basics/git-版本控制/仓库（repository）.md) — 代码源头
- [环境变量（environment variable）](./../../01-basics/数据格式与配置/环境变量（environment variable）.md) / [.env 文件](./../../01-basics/数据格式与配置/.env 文件.md) — 密钥怎么安全存

## 还没搞懂的点

- App Proxy 的具体配置步骤（在 Shopify 后台哪里配、URL 怎么写）
- 积分规则从"写死"改成"后台可配置"该怎么设计（存哪、怎么读）
- Shopify App 的 OAuth 完整认证流程（安装应用时跳转、回调、拿 token）
- Render 免费层的"冷启动"（闲置后首次请求会慢）会不会影响客户查余额
