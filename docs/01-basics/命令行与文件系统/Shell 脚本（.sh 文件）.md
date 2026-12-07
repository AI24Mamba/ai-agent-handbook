---
type: concept
status: active
created: 2026-06-21
updated: 2026-06-21
source_count: 0
tags:
  - 基础概念
  - shell
  - bash
  - 脚本
---

# Shell 脚本（.sh 文件）

## 一句话解释

`.sh` 文件是一张"**命令清单**"——把平时在终端里一条条敲的命令写进一个文件，一次性全部跑完。

## 它到底是什么

一个 `.sh` 文件就是一个**纯文本文件**，后缀 `.sh` 表示它是 Shell 脚本（Shell Script）。文件里写的不是你平时看到的文章，而是一行行**终端命令**。

```bash
#!/bin/bash
# ↑ 第一行固定写法：告诉系统"用 bash 来解释后面的命令"

echo "你好，世界！"
date
ls -la
```

把上面三行命令存成 `hello.sh`，运行它就等于在终端里依次敲了 `echo`、`date`、`ls`。

## 为什么重要

| 它解决了什么 | 没它的时候 | 有它的时候 |
|-------------|-----------|-----------|
| **重复操作** | 每天手动敲 10 条命令启动项目 | `./start.sh` 一键搞定 |
| **队友协作** | "你先装这个，再配置那个，别忘改那个……" | "跑 `./setup.sh`" |
| **定时自动化** | 凌晨 3 点手动备份数据库（不可能） | 写个 `.sh`，用 cron 到点自动跑 |
| **防止出错** | 手敲命令容易漏参数、打错字 | 脚本写对一次，永远不出错 |
| **记录** | "上周那个部署是怎么弄的来着？" | 脚本本身就是操作文档 |

## 最小例子

### 例子 1：一个真正的备份脚本

```bash
#!/bin/bash

# 1. 定义变量（备份源和目标）
SOURCE="my-project"
TARGET="backups/$(date +%Y-%m-%d)"

# 2. 执行操作
echo "正在备份 $SOURCE 到 $TARGET ..."
mkdir -p "$TARGET"
cp -r "$SOURCE"/* "$TARGET"/
echo "备份完成！"
```

### 例子 2：怎么运行

```bash
# 第一步：给执行权限（只需要一次）
chmod +x backup.sh

# 第二步：运行
./backup.sh
```

输出：
```
正在备份 my-project 到 backups/2026-06-21 ...
备份完成！
```

### 例子 3：带参数的脚本

```bash
#!/bin/bash
# 运行方式：./greet.sh 小明

echo "你好，$1！"
echo "今天的日期是 $(date +%Y-%m-%d)"
```

- `$1` 是传给脚本的**第一个参数**（类似函数的参数）
- `$(命令)` 是"把这条命令的结果嵌进来"

## `.sh` 和其他脚本文件的区别

| 文件后缀 | 用的语言 | 最擅长干什么 |
|---------|---------|------------|
| `.sh` | Bash / Shell | **操作电脑**：复制文件、启动程序、设环境变量、定时任务 |
| `.py` | Python | **处理数据**：计算、调 API、AI 模型、爬虫、后端 |
| `.js` | JavaScript | **网页交互**：前端逻辑、Node.js 服务端 |
| `.ps1` | PowerShell | **Windows 自动化**：类似 `.sh`，但在 Windows 上跑 |

**简单记**：想控制电脑本身（文件、进程、环境）→ 用 `.sh`。想处理数据或写业务逻辑 → 用 `.py`。

## 你在这个知识库里已经遇到了

你的 Obsidian 知识库里就有用脚本的地方：

```
.claude/hooks/
├── stop.py          ← Python 脚本（Hook 逻辑）
├── session_start.py
└── session_end.py
```

这些虽然写成了 `.py`，但 **Hook 系统这个模式本身就是典型的脚本用途**——"在某个时机自动跑一组命令"。很多人也会用 `.sh` 写 Hook。

## 常见误解

- **❌ "`.sh` 只能在 Linux 上用"** — Mac 终端也是 Bash/Zsh，能直接跑；Windows 装 Git Bash 或 WSL 后也能跑
- **❌ "`.sh` 是一种编程语言"** — 不是。`.sh` 只是文件后缀，里面写的是 **Bash（或 Zsh 等 Shell）** 的命令语法
- **❌ "脚本就是写代码，和编程一样难"** — Shell 脚本大部分时候就是**把你在终端敲过的命令粘贴进文件**，加一点变量和条件判断就够了
- **❌ "`chmod +x` 是什么魔法"** — 只是告诉系统"这个文件是**可执行的**"，就像你把一张纸从"只读"变成"可以照着做"

## 相关概念

- [shell 术语卡](./../../08-glossary/编程基础术语.md) — Shell 是什么：命令解释器
- [命令行（command line）](./命令行（command line）.md) — 终端里敲命令的基础
- [script 术语卡](./../../08-glossary/编程基础术语.md) — 脚本是什么
- [Linux 与 Ubuntu（操作系统）](./Linux 与 Ubuntu（操作系统）.md) — `.sh` 脚本的原生运行环境
- [WSL（Windows 的 Linux 子系统）](./WSL（Windows 的 Linux 子系统）.md) — 在 Windows 上跑 `.sh` 的方式
- [环境变量（environment variable）](./../数据格式与配置/环境变量（environment variable）.md) — 脚本里常读/设环境变量
- [cron 术语卡](./../../08-glossary/工程与工具术语.md) — 配合 `.sh` 做定时任务的工具
- [文件路径（file path）](./文件路径（file path）.md) — 脚本里到处都要写路径
- shebang 术语卡 — 稍后会建这个页面，解释 `#!/bin/bash` 那行的来历

## 相关来源

- [Bash 脚本入门教程（LinuxConfig）](https://linuxconfig.org/bash-scripting-tutorial-for-beginners) — 英文，适合零基础

## 我还想继续弄懂的问题

- `#!/bin/bash` 和 `#!/bin/sh` 有什么区别？
- `.bashrc`、`.bash_profile`、`.zshrc` 这些文件和 `.sh` 脚本是什么关系？
- `source script.sh` 和 `./script.sh` 的运行方式有什么区别？
