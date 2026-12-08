---
type: entity
status: active
created: 2026-12-07
updated: 2026-12-08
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

## 构建排错（实战踩坑）

把 Obsidian 知识库编译成 VitePress 站点时，踩过三个真实坑：

### 坑 1：<code v-pre>{{ }}</code> 被 Vue 当插值吃掉

Markdown 里出现 <code v-pre>{{ ... }}</code>（如 Liquid 模板、GitHub Actions 的 <code v-pre>${{ secrets.X }}</code>）时，Vue 会把它们当成模板插值去执行，后果有两种：

- **未闭合的 <code v-pre>{{</code>**（如行内代码 <code v-pre>`{{ product.`</code>）→ 构建直接报错 `Interpolation end sign was not found`
- **闭合的 <code v-pre>{{ xxx }}</code>** → 静默渲染成空（插值结果被丢弃）

**规律**：围栏代码块（三个反引号包裹的代码块）里的 <code v-pre>{{ }}</code> 是安全的——语法高亮器 shiki 会把 `{` 和 `}` 拆成独立 token，Vue 看不到连续的 <code v-pre>{{</code>。**只有行内代码和纯文本里的花括号会出问题**。

**解决**：用 `v-pre` 保护——

- 行内代码：<code v-pre>`{{ x }}`</code> 改成 <code v-pre><code v-pre>{{ x }}</code></code>
- 纯文本：用 <code v-pre><span v-pre>{{ x }}</span></code> 包裹

### 坑 2：Markdown 表格里的 `|` 破坏列分隔

表格单元格里的行内代码若含 `|`（如 <code v-pre>`{{ metafield &#124; parse_json }}`</code>），markdown 会把 `|` 当成列分隔符，一列拆成两列，表格错乱、报 `Element is missing end tag`。

**解决**：把单元格里的 `|` 转成 HTML 实体 `&#124;`（浏览器显示为 `|`，但不会再被当分隔符）。

### 坑 3：死链检查

`npm run docs:build` 会在渲染阶段检查内部链接，死链会打印 `dead link` 警告。把 Obsidian 双链转成相对路径时，**未解析的链接要转成纯文本**（而不是留着 `...`），这样就不会产生死链。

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
