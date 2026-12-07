---
type: concept
status: draft
created: 2026-06-30
updated: 2026-06-30
tags:
  - code-pattern
  - shopify
  - theme-development
---

# 代码模式：Shopify 主题开发工作流

## 适用场景

你自己有一个 Shopify 商店（比如 `你的商店名.myshopify.com`），需要定制或从头开发在线商店模板（主题）。

这套流程覆盖了从**登录商店 → 拉取主题 → 本地开发 → 预览测试 → 发布上线**的完整闭环。

## 完整工作流

### 第 1 步：登录你的 Shopify 商店

```bash
shopify login --store your-store-name.myshopify.com
```

这会打开浏览器让你完成 OAuth 授权。完成后，[Shopify CLI](./../07-tools/Shopify CLI.md) 会记住你的登录状态。

验证登录成功：
```bash
shopify whoami
```

### 第 2 步：查看现有主题

```bash
shopify theme list
```

会列出商店里所有主题，包含每个主题的 ID 和状态（published / unpublished）。

> 💡 **建议**：先创建一个"开发副本"主题来改，不影响线上正式主题。
> 方法：在 Shopify 后台 Theme > Actions > Duplicate，然后记下这个副本的 ID。

### 第 3 步：拉取主题到本地

```bash
# 按主题名拉取
shopify theme pull --theme "Dawn"

# 按主题 ID 拉取（更精确）
shopify theme pull --theme 123456789

# 只拉取特定文件（加快速度）
shopify theme pull --theme 123456789 --only templates/index.json
```

拉取后，你的当前目录会多出一个主题文件夹（以主题名命名）。

### 第 4 步：本地开发 + 实时预览 🔄

```bash
cd your-theme-name
shopify theme dev
```

这一步会做三件事：
1. 启动本地开发服务器（通常在 `http://localhost:9292`）
2. 把本地主题文件**自动同步**到 Shopify 的预览主题
3. 在浏览器自动打开一个带 `?preview_theme_id=xxx` 参数的预览 URL

**此时你的操作流程：**
```
编辑本地 .liquid / .json / .css / .js 文件
    ↓  （Shopify CLI 自动检测变化并同步）
Shopify 预览主题自动更新
    ↓  （浏览器页面自动刷新）
你马上看到修改效果
```

常用选项：
```bash
# 指定同步到哪个主题（按 ID）
shopify theme dev --theme 123456789

# 不自动打开浏览器
shopify theme dev --no-open

# 忽略某些目录变化
shopify theme dev --ignore="node_modules/**"

# 指定端口
shopify theme dev --port=3000
```

### 第 5 步：手动推送最新版到线上

开发完成后，把本地文件推送覆盖到指定主题：

```bash
# 推送到已有主题
shopify theme push --theme 123456789

# 推送到新主题（创建一个副本）
shopify theme push --unpublished

# 推送特定文件（不是全部）
shopify theme push templates/index.json sections/hero.liquid

# ⚠️ 直接发布上线（确认无误后再用）
shopify theme push --publish
```

### 第 6 步：拉取线上最新版（需要时）

```bash
# 覆盖本地方线上版本
shopify theme pull --theme 123456789

# 只拉取特定文件
shopify theme pull --theme 123456789 --only templates/index.json
```

## 图形化流程

```
 shopify login
      ↓
 shopify theme list          ← 看看有什么主题
      ↓
 shopify theme pull          ← 把主题拉到本地
      ↓
 ┌─────────────────────────┐
 │  shopify theme dev       │  ← 本地改代码 → 自动同步 → 实时预览
 │                          │
 │  编辑 .liquid 文件       │  ← 这是核心循环
 │  → 浏览器自动刷新        │
 └─────────────────────────┘
      ↓  开发完毕
 shopify theme push         ← 推回线上
      ↓
 shopify theme push --publish  ← 确认无误后发布
```

## 每部分在干什么

| 命令 / 步骤 | 在干什么 |
|-------------|---------|
| `shopify login` | OAuth 认证——让 CLI 有权限操作你的商店 |
| `shopify theme list` | 查询商店的所有主题，拿到 ID |
| `shopify theme pull` | 从 Shopify 服务器下载主题文件到本地 |
| `shopify theme dev` | 启动本地服务器 + 文件监听 + 实时同步 + 浏览器自动刷新 |
| `shopify theme push` | 把本地文件上传到 Shopify 服务器，覆盖指定主题 |
| `--publish` 参数 | 上传的同时把该主题设为商店的**公开线上版本** |
| `--unpublished` 参数 | 上传到一个全新的未发布主题（安全测试用） |
| `--only` 参数 | 只拉取/推送指定文件，不是全部 |
| `--ignore` 参数 | 让 dev 模式忽略某些文件的变动 |

## 哪些地方可以替换

- **`your-store-name.myshopify.com`** → 换成你自己的商店域名
- **`123456789`** → 换成你的主题 ID（`shopify theme list` 查看）
- **`your-theme-name/`** → 换成你的本地主题文件夹名
- **`templates/index.json`** → 换成你要单独操作的文件路径

## ⚠️ 安全红线

1. **永远不要直接 `shopify theme push --publish`**——先用 `shopify theme dev` 在预览模式充分测试
2. **创建开发副本**——在 Shopify 后台把线上主题复制一份，在副本上开发
3. **开发前先 pull**——确保本地文件是最新版本，避免覆盖别人的改动
4. **重大改动前备份**——`shopify theme pull` 做个本地完整备份

## 相关概念

- [Shopify CLI](./../07-tools/Shopify CLI.md): [Shopify CLI](./../07-tools/Shopify CLI.md) 工具本身（安装、认证、命令详解）
- Liquid（模板语言）: Shopify 主题使用的模板语言（如果后面建了的话）
- [命令行（command line）](./../01-basics/命令行与文件系统/命令行（command line）.md): 终端基础知识
- [Git](./../01-basics/git-版本控制/Git.md): 用 Git 管理主题文件版本，配合 AI 协作
- 代码模式：Git + AI 协作工作流: 用分支做安全实验区

## 常见问题

**Q: `shopify theme dev` 报认证错误？**
A: 重新 `shopify login` 一次。认证令牌会过期。

**Q: 改了文件但浏览器没变化？**
A: 检查 `shopify theme dev` 有没有在运行（可能不小心 Ctrl+C 了）。如果还在运行，检查终端有没有报错（比如 Liquid 语法错误）。

**Q: 想同时开发多个主题？**
A: 开多个终端窗口，分别进不同主题文件夹，各跑一个 `shopify theme dev`。

**Q: Liquid 文件报红怎么办？**
A: [Shopify CLI](./../07-tools/Shopify CLI.md) 会在终端显示错误行号和原因。最常见的是 <code v-pre>{% %}</code> 标签没有正确闭合。
