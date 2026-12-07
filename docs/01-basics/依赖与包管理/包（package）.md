---
type: concept
status: active
created: 2026-05-03
updated: 2026-06-10
source_count: 0
tags:
  - basics
  - engineering
---

# 包（package）

## 一句话解释

包就是别人打包好、可以直接安装和使用的一组代码。

## 它到底是什么

为了复用功能，开发者会把某些代码整理成一个可安装单元，这种单元通常叫 package，也就是包。

不同语言有各自的包管理工具：

| 语言 | 包管理器 | 例子 |
|------|---------|------|
| Python | `pip` | `pip install requests` |
| JavaScript / Node.js | `npm` | `npm install axios` |
| 前端 (JS) | `yarn` 或 `pnpm` | `yarn add react` |

> **npm**（Node Package Manager）是世界上最大的包管理器，专门管 JavaScript 包的下载、版本和依赖。

### 依赖包（dependency package）

当你装一个包到项目里，这个包就成了你项目的**依赖包**——因为你的代码"依赖"它才能运行。

```bash
# 装好之后，项目就多了一个依赖
npm install axios   # 现在 axios 是这个项目的一个"依赖包"
pip install openai  # 现在 openai 是这个项目的一个"依赖包"
```

这些依赖包的清单会记在专门的配置文件里：
- JS 项目：`package.json`
- [Python](./../../07-tools/Python.md) 项目：`requirements.txt` 或 `pyproject.toml`

这样别人拿到你的项目时，只要看这个清单就知道要装哪些包。

## 为什么重要

- AI 开发离不开各种包，比如模型 [SDK](./../../06-comparisons/API vs SDK vs MCP vs SKILL.md)、Web 框架、数据处理库
- 读教程时，常常一上来就要求你先安装几个包
- 理解“包”和“依赖”的关系，能减少很多环境相关困惑

## 最小例子

```text
pip install requests
```

## 常见误解

- 包不一定都是系统自带的，多数需要主动安装
- 包名、模块名、导入名有时不完全一样

## 相关工具或对象

- [依赖（dependency）](./依赖（dependency）.md)
- [虚拟环境（virtual environment）](./虚拟环境（virtual environment）.md)
- [Docker](./../../07-tools/Docker.md)：[Docker](./../../07-tools/Docker.md) 镜像可以把所有依赖包 + 环境打包在一起
- npm：JavaScript 的包管理器

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- [Python](./../../07-tools/Python.md) 包、模块、库这几个词应该怎么区分？
- npm、pip、yarn、poetry 这些包管理器有什么不同？各自什么时候用？
