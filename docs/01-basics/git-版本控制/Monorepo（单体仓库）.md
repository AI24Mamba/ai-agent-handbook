---
type: concept
status: active
created: 2026-06-18
updated: 2026-06-18
source_count: 0
tags:
  - basics
  - engineering
  - monorepo
---

# Monorepo（单体仓库）

## 一句话解释

Monorepo 就是把**多个项目/包放在同一个 Git 仓库里**管理，而不是每个项目各开一个仓库。

## 它到底是什么

常规做法（Polyrepo / 多仓库）：

```
一个 Git 仓库 = 一个项目
├── project-a/    → git repo A
├── project-b/    → git repo B  
├── shared-lib/   → git repo C
```

Monorepo 的做法：

```
一个 Git 仓库 = 所有项目
├── packages/
│   ├── shared-lib/    ← 共享库
│   ├── web-app/       ← 前端项目
│   └── api-server/    ← 后端项目
├── skills/
│   ├── skill-a/
│   └── skill-b/
└── package.json       ← 根配置，管理所有子包
```

### 关键区别

| | Polyrepo（多仓库） | Monorepo（单体仓库） |
|---|---|---|
| **仓库数量** | 每个项目一个 | 所有项目共用一个 |
| **共享代码** | 发布到 npm 再安装 | 直接引用，改完立刻生效 |
| **版本同步** | 各管各的，容易不一致 | 统一管理，强制一致 |
| **工具支持** | 传统方式，简单 | 需要 workspace 工具（npm/yarn/pnpm workspaces） |
| **典型用户** | 小团队、独立项目 | Google、Meta、微软、大部分 AI 工具项目 |

## 为什么重要

你就遇到了一个 monorepo——那个 `verify-shared-package-deps.mjs` 脚本所在的仓库就是一个 monorepo。它的目录结构里同时有 `packages/`（共享包）和 `skills/`（各个技能），全部在一个仓库里管理。

Monorepo 的核心好处：
- **共享代码方便**：`packages/shared-lib` 改了，所有用它的 `skills/*` 立刻能用新版本，不用发布-等待-安装
- **统一版本**：不会出现 "skill-a 用 v1.0、skill-b 用 v2.0" 的混乱
- **一次改多处**：改一个共享包，所有下游自动受影响（也更容易发现谁被改坏了）

Monorepo 的核心代价：
- **需要专门工具**：npm workspaces、pnpm workspaces、Turborepo 等
- **仓库很大**：clone 一次很慢
- **需要纪律**：否则包的依赖关系会乱掉——这就是你要理解的那个验证脚本存在的意义

## 最小例子

```
my-monorepo/
├── package.json          ← 根配置，声明 "workspaces": ["packages/*", "skills/*"]
├── packages/
│   └── utils/
│       └── package.json  ← { "name": "@my/utils", "version": "1.0.0" }
├── skills/
│   └── my-skill/
│       ├── scripts/
│       │   └── package.json  ← { "dependencies": { "@my/utils": "^1.0.0" } }
│       └── skill.md
```

- `skills/my-skill/scripts/package.json` 里写 `"@my/utils": "^1.0.0"` → 正确 ✅
- `skills/my-skill/scripts/package.json` 里写 `"@my/utils": "file:../../packages/utils"` → 错误 ❌（这就是验证脚本要抓的问题）

## 常见误解

- **"Monorepo 就是所有代码放在一个文件夹"** → 不完全对。Monorepo 的关键是有**工作区管理工具**（npm workspaces 等）协调多个包的依赖关系，不是简单扔一起
- **"Monorepo 比多仓库好"** → 不一定。小项目用多仓库更简单。Monorepo 适合包之间有大量共享代码的场景
- **"Monorepo = Monolith（巨石应用）"** → 不一样。Monolith 是一个大应用，代码耦合在一起；Monorepo 是多个独立包放在一个仓库，包之间仍然是解耦的

## 相关资料或证据

- 你正在看的 `verify-shared-package-deps.mjs` 脚本就是 monorepo 的"纪律检查员"
- Google、Meta 都使用 monorepo（Google 的叫 Piper，Meta 的基于 Mercurial）
- [Claude Code](./../../03-agent-architecture/claude-code-实践/Claude Code.md) 本身的仓库也是一个 monorepo

## 相关工具或对象

- [npm Workspace（npm 工作区）](./../依赖与包管理/npm Workspace（npm 工作区）.md)：npm 提供的 monorepo 管理功能
- 语义化版本（Semantic Versioning）：monorepo 里统一版本的格式规范
- [包（package）](./../依赖与包管理/包（package）.md)
- [依赖（dependency）](./../依赖与包管理/依赖（dependency）.md)
- [Git](./Git.md)：monorepo 还是存在 Git 仓库里的

## 我还想继续弄懂的问题

- pnpm workspaces 和 npm workspaces 有什么区别？
- Turborepo、Nx 这些 monorepo 工具解决了什么额外问题？
- 什么情况下应该从 polyrepo 迁移到 monorepo？
