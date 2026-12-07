---
type: comparison
status: active
created: 2026-06-21
updated: 2026-06-21
tags:
  - comparison
  - nodejs
  - cli
---

# npm vs npx

## 一句话区别

- `npm` 是**安装和管理**包的工具：下载→存着→再用
- `npx` 是**直接运行**包的工具：不装→直接用→用完即走

## 用人话解释

把 npm 想象成**去菜市场买菜回家做**：先买了存冰箱（`npm install`），以后随时拿出来用。

把 npx 想象成**叫外卖**：不用买菜不用存，打开就吃，吃完盒子扔掉。

更技术地说：`npx` 是 `npm` 自带的一个命令（npm 5.2+），它就是"帮你在不安装的情况下跑一个 npm 包"。

## 各自更像什么

### npm

- 安装包到项目或全局
- 管理依赖版本（`package.json`、`package-lock.json`）
- 发布自己的包到 npm registry
- 运行 `package.json` 里定义的 scripts
- 包长期留在 `node_modules/` 里

### npx

- 临时下载→运行→自动删除
- 如果本地已安装，直接用本地的
- 适合一次性工具、脚手架、代码生成器
- 可以跑 [GitHub](./../01-basics/git-版本控制/GitHub.md) 上的包：`npx github:user/repo`
- 可以指定包版本：`npx cowsay@1.5.0 你好`

## 初学者最容易混淆的点

- **`npx` 不是独立工具**——它随 `npm` 一起安装（npm ≥ 5.2），不需要单独装
- **`npm` 也能运行命令**（通过 `package.json` 的 scripts），但那是在项目**已安装的包**里运行
- **`npx cowsay` 和 `npm install -g cowsay` 的区别**：前者用完就扔，后者全局安装永久保留

## 一个最小例子

```bash
# npm 方式：先装后用（两步）
npm install cowsay
npx cowsay 你好

# npx 方式：直接用（一步，第一次会临时下载）
npx cowsay 你好
```

```
# npx 背后的三步逻辑
1. 本地 node_modules/ 里有没有 cowsay？
2. 有 → 直接运行
3. 没有 → 临时下载 → 运行 → 自动删除
```

## 什么时候用哪个

| 你想做什么 | 用什么 | 为什么 |
|-----------|--------|--------|
| 项目需要 React 库 | `npm install react` | 长期依赖，需要锁版本 |
| 快速创建一个新项目 | `npx create-react-app my-app` | 脚手架只用一次 |
| 安装 TypeScript 编译器 | `npm install -g typescript` | 全局工具，随时用 |
| 临时跑别人的 GitHub 脚本 | `npx github:user/repo` | 不需要克隆仓库 |
| 安装 Anthropic 官方 skills | `npx skills add anthropics/skills` | CLI 工具，执行完即可 |
| 跑项目的测试脚本 | `npm test` | 用 `package.json` 里定义的命令 |
| 想试试某个包好不好用 | `npx 包名` | 不需要污染项目 |

## 相关页面

- [npm ci 与 package-lock.json](./../01-basics/依赖与包管理/npm ci 与 package-lock.json.md) — npm ci vs npm install 的区别
- [命令行（command line）](./../01-basics/命令行与文件系统/命令行（command line）.md) — 命令行基础
- [包（package）](./../01-basics/依赖与包管理/包（package）.md) — 什么是包
- [依赖（dependency）](./../01-basics/依赖与包管理/依赖（dependency）.md) — 项目为什么需要外部包
