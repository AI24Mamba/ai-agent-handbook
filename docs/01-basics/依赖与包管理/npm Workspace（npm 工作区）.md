---
type: concept
status: active
created: 2026-06-18
updated: 2026-06-18
source_count: 0
tags:
  - basics
  - engineering
  - npm
  - monorepo
---

# npm Workspace（npm 工作区）

## 一句话解释

npm workspace 是 npm 内置的功能，让你在一个 Git 仓库里管理多个 npm 包，并且这些包可以**互相引用**，就像引用外部包一样。

## 它到底是什么

没 workspace 的时候，一个 npm 包 = 一个独立的文件夹，有自己的 `node_modules`。如果两个本地包想互相引用，只能用 `file:../other-package` 这种相对路径——非常脆弱，换个目录就炸。

有了 workspace：
1. 在根目录 `package.json` 里声明 `"workspaces": ["packages/*", "skills/*"]`
2. npm 会自动把 `packages/` 和 `skills/` 下的所有子包"链接"起来
3. 任何子包都可以直接写 `"@my/shared-lib": "^1.0.0"` 来引用另一个子包，**就像引用 npm 上的公开包一样**

### 工作区 vs 没有工作区

```
没有 workspace（用 file: 协议）：
skills/my-skill/package.json → "utils": "file:../../packages/utils"
                                ↑ 路径硬编码，换个位置就坏

有 workspace：
skills/my-skill/package.json → "utils": "^1.0.0"
                                ↑ 和引用 npm 上的包一样，npm 自动找到本地包
```

## 为什么重要

你正在看的 `verify-shared-package-deps.mjs` 脚本，它的**全部意义**就是为了确保 workspace 被正确使用：
- ✅ 用 `"^1.0.0"` 引用工作区包 → 正确
- ❌ 用 `"file:../../packages/xxx"` → 犯规（脚本会报错）
- ❌ 把工作区包复制到 `vendor/` 目录 → 犯规（脚本会报错）

Workspace 的核心价值：
1. **统一安装**：根目录跑一次 `npm install`，所有子包的依赖都装好
2. **避免重复**：相同的依赖（比如 `react`）只装一份，存在根目录的 `node_modules`，所有子包共享
3. **自动链接**：子包之间互相引用时，npm 自动创建符号链接（symlink），不需要手动配路径
4. **统一版本**：所有子包引用同一个共享包的**同一个版本**，不会出现版本分裂

## 最小例子

### 根目录 `package.json`

```json
{
  "name": "my-monorepo",
  "private": true,
  "workspaces": [
    "packages/*",
    "skills/*/scripts"
  ]
}
```

`"workspaces"` 数组告诉 npm："去这些目录底下找子包"。
- `packages/*` → 匹配 `packages/utils`、`packages/core` 等
- `skills/*/scripts` → 匹配 `skills/my-skill/scripts`、`skills/other-skill/scripts` 等

### 子包引用另一个子包

`skills/my-skill/scripts/package.json`:
```json
{
  "name": "@my/skill-scripts",
  "dependencies": {
    "@my/utils": "^1.0.0"
  }
}
```

这里 `@my/utils` 不是从 npm 下载的——它在同一个 monorepo 的 `packages/utils/` 里。npm workspace 自动找到它并创建符号链接。

### 安装后的目录结构

```
my-monorepo/
├── node_modules/
│   ├── @my/
│   │   ├── utils → ../../packages/utils/    ← 符号链接，指向本地
│   │   └── skill-scripts → ../../skills/my-skill/scripts/
│   ├── react/                                ← 实际安装的外部包（只有一份）
│   └── ...
├── packages/
│   └── utils/
│       ├── package.json  ← { "name": "@my/utils", "version": "1.0.0" }
│       └── index.js
└── skills/
    └── my-skill/
        └── scripts/
            ├── package.json  ← { "dependencies": { "@my/utils": "^1.0.0" } }
            └── index.js
```

## 常见误解

- **"workspace = [VS Code](./../../07-tools/VS Code.md) 的工作区"** → 完全不同的概念。[VS Code](./../../07-tools/VS Code.md) workspace 是编辑器打开的一组文件夹；npm workspace 是 npm 管理多个本地包的功能
- **"workspace = git worktree"** → 也不同。Git worktree 是同一个仓库的多个工作目录；npm workspace 是同一个仓库里多个包的管理方式
- **"声明了 workspaces 就够了"** → 不够。还要确保子包**用对引用方式**（用版本号而不是 `file:` 路径），这就是验证脚本存在的意义

## 相关资料或证据

- npm 官方文档：https://docs.npmjs.com/cli/v10/using-npm/workspaces
- `verify-shared-package-deps.mjs` 脚本就是用来检查 workspace 依赖是否合规的

## 相关工具或对象

- [Monorepo（单体仓库）](./../git-版本控制/Monorepo（单体仓库）.md)：workspace 是实现 monorepo 的工具
- 语义化版本（Semantic Versioning）：workspace 里引用其他包时用的版本格式
- [包（package）](./包（package）.md)
- [依赖（dependency）](./依赖（dependency）.md)
- file: 依赖协议：workspace 出现之前的老办法，现在应该避免
- vendor 目录：另一个应该避免的老办法

## 我还想继续弄懂的问题

- pnpm workspaces 和 npm workspaces 的核心区别是什么？
- 符号链接（symlink）在 Windows 和 Mac/Linux 上的行为有什么不同？
- 如果两个子包依赖了同一个外部包的不同版本，npm workspace 怎么处理？
