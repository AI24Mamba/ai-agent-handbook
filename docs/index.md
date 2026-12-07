---
layout: home

hero:
  name: "AI Agent 技术手册"
  text: "从日常开发实践沉淀的知识库"
  tagline: "面向零基础学习者的中文 AI 开发手册：基础概念 → AI 核心 → Agent 架构 → 实战避坑"
  actions:
    - theme: brand
      text: 开始阅读
      link: /guide/学习路线图
    - theme: alt
      text: 关于本手册
      link: /guide/

features:
  - icon: 📚
    title: 编程与工程基础
    details: 变量、函数、Git、HTTP、JSON、部署……把零散术语串成看得懂的地基。
    link: /01-basics/
  - icon: 🤖
    title: AI 核心概念
    details: Prompt、Token、Embedding、RAG、Agent、MCP——看懂 AI 代码在说什么。
    link: /02-ai-concepts/
  - icon: 🏗️
    title: Agent 架构与工程化
    details: Claude Code、Harness、Skills、Hooks、云托管，以及真实项目的架构实战。
    link: /03-agent-architecture/
  - icon: 🛠️
    title: 代码模式与避坑
    details: 可复用的代码套路 + 真实报错的排查记录，拿来就能用。
    link: /04-code-patterns/
  - icon: 🔍
    title: 对比与辨析
    details: RAG vs LLM Wiki、API vs SDK、Git vs GitHub……一次看清易混淆概念。
    link: /06-comparisons/
  - icon: 📖
    title: 术语速查表
    details: 上百个英文术语的中文速查，忘了就查。
    link: /08-glossary/
---

## 这本手册是什么

这是一个**长期维护的知识库**的公开版：把日常和 AI 协作中遇到的概念、术语、代码模式、报错，逐条编译成「看得懂、找得到、能复习」的中文知识网络，再用 [VitePress](./07-tools/VitePress.md) 编译成带全文搜索的静态网站。

核心原则只有一条：**知识库是长期资产，聊天只是中间过程**——有用的结论要沉淀下来，而不是随对话消失。

## 怎么用

- 顶部搜索框支持**中文全文搜索**，直接搜你想查的词
- 左侧边栏按「基础 → AI 概念 → Agent 架构」渐进式展开
- 每条内容尽量遵守：**先讲人话 → 再讲用途 → 给最小例子 → 再抽象**
