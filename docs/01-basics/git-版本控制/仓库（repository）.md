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

# 仓库（repository）

## 一句话解释

仓库就是一个被 Git 管理的项目目录。

## 它到底是什么

一个项目通常不只是一个文件，而是一整套文件和文件夹。只要这个目录被 Git 初始化并开始记录历史，它就可以叫一个仓库，英文常写作 `repo` 或 `repository`。

## 为什么重要

- 你以后看到的大多数代码项目，都是一个仓库
- [GitHub](./GitHub.md) 上展示的通常也是仓库
- 学会“在仓库里操作”，是进入现代开发的基本动作

## 最小例子

```text
my-project/
  app.py
  README.md
  .git/
```

有 `.git/` 的目录通常就是一个 Git 仓库。

## 常见误解

- 仓库不等于 [GitHub](./GitHub.md) 页面，它首先是本地目录
- 一个仓库里可以有很多文件，不是只能放一段代码

## 相关工具或对象

- [Git](./Git.md)
- [提交（commit）](./提交（commit）.md)
- [分支（branch）](./分支（branch）.md)

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- 本地仓库和远程仓库分别是什么？
