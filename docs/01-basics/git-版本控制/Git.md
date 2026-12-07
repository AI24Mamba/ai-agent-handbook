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

# Git

## 一句话解释

Git 是一个用来记录代码变化历史的工具。

## 它到底是什么

写代码时，文件会不断修改。Git 可以帮你记住：

- 哪些文件改了
- 什么时候改的
- 为什么改
- 以后怎么回到之前的版本

你可以把它理解成“代码的时间机器”和“版本记录系统”。

## 为什么重要

- 几乎所有现代代码项目都在用 Git
- 和 LLM 协作写代码时，Git 能帮助你看清改了什么
- 不理解 Git，就很难看懂仓库、提交、分支这些高频词

## 最小例子

```text
git status
```

这条命令会告诉你当前有哪些文件改动了。

## 常见误解

- Git 不是 [GitHub](./GitHub.md)，Git 是工具，[GitHub](./GitHub.md) 是托管平台
- Git 不是只有团队协作时才需要，个人学习项目也非常值得用

## 相关工具或对象

- [仓库（repository）](./仓库（repository）.md)
- [提交（commit）](./提交（commit）.md)
- [分支（branch）](./分支（branch）.md)
- [git log vs git reflog](./../../06-comparisons/git log vs git reflog.md) — 理解 Git 的"查看"命令体系
- git status & git diff & git show — 理解 Git 的"检查"命令体系
- [log 术语卡](./../../08-glossary/git-术语.md) — git log 命令速查
- [reflog 术语卡](./../../08-glossary/git-术语.md) — git reflog 命令速查
- [reset 术语卡](./../../08-glossary/git-术语.md) — git reset 命令速查

## 主分支命名：master → main

### 背景

以前 Git 初始化的默认分支名是 `master`。但现在包括 GitHub、Shopify CLI 和 [Claude Code](./../../03-agent-architecture/claude-code-实践/Claude Code.md) 在内的主流平台，默认都使用 `main` 作为主分支名。

如果你本地叫 `master`，远程仓库叫 `main`，推送时会报错（分支名对不上）。

### 统一名称

```bash
# 初始化后立即执行：把当前分支强制重命名为 main
git branch -M main
```

- `-M` = `--move --force` 的缩写，即使已经存在一个叫 `main` 的分支，也会覆盖
- 这条命令应该在 `git init` 之后、第一次 commit 之前执行

### 标准初始化流程

```bash
git init                  # 1. 创建仓库
git branch -M main        # 2. 统一主分支名
git add .                 # 3. 追踪所有文件
git commit -m "初始版本"   # 4. 首次存档
git remote add origin ... # 5. 连接远程
git push -u origin main   # 6. 推送到远程
```

## 常用命令速览

```bash
# 查看状态
git status

# 查看历史（三兄弟）
git log --oneline --graph --all    # 看提交历史全貌
git reflog                          # 看本地操作历史（用于救援）

# 查看改动
git diff                            # 工作区 vs 暂存区
git diff --staged                   # 暂存区 vs 上次提交
git show <commit-id>                # 查看某次提交的具体改动
```

## 合并（merge）的三种情况

当你把一个分支合并到另一个分支时，Git 的行为取决于两边改动的重叠情况：

### 情况 A：相同位置、相同改动 → 自动隐形合并

如果两个分支在同一个文件的**同一行**改成了**一模一样**的内容，Git 不会报错或报冲突，而是自动接受这个结果。

```
主战场: 改成 "优惠价 15800 日元"
分战场: 改成 "优惠价 15800 日元"
→ Git: "两边结果一样，直接通过 ✅"
```

### 情况 B：不同位置 → 自动拼接

如果主战场改了文件**开头**，分战场改了文件**末尾**，Git 会把两边的改动像拼图一样自动拼成一个完整的新文件。

```
主战场: 改文件第 1-5 行
分战场: 改文件第 80-90 行
→ Git: "位置不重叠，两边都保留 ✅"
```

### 情况 C：相同位置、不同改动 → 冲突

这是唯一真正触发冲突的情况——两个分支在同一个位置做出了不同的修改：

```
主战场: "材质：100% 顶级人头毛"
分战场: "Material: 100% Premium Virgin Hair"
→ Git: "不知道该选哪个 ❌ → 冲突"
```

遇到冲突时，[VS Code](./../../07-tools/VS Code.md) 会提供调解界面，你可以选择：
- **Accept Current** — 保留当前分支的版本
- **Accept Incoming** — 保留合并进来的版本
- **Accept Both Changes** — 两边都保留（会并排显示）
- **手动编辑** — 删除冲突标记，自己决定最终内容

### JSON / 数组等结构化数据的合并

合并配置文件或 JSON 数组时要特别注意：**Git 是按行位置合并的，不懂你的数据结构。**

例子：两个分支都在同一个 JSON 数组末尾附近增加了新元素，但插入位置稍有不同（一个在末尾，一个在中间），Git 会认为这是"不同位置的改动"（情况 B），把两边的新元素**全部保留**，导致数组中出现重复条目。

这不是 Git 的 bug，而是 Git 的设计——它做的是**文本行级别的合并**，不是数据结构级别的去重。合并后需要手动检查并清理重复项。

## 补提交（git commit --amend）

已经 commit 了，但发现漏了几个文件没加进去？可以用 `--amend` 把新改动"补"进最近一次 commit：

```bash
# 1. 把漏掉的文件暂存
git add .

# 2. 补进上一次 commit（沿用原来的备注信息）
git commit --amend --no-edit
```

### 执行后会发生什么

- **Commit ID 会变化** — 因为 commit 内容变了，Git 会生成一个新的哈希值
- **旧的 Commit ID 不会消失** — 可以通过 `git reflog` 找到它
- **历史看起来像一次提交** — 别人看不出你补过东西

### 已 push 后不建议用

如果你已经把之前的 commit push 到远程仓库了，amend 会改变本地的 Commit ID，导致本地和远程不一致。这种情况下需要用 `git push --force-with-lease` 强制推送，有风险。

**安全原则**：还没 push → 随便用。已经 push → 考虑新建一个 commit 而不是 amend。

## Git + AI 协作工作流

当你用 AI 编程工具（如 Claude Code）辅助写代码时，推荐用下面的模式来保证安全：

### 基本流程

```bash
# 1. 创建一个实验分支
git checkout -b feature/我要加的功能

# 2. 让 AI 在这个分支上改代码
# 3. 本地预览验证效果

# 4. 决策：好就存，坏就扔
# 路线 A：满意 → 提交保存
git add .
git commit -m "feat: 完成了新功能"

# 路线 B：不满意 → 一键还原
git checkout .
```

### 为什么这个流程适合 AI 协作

- **AI 不保证修改正确**，分支让"试错"没有代价
- **`git checkout .` 是后悔药**，改乱了立刻还原
- **可以反复循环**：改 → 验证 → 好就留/坏就扔 → 再改
- **最终产物是干净的历史**：AI 生成的多轮改动可以压缩成一条有意义的 commit

详细介绍见 代码模式：Git + AI 协作工作流。

## 相关来源

- 新建笔记本（Gemini 对话中关于 Git 合并行为的具体案例）

## 我还想继续弄懂的问题

- `git add`、`git commit`、`git push` 到底分别在做什么？
- `git rebase` vs `git merge` 什么场景用哪个？
- `git fetch`、`git pull`、`git push` 的完整数据流向？
- 三路合并（3-way merge）和快进合并（fast-forward merge）有什么区别？
