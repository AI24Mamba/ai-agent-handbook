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

# 虚拟环境（virtual environment）

## 一句话解释

虚拟环境是给某个项目单独准备的一套 Python 运行环境。

## 它到底是什么

不同项目可能依赖不同版本的包。如果所有包都装在同一个全局环境里，很容易互相冲突。虚拟环境就是把每个项目的依赖隔离开。

## 为什么重要

- 很多 [Python](./../../07-tools/Python.md) 项目默认你在虚拟环境里安装依赖
- AI 项目依赖多、版本变化快，更容易出现冲突
- 如果你不理解虚拟环境，常会遇到"明明装了却导入失败"的问题

## 最小例子

创建并激活虚拟环境的完整流程：

```bash
# 创建虚拟环境（会在当前目录生成 .venv 文件夹）
python -m venv .venv

# 激活（Windows PowerShell）
.venv\Scripts\Activate.ps1

# 激活（Windows cmd）
.venv\Scripts\activate.bat

# 激活（macOS / Linux）
source .venv/bin/activate

# 激活后，提示符前会出现 (.venv)
# 然后安装依赖只在这个环境里生效
pip install openai

# 用完退出
deactivate
```

## .venv 目录里有什么

`.venv` 本质上是一个普通文件夹，里面装着：

| 目录/文件 | 用途 |
|---|---|
| `Scripts/` (Windows) / `bin/` (macOS/Linux) | Python 解释器、pip、activate 脚本 |
| `Lib/` (Windows) / `lib/` (macOS/Linux) | 标准库和 `site-packages`（你 `pip install` 的包放这里） |
| `pyvenv.cfg` | 虚拟环境的配置文件，记录关联的系统 Python 路径 |

这就是为什么 `.venv` 通常很大（几十到几百 MB）——它复制了一份完整的 Python 环境。

## 常见误解

- 虚拟环境不是"另一台电脑"，只是本机上的一个隔离环境
- 建了虚拟环境后，通常还要先激活，再安装依赖
- **`.venv` 文件夹不应该提交到 Git**——别人 clone 你的项目后，应该自己运行 `python -m venv .venv` 来创建。所以 `.venv` 一般写在 `.gitignore` 里
- `.venv` 只是约定俗成的名字，不是强制命名。你也可以叫 `venv`、`env`、`.env`（但注意 `.env` 经常被用作环境变量文件，容易混淆）
- `.venv/` 前的点 `.` 让文件夹在文件管理器和 `ls` 中默认隐藏，只是整洁考虑，没有功能区别

## 相关工具或对象

- [依赖（dependency）](./依赖（dependency）.md)
- [包（package）](./包（package）.md)
- [命令行（command line）](./../命令行与文件系统/命令行（command line）.md)
- [文件路径（file path）](./../命令行与文件系统/文件路径（file path）.md)
- [ignore 术语卡](./../../08-glossary/git-术语.md)
- [Docker](./../../07-tools/Docker.md)：虚拟环境只隔离 [Python](./../../07-tools/Python.md) 包，[Docker](./../../07-tools/Docker.md) 隔离整个操作系统环境——更重但更彻底

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- 为什么有时我装了包，但 [Python](./../../07-tools/Python.md) 还是说找不到？
