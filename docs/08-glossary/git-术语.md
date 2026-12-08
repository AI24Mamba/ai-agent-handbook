# git-术语

> 本页是 git-术语 的速查表，由 94 张术语卡合并而来。每个词条：英文原词 → 中文解释 → 一句话人话解释。

---

## repository 术语卡

### 英文原词

repository

### 中文解释

仓库

### 一句话人话解释

一个被 Git 管理的项目目录。

### 这个词常出现在哪里

- [GitHub](./../01-basics/git-版本控制/GitHub.md)
- Git 教程
- 开源项目介绍

### 一个最小例子

- “Clone this repository”

### 相关词

- [仓库（repository）](./../01-basics/git-版本控制/仓库（repository）.md)
- [Git](./../01-basics/git-版本控制/Git.md)
- [GitHub](./../01-basics/git-版本控制/GitHub.md)

---

## commit 术语卡

### 英文原词

commit

### 中文解释

提交

### 一句话人话解释

把当前一组代码改动正式记进 Git 历史。

### 这个词常出现在哪里

- Git 命令
- [GitHub](./../01-basics/git-版本控制/GitHub.md) 提交记录
- 代码协作文档

### 一个最小例子

- `git commit -m "add api example"`

### 相关词

- [提交（commit）](./../01-basics/git-版本控制/提交（commit）.md)
- [branch 术语卡](./git-术语.md)

---

## branch 术语卡

### 英文原词

branch

### 中文解释

分支

### 一句话人话解释

同一个仓库里并行开发的一条线。

### 这个词常出现在哪里

- Git 工作流
- Pull Request
- 团队协作

### 一个最小例子

- `feature/login` 是一个 branch 名称

### 相关词

- [分支（branch）](./../01-basics/git-版本控制/分支（branch）.md)
- [commit 术语卡](./git-术语.md)

---

## merge 术语卡

### 英文原词

merge

### 中文解释

合并

### 一句话人话解释

把一个分支上的改动并到另一个分支里。

### 这个词常出现在哪里

- Git 工作流
- Pull Request
- 冲突处理

### 一个最小例子

- 把 `feature/api` merge 到 `main`

### 相关词

- [分支（branch）](./../01-basics/git-版本控制/分支（branch）.md)
- [branch 术语卡](./git-术语.md)

---

## reset 术语卡

### 英文原词

reset

### 中文解释

重置

### 一句话人话解释

把 Git 当前状态移回到某个位置。

### 这个词常出现在哪里

- Git 故障恢复
- 取消暂存
- 回退提交

### 一个最小例子

- `git reset` 常用于取消某些 Git 状态

### 相关词

- [Git](./../01-basics/git-版本控制/Git.md)
- [reflog 术语卡](./git-术语.md)

---

## reflog 术语卡

### 英文原词

reflog（reference log）

### 中文解释

Git 引用日志

### 一句话人话解释

Git 用来记录 `HEAD` 和分支指针每一次移动的内部日志——相当于你本地仓库的"行车记录仪"或"黑匣子"。

### 这个词常出现在哪里

- Git 救援操作（误删分支、误 reset）
- 找回"丢掉"的 commit
- 高级 Git 教程和故障恢复

### 它记录什么

每次以下操作都会在 reflog 中留下记录：

| 操作 | reflog 中的标记 |
|------|----------------|
| `git commit` | `commit:` |
| `git checkout` / `git switch` | `checkout:` / `switch:` |
| `git reset` | `reset:` |
| `git merge` | `merge:` |
| `git rebase` | `rebase:` |
| `git cherry-pick` | `cherry-pick:` |
| `git stash` | `stash:` |

### reflog 的输出怎么看

```bash
git reflog

## 输出：
d4b3cb8 HEAD@{0}: reset: moving to HEAD~1     ← 最近的操作
a2f8d34 HEAD@{1}: commit: 优化移动端表格间距   ← 上一次操作
e7f9a2b HEAD@{2}: checkout: moving from feature to main
```

- **左列**：该操作发生时 HEAD 指向的 Commit ID
- **`HEAD@{N}`**：相对引用，`HEAD@{0}` 是最新记录，数字越大越早
- **右列**：操作类型 + 详情

### 最核心的用途

在 `git log` 里找不到的 commit，可能能在 `git reflog` 里找到：

```bash
## 误操作后（比如 reset --hard），想找回丢失的 commit
git reflog                    # 找到丢失的 commit ID
git reset --hard HEAD@{1}     # 或直接用相对引用恢复
```

### 数据保留规则

| 状态 | 保留时间 |
|------|---------|
| 可达（还能在 log 中看到的）commit | 默认 90 天 |
| 不可达（被 reset 丢弃的）commit | 默认 30 天 |
| 新 clone 的仓库 | reflog 为空 |

### 一个最小例子

```bash
## 刚执行了危险的 reset，但还没来得及关终端
git reset --hard HEAD~3       # 哎呀，丢了 3 个 commit

## 别急：
git reflog                    # 看到 HEAD@{1} 就是 reset 前的位置
git reset --hard HEAD@{1}     # 恢复！
```

### 关键词联想

- reflog 是 **local only**——push 到远程也不会带上 reflog
- reflog 是 **时间窗口内的后悔药**——超过 30 天的不可达 commit 会被 GC 清理
- 和 `git log` 的区别：log 看提交历史，reflog 看操作历史
- `HEAD@{N}` 中的 `N` 是从**当前时刻往前数**的步数，不是固定的 commit 位置
- 你每做一次新操作，原来的 `HEAD@{0}` 就变成 `HEAD@{1}`，以此类推

### 相关词

- [Git](./../01-basics/git-版本控制/Git.md)
- [git log vs git reflog](./../06-comparisons/git log vs git reflog.md) — 对比二者的区别和使用场景
- [log 术语卡](./git-术语.md)
- [reset 术语卡](./git-术语.md) — reset 和 reflog 是救援场景中的黄金搭档
- [提交（commit）](./../01-basics/git-版本控制/提交（commit）.md)

---

## amend 术语卡

### 英文原词

amend（git commit --amend）

### 中文解释

修补、修正

### 一句话人话解释

已提交后发现漏了东西，用 `--amend` 把新改动"补"进上一次 commit，不产生新的提交记录。

### 这个词常出现在哪里

- Git 工作流中忘记 stage 某个文件时
- 想修改上一次 commit message 时（直接 `git commit --amend` 编辑备注）
- 本地开发尚未 push 时最常用

### 一个最小例子

```bash
git add .                     # 暂存漏掉的文件
git commit --amend --no-edit   # 补进上一次 commit，备注不变
```

### 注意事项

- **尚未 push** → 放心用，完全安全
- **已经 push** → 不建议用，会改变 Commit ID，导致本地和远程不一致

### 相关词

- [提交（commit）](./../01-basics/git-版本控制/提交（commit）.md)
- [Git](./../01-basics/git-版本控制/Git.md)
- [reflog 术语卡](./git-术语.md) — amend 后通过 reflog 找回旧的 Commit ID

---

## checkout 术语卡

### 英文原词

checkout

### 中文解释

切换/签出

### 一句话人话解释

在 Git 里，`git checkout` 有两个功能：**切换分支**，或者**撤销文件的修改**。

### 这个词常出现在哪里

- Git 操作（几乎所有项目）
- CI/CD 流程中切换分支
- 恢复误改的文件

### 两个核心用法

#### 用法 1：切换分支

```bash
## 切换到已有分支
git checkout main

## 创建并切换到新分支（-b = branch）
git checkout -b feature/xxx
```

#### 用法 2：撤销修改

```bash
## 撤销所有未提交的改动（让文件回到上次 commit 的状态）
git checkout .
```

注：`.` 表示"当前目录下的所有文件"。

### 新手容易混淆的点

在新版 Git（2.23+）中，Git 把 checkout 的两个功能拆分成了两个新命令：
- `git switch` 专门用来**切换分支**
- `git restore` 专门用来**撤销修改**

但很多教程和 AI 工具仍然使用 `git checkout`，所以两种写法都应该认识。

| 场景 | 旧写法 | 新写法 |
|------|--------|--------|
| 切换分支 | `git checkout main` | `git switch main` |
| 创建并切换 | `git checkout -b feature/xxx` | `git switch -c feature/xxx` |
| 撤销文件 | `git checkout .` | `git restore .` |

### 一个最小例子

```bash
## 创建一个实验分支并切过去
git checkout -b my-experiment

## ...做些修改...

## 改坏了，不想用了，撤销所有修改
git checkout .

## 切回主分支
git checkout main
```

### 相关词

- [分支（branch）](./../01-basics/git-版本控制/分支（branch）.md)
- [Git](./../01-basics/git-版本控制/Git.md)
- [reset 术语卡](./git-术语.md) — git reset 撤销 commit
- [reflog 术语卡](./git-术语.md) — 找回丢失的 commit

---

## remote 术语卡

### 英文原词

remote

### 中文解释

远程仓库，远程端

### 一句话人话解释

不在你本地电脑上，而是在别处的仓库位置。

### 这个词常出现在哪里

- Git push
- Git pull
- [GitHub](./../01-basics/git-版本控制/GitHub.md) 仓库连接

### 一个最小例子

- `origin` 常是一个 remote 名称

### 相关词

- [GitHub](./../01-basics/git-版本控制/GitHub.md)
- [repository 术语卡](./git-术语.md)

---

## initial commit 术语卡

### 英文原词

initial commit

### 中文解释

初始提交

### 一句话人话解释

一个仓库最开始的第一条提交记录。

### 这个词常出现在哪里

- 新项目创建
- Git 历史
- 仓库初始化

### 一个最小例子

- `initial commit` 常作为第一条 commit message

### 相关词

- [commit 术语卡](./git-术语.md)
- [仓库（repository）](./../01-basics/git-版本控制/仓库（repository）.md)

---

## feat 术语卡

### 英文原词

feat

### 中文解释

功能型提交前缀

### 一句话人话解释

commit message 里常用来表示“新增功能”的简写。

### 这个词常出现在哪里

- conventional commits
- 提交信息
- changelog

### 一个最小例子

- `feat: add login form`

### 相关词

- [commit 术语卡](./git-术语.md)
- [feature 术语卡](./git-术语.md)

---

## feature 术语卡

### 英文原词

feature

### 中文解释

功能，特性

### 一句话人话解释

一个产品或项目中具体能做的事情。

### 这个词常出现在哪里

- 产品需求
- Git 分支名
- 提交说明

### 一个最小例子

- `feature/login` 表示登录功能分支

### 相关词

- [branch 术语卡](./git-术语.md)
- [feat 术语卡](./git-术语.md)

---

## release 术语卡

### 英文原词

release

### 中文解释

发布，版本发布

### 一句话人话解释

把一个版本正式对外提供使用。

### 这个词常出现在哪里

- [GitHub](./../01-basics/git-版本控制/GitHub.md) Releases
- 产品更新说明
- 版本管理

### 一个最小例子

- 发布 `v1.0.0` 就是一种 release

### 相关词

- [GitHub](./../01-basics/git-版本控制/GitHub.md)
- [feat 术语卡](./git-术语.md)

---

## ignore 术语卡

### 英文原词

ignore

### 中文解释

忽略

### 一句话人话解释

告诉工具“这个文件先别管它”。

### 这个词常出现在哪里

- `.gitignore`
- 配置规则
- Lint 忽略项

### 一个最小例子

- 把 `.env` 写进 `.gitignore`

### 相关词

- [.env 文件](./../01-basics/数据格式与配置/.env 文件.md)
- [Git](./../01-basics/git-版本控制/Git.md)

---

## verify 术语卡

### 英文原词

verify

### 中文解释

验证，核实

### 一句话人话解释

检查某件事是不是真的正确或成功了。

### 这个词常出现在哪里

- 测试步骤
- 发布检查
- 权限确认

### 一个最小例子

- “Verify the build succeeded”

### 相关词

- [build 术语卡](./工程与工具术语.md)
- [test 术语卡](./工程与工具术语.md)

---

## log 术语卡

### 英文原词

log

### 中文解释

Git 提交历史日志

### 一句话人话解释

显示当前分支上所有 commit 历史的命令，是查看"官方正史"的主要工具。

### 这个词常出现在哪里

- 查看项目提交历史
- 审查某次改动的具体内容
- 寻找某个旧版本的 Commit ID

### 常用变体

```bash
## 标准格式（含作者、时间、完整备注）
git log

## 一行一条（最常用）
git log --oneline

## 查看所有分支的拓扑图
git log --oneline --graph --all

## 查看带具体改动的 diff
git log -p

## 只看最近 N 条
git log -5
```

### 一个最小例子

```bash
git log --oneline -3

## 输出：
d4b3cb8 优化移动端表格间距
a2f8d34 重构筛选逻辑
0822c10 初始化项目配置
```

### 关键词联想

- `git log` 看的是**已提交**的历史——如果你还没 commit，git log 看不到
- 和 `git reflog` 的区别：log 看提交历史，reflog 看操作历史
- `--oneline` 是最常用的参数组合，极少需要看完整格式

### 相关词

- [Git](./../01-basics/git-版本控制/Git.md)
- [git log vs git reflog](./../06-comparisons/git log vs git reflog.md) — 对比二者的区别和使用场景
- [reflog 术语卡](./git-术语.md)
- [reset 术语卡](./git-术语.md)
- [提交（commit）](./../01-basics/git-版本控制/提交（commit）.md)

---

## semver 术语卡

### 英文原词

**semver** = **Sem**antic **Ver**sioning（语义化版本）

### 中文解释

语义化版本是一套**用数字给软件版本命名的规则**，让版本号本身就能传达"这个更新有多大风险"。

### 一句话人话解释

版本号不是随便起的——三个数字各有含义，看到数字变化就知道能不能放心升级。

### 这个词常出现在哪里

- `package.json` 里的依赖版本号：`"react": "^18.2.0"`、`"lodash": "~4.17.21"`
- npm 安装包时：`npm install axios@1.7.0`
- 任何软件的发布页面：`v2.3.1`、`Version 3.0.0-beta.1`
- monorepo 工作区包的版本管理（你正在看的验证脚本检查的就是这个）

### 版本号的三个数字

格式：**主版本 . 次版本 . 补丁版本**（MAJOR.MINOR.PATCH）

```
  1  .  7  .  0
  ↑     ↑      ↑
  主版本 次版本 补丁版本
```

| 数字 | 英文名 | 含义 | 什么时候变 | 能放心升级吗 |
|------|--------|------|-----------|-------------|
| 第一位 | **MAJOR**（主版本） | 有不兼容的破坏性改动 | API 变了、删了旧功能 | ❌ **不能**直接升，大概率坏 |
| 第二位 | **MINOR**（次版本） | 加了新功能，但向后兼容 | 新增函数、新增选项 | ✅ 通常安全 |
| 第三位 | **PATCH**（补丁版本） | 修了 bug，没加新功能 | 修复漏洞、修正错误 | ✅ 最安全 |

#### 一个版本号变化意味着什么

```
1.7.0 → 2.0.0   主版本 +1   ⚠️ 有大改动！你的旧代码可能跑不了
1.7.0 → 1.8.0   次版本 +1   ✅  加了新功能，旧代码不受影响
1.7.0 → 1.7.1   补丁版本 +1 ✅  只修了 bug，放心升
```

### 版本范围符号：`^` 和 `~`

光写死一个版本号 (`"1.7.0"`) 太死了，每次修 bug 都要手动改。npm 用两个符号表示"允许升级到什么程度"：

| 写法 | 含义 | 允许升级范围 | 风险 |
|------|------|-------------|------|
| `^1.7.0` | **兼容版本**：接受次版本和补丁版本升级 | `>=1.7.0 <2.0.0` | 中（可能有新功能，但不应破坏） |
| `~1.7.0` | **近似版本**：只接受补丁版本升级 | `>=1.7.0 <1.8.0` | 低（只修 bug） |
| `1.7.0` | **精确版本**：只接受这个版本 | 只有 `1.7.0` | 零（但不自动修 bug） |
| `*` | **任意版本**：什么版本都行 | 任何版本 | 极高（一般不这么写） |

#### 验证脚本为什么要求 `^X.Y.Z`

回到你正在看的 `verify-shared-package-deps.mjs`：

> 依赖版本必须是 `^X.Y.Z` 格式（与工作区包版本一致）

这是因为在 monorepo 里，共享包（`packages/` 下的）的版本是统一的。脚本要求每个 skill 写 `"@my/utils": "^1.7.0"` 而不是 `"@my/utils": "file:../../packages/utils"`，确保：
- npm workspace 自动链接本地包
- 版本号与工作区包的实际版本一致（脚本会验证）
- 不会出现"skill A 用 v1.0、skill B 用 v1.5"的分裂

### 一个最小例子

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "lodash": "~4.17.21",
    "exact-pkg": "1.0.0"
  }
}
```

- `react: ^18.2.0` → 接受 `18.2.0` 到 `<19.0.0` 之间的任何版本
- `lodash: ~4.17.21` → 只接受 `4.17.21` 到 `<4.18.0`（只允许补丁升级）
- `exact-pkg: 1.0.0` → 死锁在这个版本，不自动升级

### 相关词

- [npm Workspace（npm 工作区）](./../01-basics/依赖与包管理/npm Workspace（npm 工作区）.md)：workspace 里引用本地包用的就是 semver 版本号
- [Monorepo（单体仓库）](./../01-basics/git-版本控制/Monorepo（单体仓库）.md)：monorepo 里统一版本依赖 semver
- [包（package）](./../01-basics/依赖与包管理/包（package）.md)：每个包都有自己的版本号
- [依赖（dependency）](./../01-basics/依赖与包管理/依赖（dependency）.md)：`package.json` 里写的依赖版本用的就是 semver
- [npm ci 与 package-lock.json](./../01-basics/依赖与包管理/npm ci 与 package-lock.json.md)：lock 文件会锁死精确版本，和 semver 的范围声明互补

---

## vendor 目录 术语卡

### 英文原词

**vendor** / **vendoring** — 供应商化（把第三方代码"搬进"自己项目）

### 中文解释

Vendoring 就是把第三方库的**完整源代码复制一份**放进自己项目的 `vendor/` 目录，而不是通过包管理器安装。

### 一句话人话解释

Vendor = 不去超市买调料包，而是把调料厂**搬进自己家厨房**。

### 这个词常出现在哪里

- Go 语言早期：`vendor/` 目录是官方推荐的依赖管理方式（Go 1.5-1.10）
- PHP 的 Composer：可以把依赖"vendor"到项目里
- Monorepo 项目里**不应该用**但新手可能误用的做法：把共享包的代码复制到 `vendor/` 而不是用 npm workspace
- `verify-shared-package-deps.mjs` 的一个检查项：**不能在 `vendor/` 目录中有工作区包的副本**

### 为什么会有 vendoring 这个做法

Vendoring 诞生在"包管理器还不成熟"的时代。当时的痛点：

- npm 可能挂掉，`npm install` 失败 → 构建就崩了
- 依赖的作者可能删库跑路 → 你的项目再也装不上那个版本
- 网络环境不稳定 → CI 构建时下载依赖失败

解决办法：**直接把依赖的代码复制进仓库**。这样不管外面发生什么，你的项目永远能构建。

```
不用 vendor： 项目 → npm install → 从 npm 下载 → 安装
用 vendor：   项目 → 直接用 vendor/ 里的代码（不需要网络）
```

### 为什么现在不推荐了（尤其在 monorepo 里）

| 问题 | 说明 |
|------|------|
| **代码膨胀** | 仓库里存了大量不是你写的代码，clone 很慢 |
| **版本漂移** | 复制进来的代码可能过时，手动更新容易遗漏 |
| **安全漏洞** | 即使依赖发布了安全补丁，你的 vendor 副本不会自动更新 |
| **违反 monorepo 原则** | monorepo 的目的就是统一版本——vendor 恰恰绕过了这个机制 |

在 npm workspace 的 monorepo 里：
- ❌ **错误做法**：把 `packages/utils/` 的代码复制到 `skills/my-skill/vendor/utils/`
- ✅ **正确做法**：在 `package.json` 里写 `"@my/utils": "^1.0.0"`，让 npm workspace 自动链接

`verify-shared-package-deps.mjs` 检查的第三项就是"不能在 `vendor/` 目录中有工作区包的副本"——确保没人走捷径把代码复制进去。

### 一个最小例子

```
❌ 错误做法（vendor 副本）：
skills/my-skill/
├── vendor/
│   └── utils/           ← 把 packages/utils/ 的代码复制了一份
│       └── index.js
├── scripts/
│   └── package.json     ← { "dependencies": { "utils": "file:../vendor/utils" } }
└── skill.md

✅ 正确做法（npm workspace）：
skills/my-skill/
├── scripts/
│   └── package.json     ← { "dependencies": { "@my/utils": "^1.0.0" } }
└── skill.md
```

### Vendoring 在今天还有用吗

有，但在特定场景：

| 场景 | 还适合用 vendoring 吗 |
|------|----------------------|
| Go 项目（Go 1.11 之前） | ✅ 历史遗留，但新项目用 Go Modules |
| 需要离线构建的环境 | ✅ 合理（如嵌入式系统、安全隔离环境） |
| npm/pnpm monorepo | ❌ **不应该用**，用 workspace 替代 |
| 对依赖做了自定义修改 | ⚠️ 更推荐用 patch-package 等工具 |

### 相关词

- [npm Workspace（npm 工作区）](./../01-basics/依赖与包管理/npm Workspace（npm 工作区）.md)：workspace 是 vendoring 的正确替代方案
- [Monorepo（单体仓库）](./../01-basics/git-版本控制/Monorepo（单体仓库）.md)：monorepo 里不应该有 vendor 副本
- [依赖（dependency）](./../01-basics/依赖与包管理/依赖（dependency）.md)
- file: 依赖协议：另一个应该避免的老办法，和 vendor 类似
- [包（package）](./../01-basics/依赖与包管理/包（package）.md)

### 我还想继续弄懂的问题

- `patch-package` 和 vendor 有什么区别？什么场景该用哪个？
- Go Modules 的 `vendor/` 目录和 JS 的 vendoring 是一回事吗？

---

## file: 依赖协议 术语卡

### 英文原词

**`file:` protocol** — 文件协议（npm 依赖的一种引用方式）

### 中文解释

`file:` 是 npm `package.json` 里一种**用文件路径引用本地包**的写法，例如 `"my-package": "file:../other-package"`。

### 一句话人话解释

`file:` = 不用版本号找包，而是用"文件夹在哪"来找——"那个包在隔壁文件夹，你去拷过来"。

### 这个词常出现在哪里

- `package.json` 的 `dependencies` 字段：`"utils": "file:../../packages/utils"`
- npm 文档中的"Local Paths"章节
- 本地开发测试：临时想测一个还没发布的包
- `verify-shared-package-deps.mjs` 的**重点打击对象**：脚本专门检查有没有人用 `file:` 引用工作区包

### `file:` 协议 vs 正常依赖 vs workspace

| 引用方式 | 写法 | npm 怎么处理 | 适用场景 |
|----------|------|-------------|---------|
| **npm registry** | `"react": "^18.2.0"` | 从 npm 服务器下载 | 引用外部公开包 |
| **`file:` 协议** | `"utils": "file:../utils"` | 把目标文件夹**复制**到 `node_modules` | 临时本地测试（不推荐用于 monorepo） |
| **npm workspace** | `"@my/utils": "^1.0.0"` | 创建**符号链接**指向本地包 | monorepo 内部引用（✅ 推荐） |

#### 关键区别：复制 vs 符号链接

```
file: 协议：  node_modules/utils/  =  packages/utils/ 的副本
             ↑ 改了 packages/utils/ 不会自动反映到 node_modules/utils/

workspace：  node_modules/@my/utils/  →  packages/utils/  （符号链接）
             ↑ 改了 packages/utils/，node_modules/@my/utils/ 立刻看到改动
```

这就是为什么 monorepo 里**必须用 workspace 而不是 `file:`**——你改了共享包，所有用它的 skill 要立刻看到新代码，而不是看到一个旧的副本。

### 为什么 `verify-shared-package-deps.mjs` 要禁止 `file:`

脚本的第二条规则：

> 不能使用 `file:` 相对路径引用

原因：
1. **路径脆弱**：`file:../../packages/utils` 换个目录结构就坏
2. **不是符号链接**：改了共享包代码，引用方看不到更新（因为是复制）
3. **绕过了 workspace**：npm workspace 的版本管理和自动链接被绕过了
4. **版本信息丢失**：`file:` 不携带版本号，不知道引用的是哪个版本

### 一个最小例子

```json
// ❌ 被禁止的写法
{
  "dependencies": {
    "utils": "file:../../packages/utils",
    "core": "file:../core"
  }
}

// ✅ 正确的写法（在 npm workspace 里）
{
  "dependencies": {
    "@my/utils": "^1.0.0",
    "@my/core": "^2.3.0"
  }
}
```

### `file:` 协议还有用吗

有用，但不在 monorepo 内部引用这个场景：

| 场景 | 该用 `file:` 吗 |
|------|----------------|
| Monorepo 内部包互相引用 | ❌ 不应该，用 workspace |
| 临时测试本地包 A 在项目 B 里的表现 | ✅ 可以（开发调试用） |
| 引用一个没有发布到 npm 的外部本地包 | ⚠️ 可以，但更推荐用 `link:` |
| CI/CD 构建 | ❌ 不应该，应该从 registry 安装或依赖 workspace |

### 相关词

- [npm Workspace（npm 工作区）](./../01-basics/依赖与包管理/npm Workspace（npm 工作区）.md)：workspace 是 `file:` 协议的正确替代方案
- [Monorepo（单体仓库）](./../01-basics/git-版本控制/Monorepo（单体仓库）.md)：monorepo 里禁止 `file:` 引用
- vendor 目录：另一个被禁止的老办法
- [依赖（dependency）](./../01-basics/依赖与包管理/依赖（dependency）.md)
- [semver 术语卡](./git-术语.md)：正确的引用方式用的是 semver 版本号，而不是文件路径

---

## Git Hook 术语卡

### 英文原词

**Git Hook** — Git 钩子

### 中文解释

Git Hook 是在 Git 操作的**特定时刻自动触发**的脚本，用来在提交前检查代码、推送前验证依赖等。

### 一句话人话解释

Git Hook = 出门前自动检查"钥匙带了没、手机关了没"的提醒——在你做某个 Git 操作之前（或之后）自动跑一段脚本。

### 这个词常出现在哪里

- `.git/hooks/` 目录：所有 Git Hook 脚本都放在这里
- `pre-commit`：提交代码前自动检查（格式化、lint）
- `pre-push`：推送代码前自动验证（跑测试、检查依赖——**你正在看的脚本就挂在这个 hook 上**）
- `commit-msg`：检查提交信息是否符合规范
- CI/CD 流水线：常和 Git Hook 配合使用
- 工具：`husky`（让 Git Hook 配置可以随仓库共享）、`lint-staged`（只检查改动的文件）

### 常见 Git Hook 类型

| Hook 名称 | 触发时机 | 典型用途 |
|-----------|---------|---------|
| `pre-commit` | 提交**之前** | 代码格式化、lint 检查、禁止提交密钥 |
| `pre-push` | 推送**之前** | **你那个验证脚本就在这**——推送前检查依赖是否合规 |
| `commit-msg` | 写完提交信息后 | 检查提交信息格式（如 `feat: xxx`） |
| `post-commit` | 提交**之后** | 发通知、更新日志 |
| `post-checkout` | 切换分支后 | 自动安装新分支的依赖 |
| `pre-rebase` | rebase 之前 | 检查是否有未推送的提交 |

### 一个最小例子

`.git/hooks/pre-push`（注意：没有 `.sh` 后缀）：

```bash
#!/bin/sh
## 推送前检查：运行依赖验证脚本
echo "🔍 检查共享包依赖..."

node scripts/verify-shared-package-deps.mjs

if [ $? -ne 0 ]; then
  echo "❌ 依赖检查失败！请修复后重新推送。"
  exit 1   # 退出码非 0 = 阻止推送
fi

echo "✅ 依赖检查通过！"
exit 0
```

**关键点**：Hook 脚本的退出码决定了 Git 操作是否继续：
- `exit 0` → 成功，允许继续（commit、push 正常执行）
- `exit 1` → 失败，**阻止**操作（commit 不会发生、push 被拒）

### `verify-shared-package-deps.mjs` 怎么被触发的

```
你敲 git push
  → Git 查找 .githooks/pre-push（或 .git/hooks/pre-push）
  → 执行里面的脚本
  → 脚本调用 verify-shared-package-deps.mjs
  → 脚本检查所有 skill 的 package.json
  → 如果发现违规（用了 file: 协议、vendor 目录有副本）
      → 报错，exit 1
      → git push 被阻止 ❌
  → 如果一切正常
      → exit 0
      → git push 继续执行 ✅
```

### 为什么不用 `.git/hooks/` 而用 `.githooks/`

你注意到的脚本路径是 `.githooks/pre-push` 而不是 `.git/hooks/pre-push`。这是因为：

- `.git/hooks/` 里的文件**不会被 Git 跟踪**（它在 `.git` 目录内）
- `.githooks/` 是一个**普通目录**，可以被提交到仓库，团队成员 clone 后都能用
- 配合 `git config core.hooksPath .githooks` 命令，告诉 Git 去 `.githooks/` 找 Hook 脚本

这样整个团队共享同一套 Hook，不需要每个人手动复制。

### 相关词

- [Webhook 术语卡](./http-与-api-术语.md)：Git Hook 是本地脚本，Webhook 是远程 [HTTP](./../01-basics/网络与http/HTTP.md) 通知——完全不同的东西，但名字容易搞混
- [Claude Code Hooks 参考](./../03-agent-architecture/claude-code-实践/Claude Code Hooks 参考.md)：所有 Hook 的通识概念，Git Hook 是 Hook 概念在 Git 领域的具体应用
- [Git](./../01-basics/git-版本控制/Git.md)：Git 的基础概念
- [Monorepo（单体仓库）](./../01-basics/git-版本控制/Monorepo（单体仓库）.md)：monorepo 里常用 Git Hook 做推送前检查
- [semver 术语卡](./git-术语.md)：Hook 脚本常检查版本号是否合规

### 我还想继续弄懂的问题

- `husky` 具体怎么简化 Git Hook 的配置？
- Git Hook 和 CI/CD pipeline 的分工边界在哪？什么时候用 Hook，什么时候用 CI？
- 如果我想跳过 Git Hook（`--no-verify`），什么情况下合理，什么情况下危险？

---

## event hook 术语卡

### 英文原词

event hook

### 中文解释

事件钩子

### 一句话人话解释

当某件事发生时，系统自动触发的一段扩展逻辑。

### 这个词常出现在哪里

- 插件开发
- Git hooks
- 前端事件系统

### 一个最小例子

- 保存文件时自动触发格式化，就是一种 hook 思路

### 相关词

- [plugin 术语卡](./工程与工具术语.md)
- [formatting 术语卡](./编程基础术语.md)

---

## orphan branch 术语卡

### 英文原词

orphan branch

### 中文解释

孤儿分支——没有任何历史（父提交）的分支，历史从零开始。

### 一句话人话解释

给仓库「另起一本干净账本」：旧账本（含敏感历史）留在本地，新账本只记你想公开的内容。

### 这个词常出现在哪里

- 把项目开源发布前，想**抹掉历史里的敏感信息**（密钥、私人笔记）
- 把一个子项目拆成独立的新仓库
- 重建一个「干净起点」的分支

### 一个最小例子

```bash
## 在当前仓库里另起一个没有历史的分支
git checkout --orphan clean-main

## 清掉工作区（文件还在磁盘上，只是从这个新分支里移除）
git rm -rf .

## 只重新添加你想公开的干净文件，然后提交
git add docs/ package.json README.md .gitignore .github/
git commit -m "docs: 首次公开发布"
```

新分支 `clean-main` 的历史里**只有这一次提交**，之前备份的旧历史（含敏感内容）和它没有任何关系。

### 实战更安全的做法（配合 .gitignore）

上面的例子用 `git rm -rf .` 会连磁盘上的文件一起清掉。如果你想让**旧文件继续留在磁盘上**（比如 Obsidian 源文件还要继续用），改成配合 `.gitignore` 的做法：

```bash
git branch -m main backup          # 1. 先把含历史的分支改名保留
git checkout --orphan main         # 2. 另起一个没有历史的 main
git rm -rf --cached .              # 3. 只清索引（磁盘文件不动）
git add -A                         # 4. 按 .gitignore 只重新纳入干净文件
git commit -m "docs: 首次公开发布"
```

这样 `.gitignore` 里列出的 Obsidian 目录、`node_modules` 等会自动被排除，磁盘上一个文件都不少。

### 相关词

- [branch 术语卡](./git-术语.md) —— 普通分支
- [commit 术语卡](./git-术语.md) —— 提交是历史的节点
- [reset 术语卡](./git-术语.md) —— 另一种「改写历史」的手段
- [仓库（repository）](./../01-basics/git-版本控制/仓库（repository）.md) —— 分支所属的仓库
