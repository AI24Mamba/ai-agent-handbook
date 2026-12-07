---
type: entity
status: active
created: 2026-06-13
updated: 2026-06-13
source_count: 0
tags:
  - claude-code
  - design-sync
  - design-system
  - mcp
  - claude-design
---

# Claude Code - Design Sync

## 这是什么

`/design-sync` 是一套让 **[Claude Code](./Claude Code.md) 与 design 设计系统项目保持同步**的工具链。核心组件是 **DesignSync MCP 工具**——它允许你在 [Claude Code](./Claude Code.md) 中直接读取、写入和管理 claude.ai 上的设计系统项目。

> ⚠️ **注意**：`/design-sync` 不是一个内置的斜杠命令，而是一个通过 Skills + MCP 实现的能力集合。在本知识库环境中，它通过 DesignSync MCP 工具提供。

## 它解决什么问题

当你在 [Claude Code](./Claude Code.md) 中开发 UI 组件时，通常会遇到这些问题：

| 问题 | 表现 |
|------|------|
| **设计系统漂移** | 代码里的组件和 [Claude Design](./../../07-tools/Claude Design.md) 里的规范不一致 |
| **手动复制费力** | 从 [Claude Design](./../../07-tools/Claude Design.md) 复制 token/组件到代码，容易出错 |
| **团队不同步** | 设计改了，代码不知道；代码改了，设计不知道 |
| **组件库维护难** | 本地组件库更新了，还要手动去 Claude Design 更新 |

`/design-sync` 的核心价值就是：**增量式、双向同步**——一次同步一个组件，而不是整体替换，避免冲突。

## 核心用法

### DesignSync MCP 工具（本环境直接可用）

| 方法 | 作用 |
|------|------|
| `list_projects` | 列出所有可写设计系统项目 |
| `get_project` | 查看项目元数据（类型、权限） |
| `list_files` | 读取项目文件结构 |
| `get_file` | 读取远程文件内容（≤256 KiB） |
| `create_project` | 创建新的设计系统项目 |
| `finalize_plan` | 锁定待写入/删除的文件路径，生成 planId |
| `write_files` | 按 planId 写入文件到设计系统（每个 plan 最多 256 个文件） |
| `delete_files` | 按 planId 删除设计系统中的文件 |

### 典型工作流

1. **本地开发组件**：在 [Claude Code](./Claude Code.md) 中编写/修改 UI 组件
2. **读取远端状态**：用 `list_files` + `get_file` 查看 [Claude Design](./../../07-tools/Claude Design.md) 上的当前规范
3. **规划同步**：用 `finalize_plan` 锁定要同步的文件路径
4. **执行同步**：用 `write_files` / `delete_files` 推送变更
5. **验证一致性**：重复上述步骤，增量式逐个组件对齐

### 预览卡片管理

设计系统项目中的预览卡片通过 HTML 文件首行的 `<!-- @dsCard group="..." -->` 注释自动注册。删除文件即自动取消注册——无需手动管理。

## 新手先记住什么

- `/design-sync` 不是内置命令，它是 **DesignSync MCP 工具** 的能力入口
- 同步策略是**增量式**：一次一个组件，不是整体替换——避免冲突
- 需要登录 **Anthropic 账户**才能访问 claude.ai/design 项目
- 配合 [Claude Code - 命令速查](./Claude Code - 命令速查.md) 中的 `/mcp` 命令管理 MCP 连接

## 相关概念

- [Claude Code - 命令速查](./Claude Code - 命令速查.md) — `/design-sync` 命令速查
- [Claude Code - 架构体系](./Claude Code - 架构体系.md) — MCP 在架构中的位置
- [Claude Design](./../../07-tools/Claude Design.md) — claude.ai 的设计工具（需新建页面）
- MCP（Model Context Protocol） — MCP 协议基础概念

## 相关来源

- [Claude Design 帮助中心 - 设置设计系统](https://support.claude.com/en/articles/14604397-set-up-your-design-system-in-claude-design)

## 我还没搞懂的点

- `@dsCard` 注释的具体语法和预览卡片渲染机制
- 设计系统项目的权限模型（团队 vs 个人）
- 如何与 Figma 等第三方设计工具联动
