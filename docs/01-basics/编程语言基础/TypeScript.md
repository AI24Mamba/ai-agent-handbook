---
type: concept
status: active
created: 2026-05-24
updated: 2026-05-24
source_count: 0
tags:
  - basics
  - language
---

# TypeScript

## 一句话解释

TypeScript 是微软开发的一种编程语言，本质上是"**带类型的 JavaScript**"。

`.ts` 文件就是 TypeScript 源码文件。

## 它到底是什么

JavaScript 是网页和 Node.js 的通用语言，但因为它没有类型系统，大型项目容易出错（比如把数字当字符串用，直到运行时报错才发现）。

TypeScript 在 JavaScript 的基础上加了**类型注解**，让你可以声明变量、函数参数、返回值应该是什么类型。写代码时就能发现许多潜在错误，而不是等到运行时。

TypeScript **不能直接在浏览器或 Node.js 里运行**——它需要先**编译（转译）成 JavaScript**：

```
.ts 文件 → tsc 编译器 → .js 文件 → 运行
```

现代开发工具（VS Code、ts-node、Deno、Bun）通常自动处理这个过程，所以开发者写 `.ts` 但感觉和写 `.js` 差不多流畅。

## 为什么重要

- **[VS Code](./../../07-tools/VS Code.md) 本身**就是用 TypeScript 写的
- **[VS Code](./../../07-tools/VS Code.md) 扩展（技能插件）** 绝大多数用 TypeScript 开发
- 很多 AI/LLM 工具链（如 LangChain.js、Vercel AI SDK）也提供 TypeScript SDK
- 类型系统让代码更可维护，团队协作时尤其有用

## 最小例子

```typescript
// .ts 文件：加了类型注解
function greet(name: string): string {
    return `Hello, ${name}!`;
}

greet(42);  // ❌ 编译时报错：number 不能赋值给 string 参数
```

对比纯 JavaScript（.js 文件）：

```javascript
// .js 文件：没有类型检查
function greet(name) {
    return `Hello, ${name}!`;
}

greet(42);  // ✅ 运行时不报错，但结果可能是 bug
```

## 实际工作流：.ts 到底是怎么变成能跑的代码的

你在教程里看到的可能是 `tsc 编译 → .js 文件`，但真实项目里通常有更完整的流程：

### 工作流 1：传统项目（编译后再跑）

```
写代码 → tsc 编译 → node 运行
                       ↓
                  生成 .js / .mjs 文件
```

```bash
# 1. 装 TypeScript
npm install -g typescript

# 2. 初始化配置
tsc --init          # 生成 tsconfig.json

# 3. 写代码 → src/index.ts
# 4. 编译
tsc                 # 生成 dist/index.js（或 .mjs）

# 5. 运行编译后的 JS
node dist/index.js
```

### 工作流 2：用 tsx 直接跑（最常用，开发时）

**不用先编译，直接跑 `.ts` 文件**：

```bash
# 装 tsx（TypeScript Execute，基于 esbuild，极快）
npm install -g tsx

# 直接跑 .ts 文件，不需要先 tsc
tsx src/index.ts

# 开发时热重载
tsx watch src/index.ts
```

`tsx` 在背后做了：**读取 .ts → 去掉类型 → 转成 JS → 交给 Node.js 跑**。整个过程对开发者透明，感觉就像 Node.js 原生支持 TS 一样。

### 工作流 3：Bun / Deno 原生跑 TS（新式）

```bash
# Bun（装好后直接跑 .ts）
bun run src/index.ts

# Deno（原生支持 TS 和 .mjs）
deno run src/index.ts
```

Bun 和 Deno 内置了 TypeScript 支持，不需要 tsc 或 tsx。

### tsconfig.json 关键配置（控制输出是 .js 还是 .mjs）

```json
{
  "compilerOptions": {
    "module": "esnext",        // 输出用 ES Module（import）语法
    "moduleResolution": "node", // 按 Node.js 方式找模块
    "outDir": "./dist",        // 编译产物放 dist/
    "target": "es2022"         // 输出 JS 版本
  },
  "include": ["src"]
}
```

关键选择：

| 配置 | 输出扩展名 | 说明 |
|------|-----------|------|
| `"module": "esnext"` + `.mjs` 设置 | `.mjs` | 输出 ES Module |
| `"module": "commonjs"` | `.js` | 输出 CommonJS（老式） |
| `"module": "esnext"` + 不设 `.mjs` | `.js` | 但内容用 `import/export`，需 `package.json` 配 `"type": "module"` |

### 一个最小的完整例子

项目结构：
```
my-project/
├── package.json       # 项目配置
├── tsconfig.json      # TS 编译器配置
└── src/
    └── index.ts       # 源码
```

```json
// package.json
{
  "type": "module",           ← 关键：告诉 Node.js 用 ESM
  "scripts": {
    "dev": "tsx src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  }
}
```

```json
// tsconfig.json
{
  "compilerOptions": {
    "module": "esnext",
    "outDir": "./dist",
    "strict": true
  }
}
```

```typescript
// src/index.ts
import { readFileSync } from 'fs';

function greet(name: string): string {
  return `Hello, ${name}!`;
}

console.log(greet('World'));
```

然后：
```bash
# 开发时直接跑（不用编译）
tsx src/index.ts

# 上线前编译
tsc                    # 生成 dist/index.js
node dist/index.js     # 跑编译后的 JS
```

### 总结三个角色

| 工具 | 角色 | 什么时候用 |
|------|------|-----------|
| `tsc` | TypeScript 官方编译器 | 构建上线 |
| `tsx` | 开发时直接跑 .ts（推荐） | 日常开发 |
| `ts-node` | 早期方案，现在很少用了 | 历史项目 |

## 常见误解

- TypeScript 不是另一种语言——它本质上是 JavaScript + 类型，学会 JS 就能写 TS
- 不是说 AI 开发"必须"学 TypeScript——[Python](./../../07-tools/Python.md) 才是 AI 主力语言——但在前端工具链和 [VS Code](./../../07-tools/VS Code.md) 生态里很常见
- `.tsx` 是 TypeScript + JSX（React 语法），和 `.ts` 类似但不完全相同

## 相关工具或对象

- [VS Code](./../../07-tools/VS Code.md)
- [命令行（command line）](./../命令行与文件系统/命令行（command line）.md)
- [JSON](./../数据格式与配置/JSON.md)
- [mjs 术语卡](./../../08-glossary/工程与工具术语.md) — TypeScript 可以编译输出 .mjs 文件
- [TypeScript vs mjs](./../../06-comparisons/TypeScript vs mjs.md) — 菜鸟视角的深度对比，彻底搞清 .ts 和 .mjs 的关系

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- TypeScript 的 `tsconfig.json` 里那些配置项都是什么意思？
