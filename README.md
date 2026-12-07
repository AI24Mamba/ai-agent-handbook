# AI Agent 技术手册

> 一本面向零基础学习者的中文 AI Agent 开发手册——从日常开发实践中逐条沉淀，按「基础概念 → AI 核心 → Agent 架构 → 实战避坑」渐进式编排。

## 在线阅读

📖 `https://<你的用户名>.github.io/<你的仓库名>/`

（首次部署后替换为实际地址）

## 这是什么

本手册源自一个长期维护的 Obsidian 知识库：把日常和 AI 协作过程中遇到的概念、术语、代码模式、报错，逐条编译成「看得懂、找得到、能复习」的中文知识网络，再通过 [VitePress](https://vitepress.dev) 编译成带**中文全文搜索**的静态网站。

核心原则只有一条：**知识库是长期资产，聊天只是中间过程**——有用的结论要沉淀下来，而不是随对话消失。

## 本地运行

```bash
npm install
npm run docs:dev      # 本地预览 http://localhost:5173
```

## 构建

```bash
npm run docs:build     # 编译到 docs/.vitepress/dist
npm run docs:preview   # 预览编译结果
```

## 章节目录

- **序言**（`docs/guide/`）——关于本手册、学习路线图、AI 协作规范、程序运转的统一公式
- **基础**（`docs/01-basics/`）
  - 编程语言基础 · 命令行与文件系统 · git-版本控制 · 网络与 HTTP · 数据格式与配置 · 依赖与包管理 · 前端与网页 · 部署与运行
- **AI 概念**（`docs/02-ai-concepts/`）
  - LLM 基础 · 检索与知识 · Agent 与工具
- **Agent 架构**（`docs/03-agent-architecture/`）
  - Claude Code 实践 · Harness 与工作流 · 实战架构案例
- **代码模式**（`docs/04-code-patterns/`）
- **报错与避坑**（`docs/05-troubleshooting/`）
- **对比辨析**（`docs/06-comparisons/`）
- **工具与平台**（`docs/07-tools/`）
- **术语速查表**（`docs/08-glossary/`）——6 张主题词汇表
- **附录**（`docs/appendix/`）——原始资料学习笔记

## 部署

每次 push 到 `main` 分支，GitHub Actions 会自动构建并部署到 GitHub Pages（见 `.github/workflows/deploy.yml`）。

**首次部署前**，需要在仓库 `Settings → Pages` 里把 Source 设为 **GitHub Actions**。

## 维护

本仓库是知识库的**发布快照**；知识在本地 Obsidian vault 里持续沉淀，通过一个本地转换脚本同步到 `docs/`。站点侧边栏由该脚本自动生成（`docs/.vitepress/sidebar.mts`），请勿手改。

## 许可

知识内容为个人学习笔记，代码与站点配置可自由使用。
