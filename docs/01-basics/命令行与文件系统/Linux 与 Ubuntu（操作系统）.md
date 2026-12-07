---
type: concept
status: active
created: 2026-06-21
updated: 2026-06-21
source_count: 0
tags:
  - 基础概念
  - linux
  - ubuntu
  - 操作系统
---

# Linux 与 Ubuntu（操作系统）

## 一句话解释

Linux 是一个**免费的操作系统**，Ubuntu 是 Linux 的**一个具体版本**——就像"安卓"是手机操作系统，"小米 MIUI"是安卓的一个具体版本。

## 它到底是什么

### Linux = 操作系统的"发动机"

电脑能跑起来，需要操作系统（Windows 也是操作系统）。Linux 是另一个操作系统，和 Windows 最核心的区别：

| | Windows | Linux |
|--|---------|-------|
| 要钱吗 | 要（买电脑时通常预装好了） | **免费开源**，随便装 |
| 谁控制 | 微软公司 | **全世界开发者共同维护** |
| 怎么操作 | 鼠标点图标（图形界面为主） | **敲命令**（终端为主，也可以有桌面） |
| 在哪里用 | 个人电脑 | **服务器、开发机、手机（Android 内核就是 Linux）** |

一句话：**你刷微信、看视频的后台服务器，99% 跑的是 Linux。** 你听过的"云端"、"服务器"，基本就是一堆跑 Linux 的电脑。

### Ubuntu = 一种"包装好"的 Linux

Linux 本身只是一个**内核**（发动机），不能直接用。需要有人把它和桌面、软件打包成一个完整的操作系统——这叫 **Linux 发行版**（distribution）。

Ubuntu 是目前**最流行、最适合新手**的 Linux 发行版。

```
Linux（发动机）
  ├── Ubuntu（一套包装好的完整系统 ← 你电脑上这个）
  ├── Debian（Ubuntu 的"爸爸"，更稳重保守）
  ├── CentOS / Red Hat（企业服务器最爱）
  ├── Arch Linux（极客最爱，从头自己拼）
  └── Android（对，你手机的内核也是 Linux！）
```

## 为什么重要

对你学编程的意义：

| 原因 | 解释 |
|------|------|
| **开发环境首选** | Python、Docker、Node.js 在 Linux 上最顺滑 |
| **服务器标配** | 你写的代码，最后是部署到 Linux 服务器上 |
| **教程默认** | 绝大多数 AI / 编程教程假设你在 Linux 或 Mac（也是 Unix 系）终端里 |
| **免费免钱** | 不用买授权，随便装 |
| **学命令行的最佳环境** | `.sh` 脚本、终端操作，在 Linux 原生跑最自然 |

## 最小例子

在 Ubuntu 终端里装 Python 和运行脚本：

```bash
# 更新软件源
sudo apt update

# 装 Python
sudo apt install python3

# 运行一个脚本
python3 hello.py
```

这几条命令，在 Windows 的 CMD 里是跑不了的，在 Ubuntu 里天然就能跑。

## 你电脑上的 Ubuntu 是怎么来的

你的 Ubuntu 很可能是通过 **WSL（Windows 的 Linux 子系统）** 安装的——不需要单独分个盘装双系统，Windows 和 Ubuntu 共享一台电脑。

详见：[WSL（Windows 的 Linux 子系统）](./WSL（Windows 的 Linux 子系统）.md)

## 常见误解

- **❌ "Linux 是给黑客用的，普通人用不了"** — Ubuntu 有图形桌面版，和 Windows 用起来差不多。就算只用终端，敲几条命令也不难
- **❌ "学编程必须装 Linux"** — 不是必须。有 WSL 就够了，Windows + WSL 是现在最主流的开发组合之一
- **❌ "Linux 和 Ubuntu 是一回事"** — Linux 是内核，Ubuntu 是一个发行版。就像"发动机"和"特斯拉 Model 3"不是一回事
- **❌ "Ubuntu 要钱"** — 完全免费，下载、安装、使用全部免费

## 相关概念

- [WSL（Windows 的 Linux 子系统）](./WSL（Windows 的 Linux 子系统）.md) — 在 Windows 里跑 Linux 的方式
- [命令行（command line）](./命令行（command line）.md) — Linux 的核心操作方式
- [Shell 脚本（.sh 文件）](./Shell 脚本（.sh 文件）.md) — Linux 上最自然的脚本格式
- [Docker 术语卡](./../../08-glossary/工程与工具术语.md) — [Docker](./../../07-tools/Docker.md) 底层依赖 Linux

## 相关来源

- [Ubuntu 官网](https://ubuntu.com/) — 可以免费下载
- [Linux 是什么（简明教程）](https://www.linux.com/what-is-linux/)

## 我还想继续弄懂的问题

- `sudo` 是什么？为什么装软件经常要加它？
- Linux 的文件系统和 Windows 的 C 盘 D 盘有什么不同？
- Ubuntu、Debian、CentOS 具体选哪个？有什么区别？
