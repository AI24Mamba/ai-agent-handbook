---
type: entity
status: active
created: 2026-09-06
updated: 2026-09-06
source_count: 0
tags:
  - 实体
  - JavaScript
  - 运行时
---

# Node.js

## 这是什么

Node.js 是一个让 JavaScript 能在「电脑上」（而不是只有浏览器里）运行的程序，也就是 JavaScript 的**运行环境（runtime）**。

JavaScript 原本只能在浏览器里跑（Chrome、Edge 里才有 JS 引擎）。Node.js 把 JavaScript 从浏览器里解放出来，让 JS 也能像 Python 一样在电脑上直接运行——读写文件、启动服务器、调 API、处理数据。

```
浏览器里的 JavaScript
  └── 控制网页（点按钮、弹提示、动画），只能待在浏览器里

Node.js 里的 JavaScript
  └── 读写文件 / 启动服务器 / 调 API / 处理数据，可以在任何地方跑
```

## 它解决什么问题

解决「JavaScript 只能写网页」的限制。有了 Node.js，前后端都能用同一门语言 JavaScript：

| 领域 | 说明 |
|------|------|
| 网站后端 | 用 JS 写服务器接口 |
| 前端工具链 | 打包、编译、测试工具几乎都是 Node.js 写的 |
| 命令行工具 / 脚本 | 自动化、爬虫、数据处理 |
| Claude Code 本身 | 就是用 Node.js/TypeScript 写的 |

## 新手先记住什么

- **Node.js 让 JavaScript 能脱离浏览器运行**——这是它存在的意义
- **`node` 命令 = 运行 JS 文件**；**`npm` 命令 = 安装 JS 包**（npm 就是 **N**ode **P**ackage **M**anager）
- **看到 `node_modules`、`package.json`、`npm` 就知道这是个 Node.js 项目**
- 它和 [Python](./Python.md) 是**同一层级**的东西——都是「在电脑上运行代码的程序」，只是跑的语言不同

## 在这个知识库里的作用

Node.js 是本知识库反复出现但长期没单独建页的「隐形地基」——之前学的 `npm install`、`node_modules`、`package.json`、`.mjs`、`npx` 全都和它有关。补上这一页，让 npm 生态（[npm ci 与 package-lock.json](./../01-basics/依赖与包管理/npm ci 与 package-lock.json.md)、[npm vs npx](./../06-comparisons/npm vs npx.md)、[npm Workspace（npm 工作区）](./../01-basics/依赖与包管理/npm Workspace（npm 工作区）.md)）有了共同的「家」。

## 相关概念

- [Python](./Python.md)：同一层级的运行时，Python 跑 `.py`，Node.js 跑 `.js`
- [npm ci 与 package-lock.json](./../01-basics/依赖与包管理/npm ci 与 package-lock.json.md)：Node.js 项目的依赖锁定机制
- [包（package）](./../01-basics/依赖与包管理/包（package）.md)：npm 包就是在 Node.js 环境里安装的代码块
- [TypeScript](./../01-basics/编程语言基础/TypeScript.md)：TypeScript 最终要编译成 JS，再交给 Node.js 运行
- [程序运转的统一公式](./../guide/程序运转的统一公式.md)：Node.js 属于「环境层（厨房）」——它是 JS 代码的运行环境

## 相关来源

- 用户提问「node 是什么」（2026-09-06 对话）

## 我还没搞懂的点

- `node`、`npm`、`npx` 三个命令有什么区别？（`npx` 已有 [npm vs npx](./../06-comparisons/npm vs npx.md) 对比页，但三者完整关系未单独梳理）
- Node.js 和浏览器里的 JavaScript 有哪些地方不一样？（比如 `require` vs `import`、有没有 `window` 对象）
- TypeScript 是怎么通过 Node.js 运行的？
