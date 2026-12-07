---
type: entity
status: draft
created: 2026-06-29
updated: 2026-06-29
source_count: 1
tags:
  - obsidian
  - wiki
  - knowledge-management
  - ai-agent
---

# obsidian-wiki

## 这是什么

**obsidian-wiki** 是一个 [Python](./Python.md) 工具包，让你用 AI 编程 [Agent](./../02-ai-concepts/agent-与工具/Agent.md)（如 [Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md)、Cursor、Windsurf）来自动维护 [Obsidian](./Obsidian.md) 知识库。它把 [Andrej Karpathy 的 LLM Wiki 模式](./../02-ai-concepts/检索与知识/LLM Wiki.md) 做成了即装即用的技能系统。

一句话：装了这个，AI Agent 就能帮你**自动读资料 → 提炼概念 → 建立链接 → 更新索引**，不用你每次手工跑 /ingest。

```bash
pip install obsidian-wiki
# 或者
npx skills add obsidian-wiki
```

GitHub：<https://github.com/Ar9av/obsidian-wiki>

## 它解决什么问题

手工维护知识库有三个痛点：
1. **读完就忘**——看了文章但懒得整理进 Obsidian
2. **链接靠手点**——概念之间有关系，但手动加 `wikilink` 太累
3. **索引永远过时**——新增了页面但忘记更新导航和 index

obsidian-wiki 让 AI Agent 接管这些事：读取来源 → 提炼关键概念 → 自动双向链接 → 维护索引和地图。

## 核心技能

| 技能 | 对应我们的做法 | 干什么 |
|------|-------------|--------|
| `wiki-ingest` | `/ingest` 命令 | 读取新资料，提取概念/术语/实体，写入 wiki |
| `wiki-query` | Query 工作流 | 回答问题时先查已有 wiki，再回头查原始资料 |
| `wiki-lint` | Lint 工作流 | 检查孤儿页面、重复概念、过时内容 |

它还支持一些我们目前没有的能力：
- **Delta 跟踪**：只处理新增/变化的内容，避免重复劳动
- **多代理历史回溯**：查看知识库随时间的演化
- **图谱可视化**：导出 `graph.json` / GraphML / Neo4j / 可交互 HTML
- **标签 Taxonomy 治理**：自动整理和规范标签体系
- **置信度标注**：标注每条知识的可信程度

## 新手先记住什么

- 它是给 **AI [Agent](./../02-ai-concepts/agent-与工具/Agent.md) 用的工具**，不是给你手动操作的
- 核心思路和我们现在的 Hook + `/ingest` 系统**完全一致**——都是把 Karpathy 的 [LLM Wiki](./../02-ai-concepts/检索与知识/LLM Wiki.md) 理念落地
- 如果你不想自己写 Hook 脚本，可以用它开箱即用；如果你想深度定制（像我们现在这样），自己的 Hook 系统更灵活
- 支持多个 AI 编程工具（[Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md) / Cursor / Windsurf / Pi），不绑定单一平台

## 在这个知识库里的作用

这是一个**参考对标**。我们现在的知识沉淀系统（Stop Hook 打分 → 自动触发 /ingest → SessionEnd 存档）是自己用 [Python](./Python.md) Hook 脚本搭建的。obsidian-wiki 是社区里同一理念的另一种实现。

两者的核心哲学相同：**知识库是长期资产，聊天只是中间过程。** 差异在于实现方式——我们是轻量自定义 Hook，它是完整 Python 包。

## 相关概念

- [02 Wiki/Syntheses/LLM Wiki](./../02-ai-concepts/检索与知识/LLM Wiki.md) — Karpathy 的 [LLM Wiki](./../02-ai-concepts/检索与知识/LLM Wiki.md) 原始理念
- [RAG vs LLM Wiki](./../06-comparisons/RAG vs LLM Wiki.md) — 运行时检索 vs 长期编译的对比
- [代码模式：自动知识沉淀 Hook 系统](./../04-code-patterns/代码模式：自动知识沉淀 Hook 系统.md) — 我们当前的实现方案
- [Claude Code Hooks 参考](./../03-agent-architecture/claude-code-实践/Claude Code Hooks 参考.md) — Hook 系统基础
- [Obsidian](./Obsidian.md) — 承载知识库的工具

## 相关来源

- [GitHub](./../01-basics/git-版本控制/GitHub.md): <https://github.com/Ar9av/obsidian-wiki>
- `Clippings/我的收藏 2.md`（已处理）

## 我还没搞懂的点

- Delta 跟踪的具体实现机制——它怎么判断"这段内容已经处理过了"？
- 和我们现有 Hook 系统的兼容性——能不能在保留自定义 Hook 的同时，借用它的图谱导出等功能？
