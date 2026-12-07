---
type: concept
status: draft
created: 2026-06-12
updated: 2026-06-12
source_count: 1
tags:
  - basics
  - engineering
  - nodejs
  - cli
---

# 命令行参数（CLI arguments）

## 一句话解释

命令行参数是你在终端运行程序时，跟在命令后面附加的**额外指令**——告诉程序"这次要怎么做"。

## 它到底是什么

当你运行一个程序时，有时候需要告诉它一些额外的信息。比如：

```bash
# 程序名    参数
node app.js --help
#       ↑    ↑
#       这就是命令行参数
```

程序收到这些参数后，可以根据你的指示改变行为。

### 常见形式

命令行参数通常有两种形式：

| 形式 | 写法 | 例子 | 说明 |
|------|------|------|------|
| **标志（flag）** | `--xxx` 或 `-x` | `--help`, `-v` | 表示"开/关"某个功能 |
| **键值对** | `--key=value` | `--port=3000` | 给某个选项指定值 |
| **位置参数** | 直接写值 | `npm install axios` | 按顺序位置传递 |

### 真实例子

你每天都在用命令行参数：

```bash
# git 命令
git commit -m "修复了一个bug"     # -m 后面跟的是提交信息参数
git log --oneline                 # --oneline 是"只显示一行"的标志

# npm 命令
npm install axios --save          # --save 是"保存到依赖列表"的标志

# 本 session 中的例子
node weekly_pipeline.mjs --skip-publish    # 跳过发布步骤
node weekly_pipeline.mjs --check           # 只检查权限，不执行完整流程
```

## 为什么重要

- **灵活控制程序行为**：同一个程序可以通过不同参数做不同的事，不需要改代码
- **自动化友好**：脚本和 CI/CD 工具可以通过参数精确控制程序行为
- **所有命令行工具都离不开它**：理解参数结构 = 能看懂任何工具的文档

## 最小例子

### 在 Node.js 中读取参数

Node.js 把命令行参数存在 `process.argv` 数组里：

```javascript
// app.js
console.log(process.argv);
```

```bash
node app.js --name=VINO --verbose
```

输出：

```
[
  '/usr/local/bin/node',      # argv[0]: Node.js 程序本身
  '/Users/me/app.js',         # argv[1]: 当前脚本路径
  '--name=VINO',              # argv[2]: 第一个参数
  '--verbose'                 # argv[3]: 第二个参数
]
```

### 手动解析参数的简单写法

很多项目在参数不多的时候，直接用 `Set` 来检查标志是否存在：

```javascript
// 获取所有命令行参数（去掉前两个固定元素）
const args = new Set(process.argv.slice(2));

// 检查某个标志是否存在
const skipPublish = args.has("--skip-publish");
const checkOnly = args.has("--check");

// 根据参数决定行为
if (checkOnly) {
  console.log("只检查权限，不发布");
  process.exit(0);
}

if (skipPublish) {
  console.log("跳过发布步骤");
}
```

> 这是 session `ses_14ed` 中真实使用的模式，来自 `weekly_pipeline.mjs`：
> ```javascript
> const args = new Set(process.argv.slice(2));
> const skipPublish = args.has("--skip-publish");
> const checkOnly = args.has("--check");
> ```

### 复杂参数用库解析

当参数增多（需要处理 `--key=value` 或 `-x` 缩写形式），可以用专门的库：

```bash
npm install commander
```

```javascript
import { Command } from 'commander';

const program = new Command();
program
  .option('-p, --port <number>', '端口号', '3000')
  .option('-v, --verbose', '详细输出')
  .option('--skip-publish', '跳过发布');

program.parse();
const options = program.opts();
// options.port → '3000'
// options.verbose → true/false
```

## 参数命名惯例

| 惯例 | 例子 | 说明 |
|------|------|------|
| 短标志用单个横线 | `-h`, `-v`, `-p` | 一个字母，常用于常用选项 |
| 长标志用双横线 | `--help`, `--version`, `--port` | 全单词，更清晰 |
| 布尔值用标志 | `--verbose` | 存在 = true，不存在 = false |
| 值用等号或空格 | `--port=3000` 或 `--port 3000` | 两种写法都常见 |
| `--no-xxx` 表示否定 | `--no-color` | 表示"不启用" |

## 常见误解

- ~~`process.argv` 第一个参数是 `--xxx`~~：不，前两个固定是 Node 路径和脚本路径，真正的参数从 `argv[2]` 开始
- ~~所有程序都用同样的规则解析参数~~：不同语言和不同库的解析规则不完全一样，但基本惯例是通用的
- ~~参数顺序不重要~~：位置参数顺序重要（如 `cp 源文件 目标文件`），标志参数（`--xxx`）顺序通常不重要
- ~~`--xxx=value` 和 `--xxx value` 完全一样~~：在大多数库中结果一样，但某些极端情况下可能有微妙差异

## 相关资料或证据

- [Node.js](./../../07-tools/Node.js.md) — Node.js 运行时
- [GitHub Actions（CI_CD）](./../部署与运行/GitHub Actions（CI_CD）.md) — CI/CD 环境通过参数控制程序行为
- [npm ci 与 package-lock.json](./../依赖与包管理/npm ci 与 package-lock.json.md) — `npm ci` 本身就是一个常用的命令行参数组合

## 相关来源

- [Node.js 官方文档：process.argv](https://nodejs.org/docs/latest/api/process.html#processargv)
- 本知识库 session `ses_14ed`：`weekly_pipeline.mjs` 中的 `--skip-publish` 和 `--check` 参数实现

## 我还想继续弄懂的问题

- 命令行参数和配置文件（如 `.env`）分别应该管什么？
- 用 `process.argv` 手动解析和用 `commander` 等库有什么区别？
- npm scripts（`package.json` 中的 `scripts` 字段）是怎么传递参数的？
