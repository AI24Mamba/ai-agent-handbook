---
type: entity
status: draft
created: 2026-12-07
updated: 2026-12-07
source_count: 0
tags:
  - 实体
  - 文档
  - 静态网站
  - 前端
  - ssg
---

# VitePress

## 这是什么

VitePress 是一个**静态网站生成器（SSG，Static Site Generator）**——它把你写好的一堆 Markdown 文件，自动编译成一个**带导航、带全文搜索的网站**。整个网站编译完就是一堆纯 HTML/JS/CSS 文件，放到任何静态托管平台上就能访问。

- 官网：vitepress.dev
- 底层：Vue + Vite（所以叫 VitePress）
- 主要用途：写**技术文档 / 知识手册 / 开源项目官网**

## 一句话类比

**VitePress = 把「一柜子 Markdown 笔记」自动排版成一本有目录、能搜索的书，并搬到网上。**

## 它解决什么问题

你有一堆 Markdown 知识笔记，想让别人也能在网页上阅读，而不是要求对方装 Obsidian：

| 痛点 | VitePress 怎么解决 |
|------|------------------|
| 笔记散在文件夹里，别人没法读 | 编译成一个网站，任何人用浏览器打开 |
| 想有目录/侧边栏导航 | 在配置文件里定义 `nav`（顶部）和 `sidebar`（左侧），自动生成 |
| 想在几千条笔记里搜索 | 内置**本地全文搜索**（`search: { provider: 'local' }`），支持中文 |
| 想自动部署 | 配 [GitHub Actions（CI_CD）](./../01-basics/部署与运行/GitHub Actions（CI_CD）.md)，push 到 GitHub 就自动构建发布到 GitHub Pages |

## 新手先记住什么

1. **输入 Markdown，输出静态网站**——你只管写 `.md`，其余交给它。
2. **三条命令**：
   - `npm run docs:dev` —— 本地启动预览（改文件实时刷新）
   - `npm run docs:build` —— 编译成最终静态文件（到 `docs/.vitepress/dist`）
   - `npm run docs:preview` —— 本地预览编译结果
3. **配置集中在 `docs/.vitepress/config.mts`** —— nav、sidebar、搜索、`lastUpdated`、代码行号都在这里。
4. **链接用相对路径**，不是 Obsidian 的 `双链`——例如 `[变量](../01-basics/变量.md)`。

## 在这个知识库里的作用

本知识库正把它作为**开源发布工具**：把 `02 Wiki/` 等笔记层编译成一本公开的「AI Agent 技术手册」，通过 [GitHub Actions（CI_CD）](./../01-basics/部署与运行/GitHub Actions（CI_CD）.md) 自动部署到 GitHub Pages。Obsidian vault 仍是「单一事实来源」，VitePress 网站是它的「发布层快照」。

## 相关概念

- [Node.js](./Node.js.md) —— VitePress 运行在 Node.js 上，用 npm 安装
- [GitHub](./../01-basics/git-版本控制/GitHub.md) —— 存仓库 + GitHub Pages 托管
- [GitHub Actions（CI_CD）](./../01-basics/部署与运行/GitHub Actions（CI_CD）.md) —— 自动构建部署
- [部署（deployment）](./../01-basics/部署与运行/部署（deployment）.md) —— 编译产物部署到静态托管
- [前端与后端（frontend vs backend）](./../01-basics/前端与网页/前端与后端（frontend vs backend）.md) —— VitePress 做的是前端静态页面
- [仓库（repository）](./../01-basics/git-版本控制/仓库（repository）.md) —— 网站源码本身也是一个 git 仓库

## 相关来源

- VitePress 官方文档：https://vitepress.dev

## 我还没搞懂的点

- 怎么在 Markdown 里混用 Vue 组件（自定义首页/交互模块）
- 主题定制（默认主题怎么改配色、字体）
- 中文搜索的默认分词效果如何，需不需要额外配置
