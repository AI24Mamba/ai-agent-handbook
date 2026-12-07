---
type: concept
status: draft
created: 2026-07-08
updated: 2026-07-08
tags:
  - concept
  - shopify
  - theme-development
---

# Shopify Metafields（元字段）

## 一句话总结

> **Metafield 就是给 Shopify 的某个东西（商品、页面、分类等）"贴附加上去的自定义信息"。**

当你需要存一些 Shopify 默认没有提供的字段时——就用 Metafields。

## 核心三要素

每个 Metafield 由三个部分唯一确定：

```
商品 A 的 面料成分 = "95%棉 + 5%氨纶"
         ↙        ↖       ↖
      命名空间     键       值
    (namespace)  (key)   (value)
```

| 要素 | 含义 | 类比 | 例子 |
|------|------|------|------|
| **Namespace** | 命名空间（文件夹名） | `custom`、`my_info`、`size_guide` |
| **Key** | 键名（文件名） | `fabric`、`fit_type` |
| **Value** | 值（文件内容） | `"95%棉 + 5%氨纶"` |

在 Liquid 模板中读取的路径就是：`product.metafields.custom.fabric`
→ 读作："这个商品 → custom 文件夹 → 找到 fabric 这个数据"

## 什么时候需要它

你的商品有默认字段（标题、价格、描述、图片），但大多数场景**这些不够用**：

```
你想在商品页加的额外信息：
✅ 面料成分："95%棉 + 5%氨纶"     ← 默认没有这个字段
✅ 版型："宽松"                   ← 默认没有
✅ 适合季节："夏季"                ← 默认没有
✅ 尺码对照表：{S, M, L}          ← 默认没有
✅ 是否新品：是/否                 ← 默认没有
```

**这些"默认没有的字段"就是 Metafields 的工作。**

## 5 种设置方法（从易到难）

### 方法 ❶ 后台 UI 手动定义 + 填值（推荐新手）

**两步走：**

**第 1 步：定义字段模板（让所有商品都有这个字段）**
```
设置(Settings) → 自定义数据(Custom data) → 商品(Product) → 添加定义
```

示例：
```
名称: 面料成分
键名(key): fabric（自动生成）
类型: 单行文本
```

**第 2 步：在商品上填值**
```
进入某个商品 → 拉到 Metafields 区域 → 填值 → 保存
```

### 方法 ❷ 商品编辑页直接添加（快捷，但不通用）

某个商品编辑页 → 拉到最底部 → "添加元字段" → 填 namespace/key/value

⚠️ 这只给**这一个商品**加字段，不会变成所有商品的通用字段。

### 方法 ❸ CSV 批量导入（适合几十上百个商品）

```csv
Handle,Title,Metafield: custom.fabric,Metafield: custom.fit_type
tshirt-black,黑色T恤,"95%棉 + 5%氨纶","宽松版型"
```

导出 CSV 时记得勾选"包括 Metafields"。

### 方法 ❹ GraphQL API（适合编程批量操作）

```graphql
mutation setMetafield {
  productUpdate(input: {
    id: "gid://shopify/Product/123456789",
    metafields: [{
      namespace: "custom",
      key: "fabric",
      value: "95% 棉 + 5% 氨纶",
      type: "single_line_text_field"
    }]
  }) { product { id } }
}
```

### 方法 ❺ Theme App Extension（高级开发）

如果你在开发 Shopify App，可以在 `extensions/` 目录下的 `metafields/` 文件夹里定义 Metafield schema。

## 在 Liquid 模板中读取

### 基本读取

```liquid
<!-- 直接输出 -->
{{ product.metafields.custom.fabric }}
<!-- 输出：95%棉 + 5%氨纶 -->
```

### 带条件判断

```liquid
{% if product.metafields.custom.fabric != blank %}
  <p><strong>面料：</strong>{{ product.metafields.custom.fabric }}</p>
{% endif %}
```

### 按类型读取

| Metafield 类型 | 怎么读取 | 输出 |
|---------------|---------|------|
| `single_line_text_field` | <code v-pre>{{ product.metafields.custom.fabric }}</code> | `"95%棉"` |
| `multi_line_text_field` | <code v-pre>{{ product.metafields.custom.care }}</code> | 多行文字 |
| `number_integer` | <code v-pre>{{ product.metafields.custom.weight }}</code> | `250` |
| `number_decimal` | <code v-pre>{{ product.metafields.custom.rating }}</code> | `4.5` |
| `boolean` | <code v-pre>{% if metafield == true %}</code> | `true/false` |
| `date` | <code v-pre>{{ product.metafields.custom.release_date }}</code> | `2026-07-08` |
| `color` | <code v-pre>{{ product.metafields.custom.bg_color }}</code> | `#FF6B35` |
| `json` | <code v-pre>{{ metafield &#124; parse_json }}</code> | 复杂结构 |

### JSON 类型的高级用法

```liquid
{% assign chart = product.metafields.custom.size_chart | parse_json %}
<ul>
  {% for size in chart %}
    <li>{{ size[0] }}：{{ size[1] }}</li>
  {% endfor %}
</ul>
```

### 按 Metafield 控制区块显示

```liquid
{% if product.metafields.custom.show_size_guide == true %}
  {% render 'size-guide' %}
{% endif %}
```

## 新手最容易踩的坑

| 坑 | 说明 | 避免方法 |
|----|------|---------|
| **命名空间用错** | 模板里读 `my_ns.xxx` 但后台用 `custom.xxx` | 统一用 `custom` 命名空间 |
| **类型不匹配** | 存了文本却用 `| parse_json` | 检查 Metafield 定义里的类型 |
| **忘了先定义** | 只在商品页加了值，没去自定义数据里先定义 | 正式场景：先定义再填值 |
| **以为所有商品自动有** | 定义了字段 ≠ 每个商品都填了值 | 模板里始终判断 `!= blank` |
| **布尔类型误用** | `true` 是布尔值不是字符串 `"true"` | <code v-pre>{% if metafield == true %}</code> |
| **挂错资源** | product 的 metafield 在 collection 上读不到 | 确认是挂在哪类资源上的 |

## 一句话记住

> **Metafield = 后台贴标签 → 前端按标签展示。Shopify 默认不够用时，就靠它。**

## 相关概念

- [Shopify CLI](./../../07-tools/Shopify CLI.md): 主题开发工具，搭配 Metafields 一起使用
- Liquid（模板语言）: Shopify 主题模板语言（如果后面建了的话）
- [JSON](./../../01-basics/数据格式与配置/JSON.md): JSON 类型 Metafield 的数据格式

## 我还没搞懂的点

- Metafield 定义（Definition）和 Resources（资源/类别的正确定义关系
- 怎么在 Shopify 2.0 的 Section Schema 中引用 Metafield 让商家在后台动态选择
- Metafield 查询性能——单个商品上太多 Metafield 会影响加载速度吗？
