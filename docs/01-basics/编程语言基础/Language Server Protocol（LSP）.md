---
type: concept
status: active
created: 2026-06-04
updated: 2026-06-04
source_count: 0
tags:
  - 基础概念
  - 开发工具
  - 编辑器
---

# Language Server Protocol（LSP）

## 一句话解释

**语言服务器**是一个独立的"代码理解专家"，**LSP** 是编辑器和这个专家对话的标准规则——有了它，你不用换编辑器，就能获得各种编程语言的智能提示和错误检查。

## 痛点：LSP 出现之前的问题

在没有 LSP（2016 年之前）的时代，每个代码编辑器都要为每种编程语言单独重写一遍"代码智能"功能：

| 编辑器 \ 语言 | Python | TypeScript | Go | Rust |
|:---:|:---:|:---:|:---:|:---:|
| **VS Code** | 写一套 | 写一套 | 写一套 | 写一套 |
| **Vim** | 再写一套 | 再写一套 | 再写一套 | 再写一套 |
| **Sublime** | 又写一套 | 又写一套 | 又写一套 | 又写一套 |

结果是：
- **重复劳动** — N 种语言 × M 种编辑器，工作量爆炸
- **不同步** — 语言出了新语法，每个编辑器各自跟进，体验参差不齐
- **入门门槛高** — 想给编辑器加一个新语言支持，需要深入了解那个编辑器的内部架构

## LSP 的核心思路：分离"界面"和"智能"

LSP（Language Server Protocol）由微软在 2016 年提出，核心想法是：

```
┌─ 编辑器（界面层） ──────────────────┐
│                                      │
│  • 显示代码文本                      │
│  • 展示错误波浪线                    │
│  • 弹出自动补全菜单                  │
│  • 接收你的键盘输入                  │
│                                      │
└──────────────┬───────────────────────┘
               │  通过 LSP 协议通信
               │  （JSON-RPC 格式的消息）
               │
┌──────────────▼───────────────────────┐
│  语言服务器（智能层）                  │
│                                      │
│  • 解析代码，构建语法树              │
│  • 检查语法错误                      │
│  • 分析类型是否匹配                  │
│  • 查找定义、查找引用                │
│  • 给出重命名建议                    │
│                                      │
│  每种语言一个专用服务器：             │
│  Python → Pyright / Pylance          │
│  TypeScript → tsserver               │
│  Rust → rust-analyzer                │
│  Liquid → liquid-lsp                 │
└──────────────────────────────────────┘
```

**关键变化**：编辑器只需要实现一次 LSP 客户端，就能对接任意数量的语言服务器。

## 为什么有"很多"语言服务器

因为每种语言的**语法规则、类型系统、解析方式**都不一样：

| 语言 | 流行的语言服务器 | 由谁维护 |
|:---|:---|:---|
| TypeScript / JavaScript | `tsserver` | 微软（官方） |
| Python | `Pyright` 或 `Pylance` | 微软 |
| Rust | `rust-analyzer` | Rust 社区 |
| Go | `gopls` | Go 官方团队 |
| C / C++ | `clangd` | LLVM 社区 |
| Java | `Eclipse JDT LS` | Eclipse 社区 |
| Lua | `lua-language-server` | 社区 |
| **Liquid (Shopify)** | **`liquid-lsp`** | 社区（Panoply） |
| JSON | `json-language-server` | 微软 |
| YAML | `yaml-language-server` | Red Hat |

每个语言服务器就是一个**专门的、独立运行的进程**，编辑器启动时把它在后台跑起来，通过 LSP 协议和它对话。

## 编辑器怎么知道用哪个服务器？

通常通过**扩展/插件**来配置。例如在 [VS Code](./../../07-tools/VS Code.md) 里：
- 你装一个"[Python](./../../07-tools/Python.md) 扩展"→ 扩展告诉 [VS Code](./../../07-tools/VS Code.md)："[Python](./../../07-tools/Python.md) 文件请启动 Pyright 服务器"
- 你装一个"Liquid 扩展"→ 扩展告诉 [VS Code](./../../07-tools/VS Code.md)：".liquid 文件请启动 liquid-lsp 服务器"

每个文件类型（通过后缀名如 `.py`, `.ts`, `.liquid`）对接到对应的语言服务器。

## Liquid LSP 具体是做什么的？

Liquid LSP 是专门为 **Liquid 模板语言** 服务的语言服务器。Shopify 主题模板（`.liquid` 文件）就使用 Liquid 语言。

它帮你做的事情：

```liquid
{% if product %}                    ← 识别 Liquid 标签语法
  <h1>{{ product.title }}</h1>       ← 识别变量输出语法
{% endif %}                          ← 检查标签是否配对

{% en dif %}                         ← ❌ 报错：拼写错误
```

- **语法高亮** — 区分 HTML、CSS、Liquid 标签
- **错误检查** — 标签没闭合、拼写错误、变量名不对
- **自动补全** — 打 <code v-pre>{{ product.</code> 时弹出可选属性列表
- **跳转定义** — 点一个变量名，跳到它定义的地方

## LSP 支持哪些"智能"功能？

LSP 协议定义了编辑器可以问语言服务器的常见问题，常用的包括：

| 功能 | 用户操作 | LSP 消息名称 |
|:---|:---|:---|
| 错误提示 | 看到红色波浪线 | `textDocument/publishDiagnostics` |
| 自动补全 | 输入代码时弹出建议列表 | `textDocument/completion` |
| 跳转定义 | Ctrl+点击一个函数名 | `textDocument/definition` |
| 查找引用 | 右键"查找所有引用" | `textDocument/references` |
| 悬停提示 | 鼠标悬停在变量上 | `textDocument/hover` |
| 重命名 | F2 重命名变量 | `textDocument/rename` |
| 格式化 | 右键"格式化文档" | `textDocument/formatting` |

编辑器发送这些请求（比如"用户光标在第 10 行第 5 列，请提示补全"），语言服务器返回结果（比如"建议补全：`title`、`price`、`description`"）。

## 最小例子

在 [VS Code](./../../07-tools/VS Code.md) 中打开一个文件时，后台发生的事情：

```
1. 你打开 app.py
2. VS Code 看到 .py 后缀
3. VS Code 启动 Pyright 语言服务器（后台进程）
4. Pyright 读取 app.py，解析语法
5. 发现第 3 行变量名拼错了 → 发消息给 VS Code
6. VS Code 在编辑器中显示红色波浪线
7. 你开始打字 → VS Code 把按键消息转给 Pyright
8. Pyright 返回补全建议 → VS Code 显示弹出菜单
```

整个过程你只在编辑器里操作，语言服务器在后台静默工作。

## 常见误解

- **❌ "语言服务器是一个单独的程序，需要我手动安装"** — 大多数情况下，你装个编辑器扩展，它自动把语言服务器下载并配置好了，你不需要管它。
- **❌ "LSP 只能给 [VS Code](./../../07-tools/VS Code.md) 用"** — 不是，LSP 已经被几乎所有主流编辑器支持：[VS Code](./../../07-tools/VS Code.md)、Vim/Neovim、Emacs、Sublime Text、JetBrains IDEs（虽然它们有自己的方案）、Helix、Zed 等。
- **❌ "LSP 是一个具体的软件"** — LSP 只是一个**协议标准**（一份文档），不是具体的软件。"语言服务器"才是具体的软件实现。
- **❌ "一个语言只能有一个语言服务器"** — 可以有多人写不同的服务器。比如 [Python](./../../07-tools/Python.md) 有 Pyright（微软）、pylsp（开源社区）、pyre（Meta）等多个选择。

## 为什么 Claude Code 也需要 LSP

在 [Claude Code - 架构体系](./../../03-agent-architecture/claude-code-实践/Claude Code - 架构体系.md) 中提到 LSP 集成是因为：AI 工具（如 Claude Code）在没有 LSP 时，查找代码引用靠的是文本搜索（比如搜 `main` 会找出所有叫 `main` 的东西）。有了 LSP，"查找所有引用"能精确找到**指向同一个函数**的引用，避免 AI 找错目标。这对于 C/C++ 等有大量同名函数的语言尤其重要。

## 相关概念

- [API](./../网络与http/API.md) — LSP 也是一种 API 规范，定义了两个程序如何通信
- [JSON](./../数据格式与配置/JSON.md) — LSP 消息使用 [JSON](./../数据格式与配置/JSON.md)-RPC 格式，本质是结构化的 [JSON](./../数据格式与配置/JSON.md) 数据交换
- [Claude Code - 架构体系](./../../03-agent-architecture/claude-code-实践/Claude Code - 架构体系.md) — [Claude Code](./../../03-agent-architecture/claude-code-实践/Claude Code.md) 中 LSP 的用途说明
- Plugin — 编辑器扩展是语言服务器的载体

## 我还想继续弄懂的问题

- LSP 的 [JSON](./../数据格式与配置/JSON.md)-RPC 消息长什么样？能不能看到实际的通信内容？
- AI 代码工具（如 [Claude Code](./../../03-agent-architecture/claude-code-实践/Claude Code.md)、Copilot）如何利用 LSP 获取代码上下文？
- Liquid LSP 能识别 Shopify 的 `product`、`collection` 等内置对象吗？

## 相关来源

- [LSP 官方规范](https://microsoft.github.io/language-server-protocol/) — 微软 LSP 官方文档
- [LSP 概览（微软官方）](https://code.visualstudio.com/api/language-extensions/language-server-extension-guide) — [VS Code](./../../07-tools/VS Code.md) 的 LSP 扩展指南
- [liquid-lsp [GitHub](./../git-版本控制/GitHub.md)](https://github.com/panoply/liquid-language-server) — Liquid 语言服务器开源项目
