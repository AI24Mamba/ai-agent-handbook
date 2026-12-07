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

# 分支（branch）

## 一句话解释

分支就是在同一个仓库里并行开发不同版本的一条线。

## 它到底是什么

当你不想直接在主线上乱改代码时，可以开一个 branch，在上面先试、先改、先实验。确认没问题后，再合并回主线。

## 为什么重要

- 可以更安全地试验新功能
- 团队协作时，每个人常常在自己的分支工作
- 很多 AI 编程工具和 PR 工作流，也都是围绕分支展开的

## 最小例子

```text
main -> 稳定主线
feature/api-demo -> 新功能分支
```

## 常用命令

```bash
# 创建并切换到新分支（最常用）
git checkout -b feature/你的功能名

# 切换到已有分支
git checkout main

# 列出所有分支（* 号标记当前所在分支）
git branch

# 强制重命名当前分支（统一主分支名）
git branch -M main

# 删除分支（慎用，会丢弃未合并的改动）
git branch -D feature/xxx
```

分支名建议用 `feature/` 或 `fix/` 开头，后面跟英文描述。例如 `feature/add-search`、`fix/typo`。

> `-M` = `--move --force`，即使目标名字已存在也会覆盖。常用于 `git init` 后把默认的 `master` 改为 `main`。

## 常见误解

- 分支不是复制出一整个独立项目，而是同一个仓库中的一条开发线
- 开分支不是“高级操作”，是很常见的安全习惯

## 相关工具或对象

- [Git](./Git.md)
- [仓库（repository）](./仓库（repository）.md)
- [提交（commit）](./提交（commit）.md)
- [工作树（worktree）](./工作树（worktree）.md)

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- merge 和 rebase 分别是什么？
