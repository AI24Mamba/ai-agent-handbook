---
type: entity
status: draft
created: 2026-06-30
updated: 2026-06-30
source_count: 0
tags:
  - shopify
  - cli
  - theme-development
---

# Shopify CLI

## 这是什么

Shopify CLI 是一个**终端命令行工具**，让你可以在自己的电脑上开发 Shopify 在线商店的主题（模板），并和你的线上 Shopify 商店实时联动。

- 全称：Shopify Command Line Interface
- 用途：主题开发、本地预览、文件同步、发布上线
- 安装方式：`npm install -g @shopify/cli @shopify/theme`
- 官方文档：[shopify.dev/docs/themes/tools/cli](https://shopify.dev/docs/themes/tools/cli)

## 它解决什么问题

在 Shopify 上改模板以前只有两种方式：
1. 在 Shopify 后台的在线代码编辑器里直接改——没有本地 IDE、没有 Git 版本控制、没有实时预览
2. 手动下载主题文件 → 本地改完 → 再手动上传——流程繁琐，容易出错

Shopify CLI 解决了这几个痛点：

| 痛点 | CLI 怎么解决 |
|------|-------------|
| 不能本地开发 | `shopify theme dev` 启动本地服务器，浏览器实时预览 |
| 不能版本控制 | 主题文件就在本地文件夹，可以用 Git 管理 |
| 手动上传麻烦 | `shopify theme push` 一键推送 |
| 多个主题难管理 | `shopify theme list` 查看所有主题，随时切换 |
| 改坏无法恢复 | 先推到**未发布的预览主题**测试，确认无误再发布 |

## 新手先记住什么

1. **登录是一切的基础**——先 `shopify login --store 你的商店名.myshopify.com`，所有操作都依赖认证
2. **永远不要直接 `--publish`**——先用 `shopify theme dev` 的预览模式测试，确认没问题再发布
3. **本地文件是源头**——`shopify theme pull` 从线上拉，`shopify theme push` 往线上推，本地是你的主工作区
4. **核心三条命令**：`pull`（拉下来）→ `dev`（改+预览）→ `push`（推上去）
5. **创建副本再开发**——建议复制一个"开发版"主题来改，不影响线上的正式主题

## 在这个知识库里的作用

把 Shopify 主题开发涉及的工具和工作流集中在这里。如果你接下来要学 Shopify 模板开发（Liquid 语言、section、block），这个工具是你和线上商店之间的桥梁。

## 基础命令速查

### 安装 & 认证
```bash
npm install -g @shopify/cli @shopify/theme
shopify login --store your-store.myshopify.com
shopify whoami                    # 查看登录状态
```

### 主题管理
```bash
shopify theme list                # 查看所有主题
shopify theme init 主题名          # 从 Dawn 主题创建新主题
```

### 同步操作
```bash
shopify theme pull --theme ID     # 线上 → 本地
shopify theme push --theme ID     # 本地 → 线上
shopify theme push --publish      # ⚠️ 直接发布上线
shopify theme push --unpublished  # 推到未发布的新主题
```

### 本地开发（核心）
```bash
cd 你的主题文件夹
shopify theme dev                 # 启动本地预览服务器
shopify theme dev --theme ID      # 指定同步到哪个主题
shopify theme dev --no-open       # 不自动打开浏览器
```

## 相关概念

- Liquid（模板语言）: Shopify 主题使用的模板语言（如果后面建了的话）
- [命令行（command line）](./../01-basics/命令行与文件系统/命令行（command line）.md): 终端操作的基础知识
- npm（包管理器）: 用 npm 安装 Shopify CLI
- [Git](./../01-basics/git-版本控制/Git.md): 用 Git 管理主题文件的版本

## 相关来源

- Shopify 官方文档: [shopify.dev/docs/themes/tools/cli](https://shopify.dev/docs/themes/tools/cli)

## 我还没搞懂的点

- Liquid 模板语言的具体语法（<span v-pre>{% %}</span> 标签、<span v-pre>{{ }}</span> 输出、过滤器）
- Shopify 主题的 section / block / schema 机制
- 如何在本地调试 Liquid 报错
