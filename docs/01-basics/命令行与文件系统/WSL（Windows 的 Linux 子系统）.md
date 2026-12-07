---
type: concept
status: active
created: 2026-06-21
updated: 2026-06-21
source_count: 0
tags:
  - 基础概念
  - wsl
  - linux
  - windows
---

# WSL（Windows 的 Linux 子系统）

## 一句话解释

WSL 是微软官方的技术，让你**在 Windows 里直接跑 Linux**，不需要装双系统，不需要虚拟机。

## 它到底是什么

WSL 全称 **Windows Subsystem for Linux**（Windows 的 Linux 子系统）。

想象：你的 Windows 电脑是一栋**房子**。

| 方案 | 比喻 | 实际效果 |
|------|------|---------|
| **双系统** | 同一块地上盖两栋楼，只能住一栋 | 重启电脑才能切换 Windows 和 Linux |
| **虚拟机** | 房子旁边再盖一栋，两栋互通 | 用 VMware/VirtualBox，占内存、启动慢 |
| **WSL** | 同一个房子里**加个隔间**，共享水电 | 秒开、省内存、文件互通、无缝切换 |

WSL 让 Linux 变成了 Windows 的"内置功能"，而不是一个外挂。

## 为什么重要

| 它解决了什么 | 以前 | WSL 之后 |
|-------------|------|---------|
| Windows 上跑 Linux 命令 | 装虚拟机（笨重）或双系统（麻烦） | 终端里直接敲 `wsl` 就进去了 |
| 开发环境 | Windows 和 Linux 割裂，文件互传麻烦 | Linux 可以直接访问 Windows 文件（`/mnt/c/`） |
| 性能 | 虚拟机有性能损耗 | WSL 2 接近原生 Linux 性能 |
| 新手门槛 | 装双系统怕翻车 | 微软商店点一下安装，5 分钟搞定 |

## WSL 1 和 WSL 2 的区别

|     | WSL 1                          | WSL 2                         |
| --- | ------------------------------ | ----------------------------- |
| 技术  | 翻译层（把 Linux 命令翻译成 Windows 能懂的） | 轻量级虚拟机（真的 Linux 内核在跑）         |
| 速度  | 文件操作快，但某些软件跑不了                 | **接近原生 Linux**，[Docker](./../../07-tools/Docker.md)完美支持 |
| 推荐  | 老版本，不推荐了                       | ✅ **现在都用这个**                  |

你电脑上的大概率是 WSL 2。

## 最小例子

### 怎么进去

```bash
# 在 Windows 终端（PowerShell 或 CMD）里输入：
wsl

# 你就进入了 Ubuntu 的终端，可以跑 Linux 命令了：
pwd           # 查看当前目录
ls -la        # 列出文件
python3       # 跑 Python
```

### 文件怎么互通

```bash
# 在 WSL（Ubuntu）里访问 Windows 的 C 盘：
cd /mnt/c/Users/你的用户名/
ls            # 列出了你 Windows 里的"文档"、"桌面"等文件夹

# 在 Windows 里访问 WSL 的文件：
# 在文件管理器地址栏输入：\\wsl$\Ubuntu\
```

### 怎么在 WSL 里跑一个之前学的 .sh 脚本

```bash
# 进入 WSL
wsl

# 创建一个脚本
cat > hello.sh << 'EOF'
#!/bin/bash
echo "这是从 WSL 里的 Ubuntu 发出的问候！"
echo "今天日期: $(date)"
EOF

# 给权限并运行
chmod +x hello.sh
./hello.sh
```

## 你的电脑上大概长这样

```
你的 Windows 电脑
├── Windows 系统
│   ├── 浏览器、Obsidian、VS Code（写笔记、看网页）
│   └── Windows 终端
│       └── 输入 wsl → 进入 Ubuntu
│
└── WSL 2（轻量级虚拟机）
    └── Ubuntu
        ├── Python 环境
        ├── Docker
        ├── Node.js / npm / npx
        └── 所有 .sh 脚本和终端工具在这里跑
```

## 常见误解

- **❌ "WSL 是虚拟机，会很慢"** — WSL 2 用的是轻量级 VM，启动秒级，性能接近原生 Linux
- **❌ "WSL 只能装 Ubuntu"** — 微软商店里可以装 Debian、Kali、OpenSUSE 等多种 Linux 发行版
- **❌ "用了 WSL 就不用学 Windows 命令了"** — 两个环境是互补的，WSL 跑开发工具，Windows 做日常办公
- **❌ "WSL 是第三方软件"** — 是微软官方的，Windows 10/11 自带支持，一行命令就能开启

## 相关概念

- [Linux 与 Ubuntu（操作系统）](./Linux 与 Ubuntu（操作系统）.md) — WSL 里跑的就是这个
- [命令行（command line）](./命令行（command line）.md) — 进入 WSL 后主要用命令行操作
- [Shell 脚本（.sh 文件）](./Shell 脚本（.sh 文件）.md) — 在 WSL 里原生就跑 `.sh`
- [Docker 术语卡](./../../08-glossary/工程与工具术语.md) — [Docker](./../../07-tools/Docker.md) 在 WSL 2 上跑得最好
- [文件路径（file path）](./文件路径（file path）.md) — Windows 和 WSL 的路径互相映射

## 相关来源

- [微软 WSL 官方文档](https://learn.microsoft.com/zh-cn/windows/wsl/) — 有中文版
- [WSL 安装教程（微软官方）](https://learn.microsoft.com/zh-cn/windows/wsl/install) — 一行命令搞定

## 我还想继续弄懂的问题

- WSL 1 和 WSL 2 具体技术差异是什么？"翻译层" vs "轻量级 VM"的底层原理？
- 怎么在 [VS Code](./../../07-tools/VS Code.md) 里直接连进 WSL 的 Ubuntu 写代码？
- WSL 里的 Ubuntu 和真正的 Ubuntu 有什么细微差别？
