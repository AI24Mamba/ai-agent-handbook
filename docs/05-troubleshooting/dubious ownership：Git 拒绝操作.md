---
type: query
status: active
created: 2026-12-07
updated: 2026-12-07
tags:
  - error
  - git
  - windows
---

# dubious ownership：Git 拒绝操作

## 报错原文

```text
fatal: detected dubious ownership in repository at 'H:/.../我的仓库'
'H:/.../我的仓库' is on a file system that does not record ownership
```

## 发生场景

- Windows 电脑上，磁盘（常见于网络盘、移动硬盘、某些共享盘）**不记录文件所有者**
- 刚 `git init` 完，第一次跑 `git add` 或 `git commit` 时就报这个错

## 原因

从 Git 2.35.2 起，Git 加了一道安全防护：它会检查「仓库目录的所有者」和「当前登录用户」是不是同一个人。如果不一致（或者文件系统根本不记录所有者，比如网络盘），Git 就**拒绝操作**，防止你误进一个别人（或恶意软件）放在那里的仓库、触发里面的危险脚本。

这不是你的仓库坏了，是 Git 在「不认识」这个目录。

## 解决方法

二选一：

**方法一（放行全部目录，省事）**：

```bash
git config --global --add safe.directory '*'
```

**方法二（只放行指定目录，更严格）**：

```bash
git config --global --add safe.directory 'H:/.../我的仓库'
```

之后重新跑 `git add` / `git commit` 即可。

## 下次怎么避免

- 换新电脑、新硬盘、网络盘，第一次用 Git 时先跑一次 `safe.directory` 配置
- 把它当成「安全机制」而不是「bug」——它确实在保护你，只是你的盘恰好不记录所有权

## 相关页面

- [Git](./../01-basics/git-版本控制/Git.md) —— 触发这个报错的工具
- [仓库（repository）](./../01-basics/git-版本控制/仓库（repository）.md) —— 被 Git 管理的目录
- [命令行（command line）](./../01-basics/命令行与文件系统/命令行（command line）.md) —— 跑 git 命令的地方
