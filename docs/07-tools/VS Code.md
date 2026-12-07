---
type: entity
status: active
created: 2026-05-24
updated: 2026-05-24
source_count: 0
tags:
  - entity
  - tool
---

# VS Code

## 这是什么

VS Code（Visual Studio Code）是微软开发的**免费代码编辑器**，是目前最流行的开发工具之一。大量 AI 工具链、技能插件都是基于它或围绕它构建的。

## 它解决什么问题

- 提供代码编辑、语法高亮、自动补全
- 内置终端、Git 集成、调试器
- 通过扩展生态支持几乎所有编程语言和 AI 开发框架

## 新手先记住什么

### 运行和调试按钮（Run and Debug）

编辑区左侧的活动栏中有一个"运行和调试"按钮（快捷键 `F5`），用于：

- **运行 (Run)**：直接执行你的代码，看输出结果
- **调试 (Debug)**：运行过程中可以暂停代码、逐行执行、查看变量值，找出 bug 的根源

当你在 VS Code 中打开一个 `.py`、`.js`、`.ts` 等文件后，直接按 `F5`，VS Code 会自动选择对应的解释器/运行时来执行它——这就是"打开文件，可调试和运行"的意思。

### launch.json 是什么

`launch.json` 是 VS Code 的**调试配置文件**，存放在项目根目录的 `.vscode/` 文件夹里。当你需要定制调试行为时（如传命令行参数、设环境变量、选 Python 虚拟环境），就需要创建或编辑它。

最小例子：

```json
{
    "version": "0.2.0",
    "configurations": [
        {
            "name": "Run my script",
            "type": "python",
            "request": "launch",
            "program": "${workspaceFolder}/main.py",
            "args": ["--verbose"]
        }
    ]
}
```

- `program`：要运行的文件
- `args`：传给该文件的命令行参数
- `type`：语言类型（python、node 等）

没有 `launch.json` 时 VS Code 用默认配置也能运行；有 `launch.json` 后你可以精确控制运行方式。

## 在本知识库中的作用

- 你会在 VS Code 中查看和编辑这里的 Markdown 文件
- 很多 AI 开发的"技能/扩展"（skills）是用 [TypeScript](./../01-basics/编程语言基础/TypeScript.md) 写的，需要在 VS Code 中开发调试
- 安装 [Python](./Python.md) 插件、Jupyter 插件后，VS Code 可以直接运行 AI 脚本和笔记本

## 常见误解

- VS Code 不是 IDE（集成开发环境），而是**编辑器**，但装上扩展后功能不输 IDE
- "打开文件，可调试和运行"不需要你写任何配置文件，VS Code 会自动处理简单情况

## 相关概念

- [TypeScript](./../01-basics/编程语言基础/TypeScript.md)
- [Python](./Python.md)
- [API](./../01-basics/网络与http/API.md)
- [JSON](./../01-basics/数据格式与配置/JSON.md)
- [terminal 术语卡](./../08-glossary/编程基础术语.md)
- [plugin 术语卡](./../08-glossary/工程与工具术语.md)

## 相关来源

- 暂无

## 我还没搞懂的点

- launch.json 里的各种配置项（preLaunchTask、env 等）具体怎么用？
