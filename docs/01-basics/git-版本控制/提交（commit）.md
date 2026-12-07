---
type: concept
status: active
created: 2026-05-03
updated: 2026-05-03
source_count: 0
tags:
  - basics
  - engineering
---

# 提交（commit）

## 一句话解释

提交就是把当前一组改动正式记录进 Git 历史里。

## 它到底是什么

写代码过程中，你会不断修改文件。等改到一个相对完整的阶段时，就可以做一次 commit，把这一组改动连同说明文字一起保存下来。

你可以把 commit 理解成“一个可回看的存档点”。

## 为什么重要

- 它帮助你回顾自己改了什么
- 出问题时更容易定位是哪次改动引起的
- 和别人或 LLM 协作时，commit message 很重要，因为它说明这次改动的目的

## 最小例子

```text
git commit -m "add basic API example"
```

## 常见误解

- commit 不是自动上传到 [GitHub](./GitHub.md)，它首先只是本地记录
- commit message 不应该只写”update”，最好写清这次改动的意义

## 补提交：git commit --amend

已经 commit 了，但发现漏了几个文件没加进去？可以用 `--amend` 把新改动”补”进最近一次 commit：

```bash
# 1. 先把漏掉的文件暂存
git add .

# 2. 补进上一次 commit（沿用原来的备注信息，不重新编辑）
git commit --amend --no-edit
```

### 执行后会发生什么

- **Commit ID 会变化** — 因为 commit 的内容变了，Git 会重新计算哈希值，生成一个全新的 Commit ID
- **旧 Commit ID 去哪了** — 没有消失！可以通过 `git reflog` 找到旧的 ID。`HEAD@{0}` 是 amend 后的新 ID，`HEAD@{1}` 是 amend 前的旧 ID
- **历史记录里只显示一次 commit** — 别人/将来的你看历史，以为你是一次性搞定的

### 安全警告

- **还没 push** → 随便用，完全安全
- **已经 push** → 不要用！因为本地的 Commit ID 变了，和远程对不上。需要 `git push --force-with-lease` 强制推送，有风险

> 简单原则：没推远程就 amend，推了就新建一个 commit。

## 相关工具或对象

- [Git](./Git.md)
- [仓库（repository）](./仓库（repository）.md)
- [分支（branch）](./分支（branch）.md)
- [reflog 术语卡](./../../08-glossary/git-术语.md) — amend 后通过 reflog 找回旧的 Commit ID

## 相关来源

- 新建笔记本（Gemini 对话中关于 amend 和 Commit ID 变化的讲解）

## 我还想继续弄懂的问题

- “暂存区” 和 commit 的关系是什么？
- `git commit --amend` 和 `git rebase -i` 的 squash 有什么区别？
