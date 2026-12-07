---
type: concept
status: draft
created: 2026-06-09
updated: 2026-06-09
tags:
  - code-pattern
  - git
  - ai-workflow
---

# 代码模式：Git + AI 协作工作流

## 适用场景

你在用 AI 编程工具（如 Claude Code）改代码，或者自己尝试新功能时，想要一个安全的实验环境——改坏了能一键还原，改好了就保存下来。

## 核心思路

用一个**独立的分支**来做实验区，AI 改完了你再决定要不要合并回主分支。

```
main ────── 稳定主线（不动）
               \
feature/xxx ─── 实验区（AI 随便改）
                  ↓
         好 → commit 保存
         坏 → checkout . 还原
```

## 完整流程

### 第 1 步：初始化仓库（如果还没有）

```bash
# 进入项目目录
cd 你的项目文件夹

# 初始化 Git 仓库
git init

# 统一主分支名为 main（避免本地 master 远程 main 的冲突）
git branch -M main

# 第一次提交（让 main 分支有一个起点）
git add .
git commit -m "Initial commit"
```

### 第 2 步：创建实验分支

```bash
# 创建并切换到 feature 分支
git checkout -b feature/xxx
```

分支名建议用 `feature/` 开头，后面写你要做的事情。例如 `feature/add-search`、`feature/length-guide`。

### 第 3 步：让 AI 修改代码

在 feature 分支上运行 AI 工具。所有的修改都发生在这个分支上，不会影响 main。

### 第 4 步：验证结果

```bash
# 启动本地预览（以 Shopify 为例）
shopify theme dev
```

在浏览器里看效果。

### 第 5 步：决定去留

**效果满意 → 保存：**

```bash
git add .
git commit -m "feat: 加上了长度参考指南"
```

**效果不对 → 一键还原：**

```bash
git checkout .
```

这条命令会撤销所有未提交的修改，让文件回到上一次 commit 的状态。

如果已经 commit 了但想彻底放弃这个分支：

```bash
# 切回 main
git checkout main

# 删除实验分支（慎用，会彻底丢失这个分支的所有改动）
git branch -D feature/xxx
```

### 第 6 步（可选）：推送到远程仓库

如果你想同步到 GitHub 备份：

```bash
# 关联远程仓库
git remote add origin https://github.com/你的用户名/你的仓库名.git

# 推送主分支
git push -u origin main

# 推送 feature 分支
git push -u origin feature/xxx
```

## 整个流程速查

```bash
# 开始新实验
cd 项目目录
git checkout -b feature/新功能

# ...AI 改代码...
# ...本地预览验证...

# 路线 A：满意
git add .
git commit -m "feat: 完成了新功能"

# 路线 B：不满意
git checkout .           # 撤销所有未提交的改动
# 或
git checkout main        # 离开这个分支
git branch -D feature/新功能  # 删除分支
```

## 每部分在干什么

- `git init`：在当前文件夹创建 Git 仓库，开始记录历史
- `git add .`：把当前所有修改的文件加入"待提交"列表（暂存区）
- `git commit -m "说明"`：把暂存区的改动正式存档，附上一句话说明
- `git checkout -b 分支名`：**创建**一个新分支并**切换到**它（`-b` = branch）
- `git checkout .`：**撤销**工作区中所有未提交的修改，回到上次 commit 的状态
- `git checkout main`：切回到 main 分支
- `git remote add origin 地址`：告诉本地仓库"你的远程仓库在哪"
- `git push -u origin main`：把本地 main 的提交推送到远程，`-u` 记住这次关联
- `git branch -D 分支名`：**删除**一个分支（`-D` = force delete，会丢弃所有未合并的改动）

## 哪些地方可以替换

- `feature/xxx`：换成你的功能名称，如 `feature/add-login`、`fix/typo`、`experiment/new-layout`
- `shopify theme dev`：换成你项目的预览命令（如 `npm run dev`、`python app.py`）
- `https://github.com/你的用户名/你的仓库名.git`：换成你的实际 [GitHub](./../01-basics/git-版本控制/GitHub.md) 仓库地址

## 为什么要用这个流程

- **安全**：main 分支永远稳定，AI 改坏了也不影响
- **可回滚**：`git checkout .` 是后悔药，想用就用
- **可对比**：可以在 main 和 feature 之间来回切换，对比区别
- **可协作**：用 AI 提交的代码可以像真人写的 PR 一样被审查和管理

## 相关概念

- [Git](./../01-basics/git-版本控制/Git.md)
- [分支（branch）](./../01-basics/git-版本控制/分支（branch）.md)
- [提交（commit）](./../01-basics/git-版本控制/提交（commit）.md)
- [仓库（repository）](./../01-basics/git-版本控制/仓库（repository）.md)
- [checkout 术语卡](./../08-glossary/git-术语.md)
- [Git vs GitHub](./../06-comparisons/Git vs GitHub.md)
- [Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md)
