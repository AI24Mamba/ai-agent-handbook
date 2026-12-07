---
type: concept
status: active
created: 2026-05-27
updated: 2026-06-14
source_count: 1
tags:
  - basics
  - engineering
  - git
  - workflow
---

# 工作树（worktree）

> Git 2.5+ 引入的特性，允许在**同一个仓库**上同时 checkout **多个分支**，各自有独立的工作目录，互不干扰。
>
> 也可以理解为：**利用 Git 的 Worktree 机制，在主项目目录之外，"克隆"出一个完全独立、互不干扰的、且处于游离状态（Detached HEAD）的平行时空。**

## 一句话解释

Worktree 让你不必反复 `git stash` 或 `git clone`，就能在同一台机器上同时打开多个分支的完整工作目录，各自独立开发、独立编译、独立测试。

## 它到底是什么

传统上，一个 Git 仓库只有一个工作目录（就是 `git clone` 下来的那个目录）。切换分支前必须先 stash 或 commit 当前的工作。Worktree 打破了这一限制——每个 worktree 有自己独立的 HEAD、index 和 working directory，但所有 worktree **共享** objects（对象库）和 refs（引用）。

内部结构（`.git/worktrees/`）：

```
.git/
└── worktrees/
    └── feature-x/        # worktree ID（默认用分支名）
        ├── HEAD           # 指向当前 commit
        ├── index          # 独立的暂存区
        ├── commondir      # 指向主仓库 .git 的相对路径
        ├── gitdir         # 指向工作目录 .git 的路径
        └── locked         # 锁定标记（可选）
```

这意味着：
- 你在一个 worktree 中 `git commit`，另一个 worktree 中 `git log` 立刻能看见 ✅
- 各 worktree 的 index 和工作目录是隔离的，不会冲突 ✅
- 但两个 worktree 同时修改同一文件并 commit 后，合并时仍需解决冲突 ⚠️

## 为什么重要

1. **并行开发** — 同时处理 feature 和 hotfix，不用来回切分支
2. **安全隔离** — 实验性修改不会污染主工作区（Claude Code Subagent 的核心策略）
3. **Code Review** — 同时 checkout 多个 PR 分支到不同目录，方便对照审查
4. **CI/测试** — 一个 worktree 正常开发，另一个专门跑长耗时测试
5. **节省空间** — 比 `git clone` 多个副本省很多磁盘（共享 objects）

## 全部命令一览

| 命令                         | 作用                          |
| -------------------------- | --------------------------- |
| `git worktree list`        | 列出所有 worktree               |
| `git worktree add`         | 添加新的 worktree               |
| `git worktree remove`      | 移除 worktree                 |
| `git worktree prune`       | 清理失效 worktree 记录            |
| `git worktree lock/unlock` | 锁定/解锁 worktree 防止误删         |
| `git worktree move`        | 移动 worktree 目录              |
| `git worktree repair`      | 修复 worktree 的内部引用（移动主仓库后使用） |

---

### `git worktree add` — 添加 Worktree

```bash
# 基本用法：在指定路径 checkout 一个新分支
git worktree add ../project-feature new-feature

# ★ 灵魂用法：创建游离的平行时空（详解见下方）
git worktree add ../project-test HEAD --detach

# 基于当前 HEAD 创建（detached HEAD）
git worktree add ../hotfix HEAD

# 指定已存在的分支
git worktree add ../bugfix-123 existing-branch

# 创建即 checkout 新分支（-b）
git worktree add -b new-branch ../path

# 基于特定 commit
git worktree add ../path <commit-hash>

# 指定新分支基于某个远程分支
git worktree add -b new-branch ../path origin/main

# 不带路径：默认在父目录创建同名目录
git worktree add feature-x
```

**参数说明：**
- `-b <branch>` — 创建并 checkout 新分支
- `-B <branch>` — 创建或重置分支（相当于 `-b` 的强制版）
- `--detach` — detached HEAD 模式（**保命参数**，见下方详解）
- `--lock` — 创建后自动锁定，防止被 `prune` 误删

> ⚠️ **同一分支限制**：Git 严禁两个工作区同时打开同一个分支。如果你不加 `--detach`，Git 会默认尝试在新文件夹里打开你当前的分支，直接报错：
> ```
> fatal: 'feature-x' is already used by worktree at...
> ```
> 加上 `--detach` 后，新文件夹里的 HEAD 直接指向一个具体的 Commit ID，而不是分支名。它是**自由且孤立**的，绝对不会和你当前主窗口的分支产生冲突。

### `--detach` 灵魂参数详解

`git worktree add ../project-test HEAD --detach` 这三个参数组合在一起，产生奇妙的化学反应：

| 参数 | 含义 | 作用 |
|------|------|------|
| `../project-test` | 新工作区在硬盘上的路径 | `../` 代表上一级目录，和主项目**并列**存在，不弄脏当前文件夹 |
| `HEAD` | 以当前最新 commit 为基础模板 | 完美复刻一份当前的代码 |
| `--detach` | 游离态（Detached HEAD） | **只管把代码放过去，不要绑定任何分支** |

用一句话说清它在干什么：

> **"在当前目录的上一级，新建一个名为 `project-test` 的文件夹。把当前最新的代码（HEAD）复制一份放进去，而且进去后不要挂载任何分支，直接进入游离状态。"**

这就是一个**平行时空**——你和主项目共享同一个 Git 对象库，但你们的 working directory、index、HEAD 完全独立。你在平行时空里怎么改，都不会影响主空间。

### `git worktree list` — 查看所有 Worktree

```bash
git worktree list
# --porcelain 输出格式适合脚本解析
git worktree list --porcelain
```

输出示例：
```
H:/main-project          d8a3e5f [main]
H:/main-project-feature  9b1c2d3 [feature-x]
H:/main-project-hotfix   e4f5a6b (detached HEAD)
```

### `git worktree remove` — 移除 Worktree

```bash
# 正常删除（要求 worktree 是 clean 状态）
git worktree remove ../path

# 强制删除（即使有未提交的修改）
git worktree remove --force ../path
```

删除 worktree 后，对应的 `.git/worktrees/<id>/` 元数据也会自动清理。

> ⚠️ **重要**：使用完后**不要**直接去文件管理器（Windows 资源管理器 / Finder）里右键删除 worktree 目录。那样 Git 的 `.git/worktrees/` 下会留下残留的元数据记录，导致 `git worktree list` 出现幽灵条目。**始终用 `git worktree remove` 命令来清理。**

### `git worktree prune` — 清理失效记录

如果你手动删除了某个 worktree 目录（没有用 `git worktree remove`），`.git/worktrees/` 下会留下残留管理文件：

```bash
git worktree prune
```

`git gc` 会自动触发 `prune`，所以大多数情况下你不需要手动运行。

### `git worktree lock / unlock` — 防止误删

```bash
# 锁定 worktree，防止被 prune 误清理
git worktree lock ../path
git worktree lock --reason "正在进行重要的重构工作" ../path

# 解锁
git worktree unlock ../path
```

### `git worktree move` — 移动 Worktree

```bash
git worktree move ../old-path ../new-path
```

同时移动工作目录和内部 Git 引用记录。如果新旧路径有部分重叠，需要在命令前加 `--` 分隔。

### `git worktree repair` — 修复内部引用

如果主仓库的 `.git` 被移动或复制过（比如整个目录搬了位置），worktree 的内部链接会断：

```bash
git worktree repair
git worktree repair ../path   # 修复指定 worktree
```

## 典型场景

### 场景 1：突发紧急 Bug，手头工作没写完

你正在写一个核心功能，写到一半，突然发现线上有一个紧急 Bug 需要立刻修复。

- **常规做法**：`git stash` 存起来，或乱七八糟 commit 顶上去，然后切分支。修完再回来倒腾。
- **Worktree 做法**：

```bash
# 当前主目录：正在开发 feature，代码写到一半，不想动
# 直接在隔壁创建一个平行时空来修 bug
git worktree add ../project-hotfix HEAD --detach
```

新开一个 VS Code 窗口打开 `../project-hotfix`，进去直接改 Bug、测试、提交。**主窗口连代码都没动过**。修完后：

```bash
# 在主仓库 cherry-pick 修复提交
git cherry-pick <hotfix-commit-hash>
git push

# 用完清理
git worktree remove ../project-hotfix
```

### 场景 2：两套方案"左右互搏"对比测试

你想测试一套激进的 AI 自动优化方案，但又不想破坏现在的稳健版本。

```bash
# 创建一个平行时空
git worktree add ../project-experiment HEAD --detach

# 新窗口中尽情折腾——改代码、跑测试、甚至把代码改得面目全非
# 主窗口依然可以正常运行原本的服务（如 shopify theme dev）
# 两边在不同的端口同时运行，极其方便

# 体验结束
git worktree remove ../project-experiment
```

> 这正是 `--detach` 的魅力——你根本不需要给实验性方案起分支名、推远程。用完即焚，干净利落。

### 场景 3：并行 Code Review

```bash
git worktree add ../pr-review-1 pr/john/feature-a
git worktree add ../pr-review-2 pr/jane/feature-b
# 同时打开两个目录对照审查
```

### 场景 4：Claude Code Subagent 隔离

（与 [Claude Code - Subagent](./../../03-agent-architecture/claude-code-实践/Claude Code - Subagent.md) 和 [Claude Code - 架构体系](./../../03-agent-architecture/claude-code-实践/Claude Code - 架构体系.md) 密切关联）

```bash
# 创建隔离 worktree
git worktree add .claude/worktrees/review-task
cd .claude/worktrees/review-task

# Subagent 在此隔离环境中执行代码变更
# 完成后
git commit -m "feat: ..."
cd ../..

# 删除 worktree
git worktree remove .claude/worktrees/review-task

# 在主仓库合并变更
git cherry-pick <commit-hash>
```

### 场景 5：服务器裸仓库管理

```bash
git clone --bare <repo-url> project.git
cd project.git

git worktree add ../production production-branch
git worktree add ../staging staging-branch
```

### 场景 6：`claude --worktree` 的分支基准机制

当你运行 `claude --worktree` 时，[Claude Code](./../../03-agent-architecture/claude-code-实践/Claude Code.md) 会自动创建一个隔离 worktree 给 AI 干活。关键问题是：**新 worktree 基于哪个版本创建？**

有两种模式，通过 `worktree.baseRef` 配置：

| 模式 | 值 | 基于什么 | 为什么这样设计 |
|------|-----|---------|--------------|
| **fresh**（默认） | `"fresh"` | `origin/main`（GitHub 远程） | AI 需要**干净的无菌起点**——避免把本地未 push 的改动或实验性代码带进 worktree |
| **head** | `"head"` | 你当前本地的 HEAD | 你想基于本地最新状态继续干活 |

#### 为什么默认用 `fresh`（基于远程）？

```
你的本地 main（可能的状态）：
  ├─ 昨天改了但还没 push     ← 可能有问题
  ├─ 改到一半没 commit       ← 不干净
  └─ 试了个实验性修改         ← 不稳定

origin/main（GitHub 上的状态）：
  永远是你或队友最后一次 push 上去的稳定版本
```

> **`claude --worktree` 是给 AI 用的无菌操作台，默认从灭菌过的版本（origin/main）起手。**

#### 怎么切换

在 `.claude/settings.json` 中设置：

```json
{
  "worktree": {
    "baseRef": "head"
  }
}
```

#### 一句话记住

> **`fresh` = AI 从 [GitHub](./GitHub.md) 拉干净的代码开始干活；`head` = AI 从你本地当前状态继续干活。**

---

## 实战补充：常见问题与排查

### 场景 A：worktree 删了但"阴魂不散"（幽灵残留）

有时候即使运行了 `git worktree remove` 甚至 `git worktree prune`，某些地方还是能看到已删除的 worktree。原因和对策如下：

#### 原因 1：worktree 被锁定（locked）

被锁定的 worktree 会被 `prune` 跳过，不会清理：

```bash
# 解锁所有 worktree，再 prune
git worktree unlock --all
git worktree prune
```

#### 原因 2：Windows 文件占用

在 Windows 上，如果有程序（VS Code、资源管理器、AI Agent）还在读取 worktree 目录里的文件，Git 无法彻底清理。

**对策**：关闭可能占用该文件夹的程序，手动删除残留文件夹，再运行 `git worktree prune`。

#### 原因 3：手动删除 worktree 目录后元数据残留

如果你在文件管理器里手动删除了 worktree 目录（而不是用 `git worktree remove` 命令），`.git/worktrees/<id>/` 下会留下管理文件：

```bash
# 终极方案：手动清理 Git 登记表
# 直接删除 .git/worktrees/ 下对应的文件夹
# Windows: 打开隐藏文件夹 .git/worktrees/，删掉对应的幽灵文件夹
```

> ⚠️ `git worktree list` 显示干净了才是真干净。第三方工具（VS Code 插件、AI Agent）可能因为缓存还显示旧的 worktree，重启工具即可刷新。

### 场景 B：[VS Code](./../../07-tools/VS Code.md) 中隐藏不需要的 worktree

[VS Code](./../../07-tools/VS Code.md) 的 Source Control（源代码管理）面板默认会列出所有关联的 worktree，显得很乱。两种方法隐藏：

#### 方法 1：设置黑名单（推荐，一劳永逸）

VS Code 设置 → 搜索 `git.ignoredRepositories` → 添加你想隐藏的 worktree 的**绝对路径**。添加后 Source Control 面板会彻底忽略它。

#### 方法 2：右键关闭（临时）

在 Source Control 面板的 worktree 名称上点右键 → **Close Repository**。下次重启 VS Code 后可能恢复显示。

> **最佳实践**：一个 VS Code 窗口只打开一个 worktree 文件夹，这样 Source Control 面板就不会混乱。

### 场景 C：两个 worktree 的"对抗"（端口冲突）

当两个 worktree 同时运行时，可能遇到本地端口抢占问题。

以 Shopify 主题开发为例，两个 worktree 如果都运行 `shopify theme dev`，都会试图占用默认的 `9292` 端口：

```bash
# worktree A（主战场）：用默认端口
shopify theme dev

# worktree B（分战场）：指定不同端口
shopify theme dev --port 9293
```

这样你就可以在浏览器里同时打开 `localhost:9292` 和 `localhost:9293`，对比两个版本的差异。

**通用思路**：任何本地服务工具都支持 `--port` 参数指定端口。

### 场景 D：AI [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 的 worktree 隔离

使用 [Claude Code](./../../03-agent-architecture/claude-code-实践/Claude Code.md) 等 AI [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 时，它会在 `.claude/worktrees/` 下自动创建 worktree。如果 [Agent](./../../02-ai-concepts/agent-与工具/Agent.md) 被强制终止，可能留下残留。

建议：
1. 在 `.gitignore` 中加入 `.claude/` —— 让 Git 忽略 AI 的临时文件
2. 清理残留时直接去 `.git/worktrees/` 手动删除对应文件夹
3. 重启 AI 终端让 Agent 重新扫描目录

## 与其他方案对比

| 需求 | `git stash` | `git clone` | `git worktree` |
|------|-------------|-------------|----------------|
| 切换分支前保存进度 | ✅ | ❌ | ❌（不需保存，直接新开） |
| 并行修改不同分支 | ❌ | ✅ | ✅ |
| 共享 objects（省空间） | N/A | ❌ | ✅ |
| 共享 refs（log 可见） | N/A | ❌ | ✅ |
| 需要额外磁盘空间 | 无 | 完整 clone | 仅工作文件（不含 objects） |

## 注意事项

- **同一分支限制** — 不能同时在两个 worktree 中 checkout 同一个分支（除非其中一个用 detached HEAD）
- **`git clean` 范围** — 只清理当前 worktree，不影响其他 worktree
- **`git gc`** — GC 时需要所有 worktree 都是 clean 状态
- **相对路径** — 如果移动了主仓库目录，需用 `git worktree repair` 修复链接
- **子模块** — 含子模块的仓库，每个 worktree 需要各自 `git submodule update`
- **磁盘占用** — 每个 worktree 是完整文件 checkout，不是 symlink

## 相关工具或对象

- [分支（branch）](./分支（branch）.md)
- [仓库（repository）](./仓库（repository）.md)
- [提交（commit）](./提交（commit）.md)
- [Claude Code - 架构体系](./../../03-agent-architecture/claude-code-实践/Claude Code - 架构体系.md)
- [Claude Code - Subagent](./../../03-agent-architecture/claude-code-实践/Claude Code - Subagent.md)

## 相关来源

- claude-code-large-codebases-best-practices

## 我还想继续弄懂的问题

- worktree 和 `git clone --shared` 在实现上有什么本质区别？
- 当主仓库执行 `git gc` 时，如果某个 worktree 有未 commit 的修改会发生什么？
