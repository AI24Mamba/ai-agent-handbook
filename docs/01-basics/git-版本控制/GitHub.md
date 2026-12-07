---
type: concept
status: active
created: 2026-05-03
updated: 2026-06-23
source_count: 0
tags:
  - basics
  - engineering
---

# GitHub

## 一句话解释

GitHub 是一个用来托管 Git 仓库和协作开发的平台。

## 它到底是什么

Git 是本地记录代码历史的工具，而 GitHub 是把仓库放到网上、方便协作、分享和备份的平台。

在 GitHub 上，你常会看到：

- 仓库代码
- README
- [issues](./../../08-glossary/工程与工具术语.md)
- pull requests
- release

## 为什么重要

- 大量开源 AI 项目都托管在 GitHub 上
- 学看 AI 项目，很多时候就是在学会读 GitHub 仓库
- 和别人或 LLM 协作时，GitHub 常是共享代码的中心

## 最小例子

```text
本地仓库 -> push 到 GitHub -> 别人可以看到和协作
```

## 常见误解

- GitHub 不是 Git，本质上是平台，不是版本控制工具本身
- 不是所有代码都必须公开，GitHub 也支持私有仓库

## 相关工具或对象

- [Git](./Git.md)
- [仓库（repository）](./仓库（repository）.md)
- README
- [Issue 术语卡](./../../08-glossary/工程与工具术语.md)
- [提交（commit）](./提交（commit）.md)
- [分支（branch）](./分支（branch）.md)

## Pull Request（PR）详解

### PR 是什么

Pull Request（简称 PR）是 GitHub 这类云端平台提供的**代码合并申请功能**，不是 Git 本身的命令。

> **PR = 你在网页上点按钮说："请求把我的分支合并到主分支"**

### PR 在流程中的位置

```
你改完代码
    ↓
① git add        ← 标记改动
② git commit     ← 打包成提交（本地快照）
③ git push       ← 把你的分支推到 GitHub（不是 main）
    ↓
④ 在 GitHub 网页创建 PR  ← 申请合并
    ↓
⑤ 审查代码 → 讨论 → 修改
    ↓
⑥ 点 GitHub 上的 "Merge" 按钮 ← 云端执行合并
```

关键顺序：**`add → commit → push → PR → merge`**

### 本地 merge vs PR 对比

| | 本地 `git merge` | PR 流程 |
|------|----------------|---------|
| **谁在做** | 你一个人在终端 | 你提申请，有人/机器人审查 |
| **在哪合并** | 本机 | GitHub 网页 |
| **审批** | 不需要 | 需要 Approve |
| **自动化检查** | 无 | 可配置 CI 自动跑测试 |
| **适用** | 独立开发 | 团队协作 / 开源项目 |
| **速度** | 最快 | 较慢但有质量门禁 |

### 独立开发者怎么选

你当前一个人写项目，直接用**本地 merge**最省事：

```bash
git checkout main
git merge feature-branch
git push origin main
```

但你也可以故意走 PR 流程——像 Boris 说的"高阶仪式感"：

1. **强迫自己复检**：在 PR 页面看 Diff，经常能发现自己的逻辑漏洞
2. **记录决策**：PR 里的讨论可以作为"为什么这么改"的日志资产

### 一句话记住

> **本地 merge 是你自己在终端签字，PR 是在网页上提交申请等审批。**

## 相关来源

- 暂无

## Issue、PR、Project 三者如何配合

三个工具构成 GitHub 的项目管理三件套：

| 工具 | 角色 | 类比 |
|------|------|------|
| **Issue** | 提出"要做什么" | 便利贴——记录任务和问题 |
| **PR** | 完成"我做好了" | 快递包裹——代码改好了，申请合并 |
| **Project** | 看"整体进度" | 看板——把所有便利贴排成"待办→进行中→已完成" |

### 典型协作流程

```
① 有人建 Issue："登录页按钮无响应"
② Issue 被分配到开发者 @xiaoming
③ @xiaoming 创建分支 fix-login-button，写代码
④ 提 PR，描述里写 Closes #42（关联那个 Issue）
⑤ PR 通过审查、CI 测试通过、合并
⑥ Issue #42 自动关闭 ✅
⑦ 在 Project 看板上，这张卡片从"进行中"拖到"已完成"
```

> 详见 [Issue 术语卡](./../../08-glossary/工程与工具术语.md)

## 我还想继续弄懂的问题

- fork 和 PR 有什么区别？fork 后提 PR 的工作流是怎样的？
