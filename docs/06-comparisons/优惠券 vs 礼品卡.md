---
type: comparison
status: active
created: 2026-10-09
updated: 2026-10-09
tags:
  - comparison
  - shopify
---

# 优惠券 vs 礼品卡（Discount Code vs Gift Card）

## 一句话区别

- 礼品卡（Gift Card）是「钱包里的钱」——像钱，有余额，能分多次用，在**支付环节**当钱付掉
- 优惠券（Discount Code）是「结账时的打折凭证」——一条减价规则，用一次少一次额度，在**结账环节**先减价再付剩下的

## 用人话解释

两者都是 Shopify 原生的对象，都能由你的后端调 API 创建（见 [Shopify App 架构实战：VIP 积分与 Gift Card 后端](./../03-agent-architecture/实战架构案例/Shopify App 架构实战：VIP 积分与 Gift Card 后端.md)）。但它们长得像、作用完全不同：

- **礼品卡** = 顾客手里的一张**储值卡**。卡里有 100 块，这次花 70，卡里还剩 30，下次还能用。
- **优惠券** = 一张**打折券**，写着「满 100 减 20」。结账时输进去，当场减 20，这张券就作废了（除非设了能用多次）。

## 它们分别负责什么

| | Gift Card（礼品卡） | Discount Code（优惠券） |
|---|---|---|
| 本质 | 像钱，有余额 | 像减价规则，没余额 |
| 在哪生效 | 支付环节（当钱付） | 结账环节（先减价再付） |
| 能部分使用吗 | ✅ 能（花一半剩一半） | ❌ 不能（用掉就用掉） |
| Shopify 对象 | `GiftCard` | `PriceRule`（规则）+ `DiscountCode`（码） |
| 后端怎么发 | 调 Gift Card API | 调 Discount API：先建 PriceRule，再生成 DiscountCode |
| 核销谁来管 | Shopify 自动扣余额 | Shopify 自动验码减价 |

**新手记住：礼品卡是「钱包里的钱」，优惠券是「结账时用的打折凭证」。**

## 最关键的区别：谁负责记账

这是 [单一事实来源（single source of truth）](./../01-basics/数据格式与配置/单一事实来源（single source of truth）.md) 原则的再次应用。

### Shopify 只知道这些

对一张优惠券，Shopify 只知道：

- 这张码存在，规则是「满 X 减 Y」
- 有效期到哪天（`ends_at`）
- 最多能用几次（`usage_limit`）、已经用了多少次（`times_used`）

### Shopify 不知道这些

- 这张券是发给**哪个客户**的
- 客户是**什么时候赚到**这张券的
- 这张券有没有被**丢失 / 作废**
- 客户名下**一共有几张、攒了多少**

→ 所以 personal-center（个人账户）里要显示的「所得 / 所失 / 到期 / 积累」四个维度，**全靠你自己的 PostgreSQL 账本记**，Shopify 不提供。

## 三边关系（账本 vs 便利贴）

```
Shopify 里的 DiscountCode  = 券的真身（结账时真能减价）
你的 PostgreSQL 账本        = 归属关系（谁拥有、什么状态、何时到期）
Metafield 快照              = 只抄「当前有几张可用券」给前台快速显示
```

三边对不上时，以账本为准。注意：券比积分多一层——积分是纯你自己的数据，券是「Shopify 有真身、你记账本」，两边要对得上。

## 两个新手容易踩的坑

1. **「已使用」状态要自己同步**：Shopify 会自动把券标记成已用，但不会主动更新你的账本。要靠 [Webhook 术语卡](./../08-glossary/http-与-api-术语.md)（订单创建时，看这单用了哪张券，回来把账本里那张标记成「已用」）。
2. **「已过期」要自己算**：券过期后 Shopify 不再认它，但不会告诉你「这张过期了」。你的后端要拿当前日期对比账本里的到期时间，自己算出「已过期」状态。

## 一句话总结

- 发券 = 调 API（Shopify 原生能力，核销它自己管）
- 个人钱包 = 你的账本（所得 / 所失 / 到期 / 积累全靠 PostgreSQL）
- 券的真身在 Shopify、归属关系在你

## 相关页面

- [Shopify App 架构实战：VIP 积分与 Gift Card 后端](./../03-agent-architecture/实战架构案例/Shopify App 架构实战：VIP 积分与 Gift Card 后端.md)：这套后端架构的完整案例
- [单一事实来源（single source of truth）](./../01-basics/数据格式与配置/单一事实来源（single source of truth）.md)：账本 vs 便利贴的原则
- [Webhook 术语卡](./../08-glossary/http-与-api-术语.md)：把「已用」状态同步回账本的机制
- [Shopify Metafields（元字段）](./../03-agent-architecture/实战架构案例/Shopify Metafields（元字段）.md)：前台快速显示用的快照机制
- [PostgreSQL 术语卡](./../08-glossary/工程与工具术语.md)：存积分和券账本的数据库
