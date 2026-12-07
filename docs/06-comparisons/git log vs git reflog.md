---
type: comparison
status: active
created: 2026-05-27
updated: 2026-05-27
tags:
  - comparison
  - git
  - command
---

# git log vs git reflog

## 一句话区别

`git log` 查看的是提交历史（**官方正史**），`git reflog` 查看的是本地操作历史（**行车记录仪**）。前者只看 commit，后者记录你的一举一动。

## 核心对比表

| 命令 | 形象比喻 | 记录范围 | 可见内容 | 数据保留 | 适用场景 |
|------|----------|----------|----------|----------|----------|
| **`git log`** | 一本厚厚的官方正史 | 只记录**当前分支**成功提交（commit）的历史 | 作者、时间、完整备注、diff | 永久（只要仓库存在） | 审查代码变动、查看谁在什么时候写了什么 |
| **`git log --oneline`** | 正史的"极简目录" | 同上，但每条只占一行 | 前 7 位 Commit ID + 第一行备注 | 永久 | 快速浏览提交线索、寻找某个旧版本的 Commit ID |
| **`git log --oneline --graph --all`** | 正史的全景地图 | **所有分支**的 commit 历史，带分支拓扑图 | ASCII 分支图 + commit 列表 | 永久 | 查看项目全貌分支结构 |
| **`git reflog`** | 终极行车记录仪（黑匣子） | 你在本地电脑上做过的**所有一举一动**（切分支、reset、commit、merge 等） | 操作类型、操作前的 HEAD 位置、相对引用（HEAD@{N}） | 本地保留约 **30 天**（GC 前） | **绝地救援！** 误删分支、误 reset、想反悔时找 Commit ID |

## 每条命令详细拆解

### ① `git log` — 官方正史

Git 的提交历史。每次 `git commit` 生成一条永久记录，包含：

```bash
# 基本用法
git log

# 输出示例
commit d4b3cb82fefc20b280f5a1c3e7d9f8a2b4c6e8f0 (HEAD -> main)
Author: Your Name <you@example.com>
Date:   Wed May 27 21:05:00 2026 +0900

    Fix: 优化移动端表格间距

commit a2f8d34ef0c20b280f5a1c3e7d9f8a2b4c6e8f0
Author: Your Name <you@example.com>
Date:   Wed May 27 20:30:00 2026 +0900

    Refactor: 重构筛选逻辑
```

**特点与局限：**
- ✅ 记录**所有已提交**的历史，永久保存
- ✅ 包含丰富的元数据（作者、日期、完整 message）
- ✅ 支持 `-p` 查看具体 diff，`--author` 过滤作者，`--since` 按时间过滤
- ❌ 信息量大，长时间项目输出非常长
- ❌ 只记录 commit，不记录**未提交的操作**（如 reset 前的状态）
- ❌ 分支被删除后，该分支的 commit 在 `git log` 中就看不到了（除非用 `--all` 且 commit 还在对象库中）

**常用变体：**

```bash
# 最近 5 条
git log -5

# 带文件改动统计
git log --stat

# 查看某个文件的修改历史
git log -p -- <file>

# 图形化显示所有分支
git log --oneline --graph --all
```

---

### ② `git log --oneline` — 极简目录

把 `git log` 压缩为每行一条：**7 位 Commit ID + 第一行备注**。

```bash
git log --oneline

# 输出
d4b3cb8 优化移动端表格间距
a2f8d34 重构筛选逻辑
0822c10 初始化项目配置
```

**优点：** 一目了然，极适合快速浏览和复制 Commit ID。

**黄金组合：**

```bash
# 日常最常用——看全貌
git log --oneline --graph --all

# 输出像这样：
* d4b3cb8 (HEAD -> main) 优化移动端表格间距
* a2f8d34 重构筛选逻辑
| * e7f9a2b (feature/new-ui) 新增暗黑模式
| * c5d6e7f 调整颜色变量
|/  
* 0822c10 初始化项目配置
```

---

### ③ `git reflog` — 终极行车记录仪（黑匣子）

它的特殊性在于：**它不记录提交历史，而是记录 HEAD 指针的移动历史。**

```bash
git reflog

# 输出示例
d4b3cb8 HEAD@{0}: reset: moving to HEAD~1
a2f8d34 HEAD@{1}: commit: 优化移动端表格间距
e7f9a2b HEAD@{2}: checkout: moving from feature/new-ui to main
c5d6e7f HEAD@{3}: commit: 新增暗黑模式
0822c10 HEAD@{4}: checkout: moving from main to feature/new-ui
```

**每一行的含义：**

| 部分 | 含义 |
|------|------|
| `d4b3cb8` | 操作发生时 HEAD 指向的 Commit ID |
| `HEAD@{0}` | 相对引用：当前最新的记录，数字越大越早 |
| `reset: moving to HEAD~1` | 操作类型及详情 |
| 上面的 `@ {0}` | 是相对引用，数字越大时间越早 |

**⚠️ 关键理解：**
- `HEAD@{0}` ≠ `HEAD`（当前分支的最新 commit）
- `HEAD@{0}` 是 reflog 中**最近一次操作**时 HEAD 所在位置
- 每次操作（commit、checkout、reset、merge、rebase 等）都会在 reflog 顶部新增一条
- 所以 `HEAD@{0}` 是**刚刚操作之前**的位置，而非当前 commit

```bash
# 举例：如果你刚运行了 git reset --hard HEAD~1
# 那么 HEAD@{0} 就是 reset 之前的位置（即你"丢掉"的那个 commit）
# 想找回的话：
git reset --hard HEAD@{0}
# 或直接用 commit ID
git reset --hard d4b3cb8
```

**数据保留时间：**
- 普通可达 commit：默认 **90 天**
- 不可达 commit（已被 reset 丢弃的）：默认 **30 天**
- 可通过 `git reflog expire` 手动清理
- 只有**本地**有 reflog，克隆的新仓库是空的

## 实战场景对比

### 场景 1：日常查看进度

```bash
# ✅ 正确做法
git log --oneline --graph --all

# ❌ 没必要
git reflog
```

### 场景 2：review 某次提交的具体改动

```bash
# ✅ 正确做法
git log -p <commit-id>

# 或查看某个文件的改动
git log -p -- <file-path>
```

### 场景 3：不小心 git reset --hard 丢掉了工作

```bash
# ❌ git log 看不到了（commit 被丢弃）
git log

# ✅ git reflog 能找到！（还保留 30 天）
git reflog
# 找到那个 commit ID 后：
git reset --hard <commit-id>

# 或者用 HEAD@{N} 相对引用
git reset --hard HEAD@{1}
```

### 场景 4：误删分支

```bash
# 分支被删了，git log --all 里找不到该分支的最近 commit
# 但你在 reflog 里能看到当初 checkout 时的操作
git reflog
# 找到分支最后一次 checkout 的位置
git checkout -b recovered-branch <commit-id>
```

### 场景 5：想查看之前某次 merge 前的状态

```bash
# reflog 里记录了 merge 操作
git reflog
# ... merge: merging feature/xxx
# 用 merge 前的 commit ID 创建临时分支检查
git checkout -b inspect-before-merge <commit-id>
```

## 救援演练：用 reflog 找回丢失的 commit

### 场景还原

```bash
# 1. 你在一项重要功能上工作了两小时
# 2. 执行了 git reset --hard HEAD~3（回退了 3 个 commit）
# 3. 突然发现——那 3 个 commit 里有关键代码！
```

### 救援步骤

```bash
# 第一步：不慌，打开行车记录仪
git reflog

# 输出可能像这样：
a1b2c3d HEAD@{0}: reset: moving to HEAD~3    ← 就是这步 reset 搞的
f5e6d7c HEAD@{1}: commit: 完成核心功能实现    ← 目标：找回这个
x8y9z0a HEAD@{2}: commit: 完善边界情况处理
b1c2d3e HEAD@{3}: commit: 添加基础功能框架
...

# 第二步：找到 reset 之前的那个 commit（HEAD@{1}）
git reset --hard HEAD@{1}
# 或
git reset --hard f5e6d7c

# 搞定！你的三个 commit 全部回来了
```

### 时间窗口

| 状态 | 是否能找回 |
|------|-----------|
| 刚刚 reset 完 | ✅ 立即用 reflog 找回 |
| 睡了一觉才想起来 | ✅ 30 天内都行 |
| 一个月零一天 | ⚠️ 可能已被 GC 清理 |
| 在 CI 服务器上 | ❌ reflog 是本地操作，CI 上没有 |

## 最佳实践口诀

### 日常三板斧

```bash
# 1. 查看进度 —— 用 log --oneline
git log --oneline --graph --all

# 2. 审查改动 —— 用 log -p
git log -p -5

# 3. 误操作救援 —— 用 reflog
git reflog
```

### 独立开发者的实用建议

1. **平时查进度** → 一律用 `git log --oneline --graph --all`（或者配合别名 `git graph`）
2. **想找具体 commit** → 用 `git log --oneline` + `grep`（或 `--grep` 选项）
3. **准备找回丢失的代码 / 撤销 reset** → 别犹豫，立刻输入 `git reflog`
4. **刚发现误操作，还没关终端** → 直接 `git reset --hard HEAD@{1}`（`HEAD@{1}` 总是指向你"上一步"的状态）
5. **养成本地频繁 commit 的习惯** → commit 越多，reflog 里的"存档点"就越多
6. **reflog 不是远程备份** → clone 新仓库时 reflog 是空的，不要把救援希望寄托在别人机器上

## 高级技巧

### 查看 reflog 的时间信息

```bash
git reflog --date=iso
# 显示每条记录的具体时间
```

### 查看特定分支的 reflog

```bash
# 默认查看 HEAD 的 reflog
git reflog

# 查看某个分支的 reflog
git reflog show feature/my-feature
```

### 清理 reflog（释放磁盘）

```bash
# 清除 30 天前的记录（谨慎使用！）
git reflog expire --expire=30.days --all

# 立即 GC 清理不可达对象
git gc --prune=now
```

### 用 reflog 做"后悔药"别名

```bash
# 在 ~/.gitconfig 中添加
[alias]
    undo = reset --hard HEAD@{1}
    redo = reset --hard HEAD@{0}
    whoa = reflog
```

### log 筛选实用组合

```bash
# 查看某个作者的贡献
git log --author="name" --oneline

# 查看某段时间内的提交
git log --since="2026-01-01" --until="2026-06-01" --oneline

# 只看合并提交
git log --merges --oneline --graph

# 排除合并提交（只看实际改动）
git log --no-merges --oneline

# 搜索提交备注中包含的关键字
git log --grep="bug" --oneline
```

## 为什么理解这个区别很重要

这些命令的混淆不仅会导致**效率低下**，还会在**紧急情况下浪费时间**：

- ❌ 想找丢失的代码却在 `git log` 里翻半天 → 根本找不到
- ✅ 知道用 `git reflog` → 30 秒内恢复
- ❌ 每次看更新都用 `git log` 全文 → 浪费大量时间翻页
- ✅ 用 `git log --oneline --graph --all` → 3 秒看清全貌

掌握了这三者的区别，你就从一个只会 `git add/commit/push` 的初学者，升级到了**具备 Git 故障恢复能力**的开发者。

## 相关页面

- [Git](./../01-basics/git-版本控制/Git.md) — Git 概念总览
- [log 术语卡](./../08-glossary/git-术语.md) — log 命令速查
- [reflog 术语卡](./../08-glossary/git-术语.md) — reflog 命令速查
- [reset 术语卡](./../08-glossary/git-术语.md) — reset 与 reflog 常一起使用
- [提交（commit）](./../01-basics/git-版本控制/提交（commit）.md) — 理解 commit 是理解 log 的基础
- [分支（branch）](./../01-basics/git-版本控制/分支（branch）.md) — 理解分支是理解 reflog 的基础
