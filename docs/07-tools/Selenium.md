---
type: entity
status: active
created: 2026-06-16
updated: 2026-06-16
source_files:
  - "Clippings/After 10 years as an engineer, the thing I'd teach new vibe coders first build tools with Claude Code that cost zero tokens to run.md"
tags:
  - tool
  - web
  - automation
  - testing
---

# Selenium

## 这是什么

Selenium 是一个**浏览器自动化工具**。它可以用代码控制浏览器，模拟人在网页上的操作：打开网页、点击按钮、填写表单、读取页面内容。

确定性的——同样的操作流程，每次得到同样的结果（只要网站没改版）。

## 它解决什么问题

当你需要让程序"像一个真人一样操作网页"时，Selenium 是最常用的工具。典型场景：

- **网页爬虫**：从网站上抓取数据（价格、新闻、招聘信息）
- **自动化测试**：自动检查一个网站的功能是否正常（登录流程、表单提交等）
- **重复性网页操作**：批量填表、批量下载、定时检查网页变化

## 为什么在这个知识库里重要

Selenium 是"用 LLM 构建确定性工具"这个策略的**典型代表工具**。

在 Reddit 的讨论中多次被提到：与其每次让 LLM 去"看网页并总结"，不如让 LLM **写一个 Selenium 脚本**，脚本自己每天跑，不花 Token。脚本坏了再让 LLM 修。

也有人用它来做更复杂的事——用 LLM 构建 Selenium 代码来控制 Appium（手机端的类似工具），实现移动端的自动化。

## 新手先记住什么

- Selenium 是一个**代码库（[Python](./Python.md) 可以直接 pip install）**，不是单独的软件
- 它控制的是**真实的浏览器**（Chrome、Firefox 等），不是模拟的
- 写 Selenium 脚本需要理解网页的 HTML 结构（知道你要点哪个按钮、读哪个区域）
- **现在你可以用 [Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md) 帮你写 Selenium 脚本**，不需要自己精通 HTML
- 和 LLM 相比：Selenium 脚本跑一次不花 [Token](./../02-ai-concepts/llm-基础/Token.md)，LLM 每次跑都花 [Token](./../02-ai-concepts/llm-基础/Token.md)
- Selenium 是确定性的，同样的网页同样的操作，结果一样

## 相关概念

- [确定性程序与非确定性程序](./../01-basics/编程语言基础/确定性程序与非确定性程序.md): Selenium 是确定性工具的典型代表
- [Python](./Python.md): Selenium 最常用的语言
- [Agent](./../02-ai-concepts/agent-与工具/Agent.md): AI [Agent](./../02-ai-concepts/agent-与工具/Agent.md) 也可以调用 Selenium 作为工具
- [API](./../01-basics/网络与http/API.md): 如果网站有 API，优先用 API 而不是 Selenium（更稳定）

## 相关来源

- After 10 years as an engineer, the thing I'd teach new vibe coders first — Reddit 讨论中多次提到 Selenium

## 我还没搞懂的点

- Selenium 和 Firecrawl 这类"专门的爬虫服务"有什么区别？什么时候该用哪个？
- Appium 和 Selenium 的具体关系？代码写法一样吗？
