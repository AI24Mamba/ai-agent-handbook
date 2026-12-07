---
type: entity
status: active
created: 2026-05-25
updated: 2026-06-14
source_count: 2
tags:
  - entity
  - tool
  - agent
  - tips
---

# Claude Code - 实战技巧

## 让大型代码库更易导航

### 1. CLAUDE.md 分层管理

根目录只放关键指引（全局约定），子目录补充局部规范。别把什么都塞进一个文件。

**例子：**
```
项目根目录/CLAUDE.md     → "本项目用 React 18，统一用函数组件"
src/api/CLAUDE.md        → "API 层用 axios，错误统一返回 { code, message }"
src/components/CLAUDE.md → "UI 组件用 shadcn/ui，禁止自行实现弹窗"
```

### 2. 在子目录里初始化

Claude Code 不要总在 repo 根目录启动。在子目录里初始化，让 Claude 聚焦到真正相关的范围，而不是整个 monorepo。

### 3. 用 .ignore 文件排除噪音

排除生成文件、构建产物（`node_modules/`, `dist/`, `build/`）、第三方代码。减少 Claude 需要扫描的内容量。

### 4. 目录索引

没有清晰目录结构时，在根目录放一个 markdown 文件做"目录索引"：

```markdown
# 项目结构
- src/api/       → 后端接口层
- src/components/→ UI 组件
- src/hooks/     → 自定义 Hooks
- src/utils/     → 工具函数
- tests/         → 测试文件
```

## 定期维护配置

模型迭代会让旧的 CLAUDE.md 规则**失效甚至起反效果**。比如"每次重构只改单文件"这条规则，可能是为旧模型的局限性写的，对新模型反而是约束。

**建议**：每 3-6 个月做一次配置审查，大版本模型发布后也值得专门回顾一次。

具体检查：
- 哪些规则已经不需要了？
- 哪些 skill file 可以用新模型的能力替代？
- 有没有新的最佳实践需要加入？

## 后台任务系统（`&` + `/tasks`）

### 核心技巧：用 `&` 让命令后台运行

在 [Claude Code](./Claude Code.md) 中，给任何 bash 命令末尾加上 `&`，它就会**在后台运行**——你不需要干等，可以继续和 Claude 聊天，任务完成时 Claude 会自动通知你。

```bash
# ❌ 这样会阻塞——你只能盯着进度条看
npm test

# ✅ 这样在后台跑——你可以继续问问题
npm test &
```

### `/tasks` — 查看所有飞行中的任务

输入 `/tasks` 可以看到当前正在运行的所有后台任务。Claude 还能**在任务运行中读取输出**，如果发现失败可以自动响应处理。

### 重要：任务队列统一管理

后台 bash 命令和 Subagent 使用**同一个任务队列**，都在 `/tasks` 里可见：

```
/tasks
├── npm test &          ← 你手动后台的任务
├── subagent:审查代码   ← Subagent 自动创建的
└── subagent:优化图片   ← 另一个 Subagent
```

### 什么时候用

| 场景 | 建议 |
|------|------|
| 测试跑 10 分钟 | 后台跑，你继续编码 |
| 构建大型项目 | 后台跑，你写下一个功能 |
| 部署到服务器 | 后台跑，你准备 release notes |
| Subagent 并行审查 | 自动走任务队列，不用手动加 `&` |

### 一句话记住

> 在 [Claude Code](./Claude Code.md) 里，`&` = "跑你的，我继续聊"；`/tasks` = "看看都在干嘛"。

## GitHub 集成与 PR 自动审查

> ⚠️ 当前阶段（2026-06）你大概率还用不上，但先知道流程，以后需要时直接来查。

### 两步配置

#### 第一步：本地执行（在你自己电脑的终端里）

```bash
# 在你的项目目录里启动 Claude Code
cd your-project
claude

# 在 Claude Code 会话中输入
/install-github-app
```

执行后会发生什么？

```
你在本地终端输入 /install-github-app
    ↓
Claude Code 给你一个 GitHub 授权链接（或自动弹浏览器）
    ↓
你在浏览器里点"Install & Authorize"
    ↓
GitHub 上装好了 Claude Code GitHub App
```

#### 第二步：授权（在浏览器里）

点授权时，[GitHub](./../../01-basics/git-版本控制/GitHub.md) 会问：
- **装到哪个账号？** 你的个人账号 or 组织
- **给哪些仓库权限？** 所有仓库 or 选几个
- **Claude 能做什么？** 读代码、写评论、查看 PR

选好后点确认，配置完成。

### 怎么触发审查（远程发生）

以后在任何被授权的仓库的 PR 里，写评论：

```
@Claude Code Please review this PR
```

注意是在 **GitHub 网页上 PR 的评论区**写，不是在你自己终端里。

[Claude Code](./Claude Code.md) 的云端服务就会：
1. 收到 GitHub App 转发来的通知
2. 去读取 PR 的代码改动
3. 审查代码
4. 在 PR 评论区留下审查意见

### 远程还是本地？一张表说清

| 步骤 | 在哪里做 | 谁在做 |
|------|---------|-------|
| 装 App | 本地终端执行命令 | 你的电脑 + 浏览器 |
| 授权仓库权限 | GitHub 网页 | 你手动点确认 |
| @ Claude 触发审查 | GitHub PR 评论区 | 你写评论 |
| 实际审查代码 | Claude Code 云端 | 远程服务器跑 |
| 审查结果写回 PR | GitHub PR 评论区 | 云端自动评论 |

所以最准确的描述是：

> **本地装桥 → 远程触发 → 云端干活 → GitHub 出结果**

### 你现阶段需要的替代方案

如果你现在就想审查代码（还不需要远程 PR 自动审查），用这个就够了：

```bash
# 在 Claude Code 里审查当前改动
/code-review

# 更强的：审查完自动修
code-review --fix
```

这些都是**本地**完成的，不需要任何 GitHub 配置。

### 什么时候才需要装这个

| 场景 | 建议 |
|------|------|
| 你一个人写项目 | 不需要，`/code-review` 够了 |
| 有队友提 PR，你想自动把关 | 可以考虑装 |
| 开源项目 PR 很多 | 强烈推荐——省大量人工审查时间 |
| CI/CD 流水线完善 | 配合用：CI 跑测试，Claude 审代码 |

这是初学者最容易绕晕的地方——把这三者串起来看就清楚了：

```
Skills ──── 定义"审查规则"（看什么、怎么看、输出什么格式）
                ↑
Hooks ───── 定义"本地触发时机"（commit 后、对话结束时……）
                ↑
GitHub App ── 把"远程事件"（PR 被 @）转成 Claude Code 能处理的事件
```

**用人话说**：

- **Skills**：写好了审查规则，好比一本"检查手册"
- **Hooks**：让手册能在本地事件（比如提交代码后）自动生效
- **[GitHub](./../../01-basics/git-版本控制/GitHub.md) App**：把手册的生效范围扩展到 **[GitHub](./../../01-basics/git-版本控制/GitHub.md) 远程**——有人在 PR 里 @ Claude，它也能按手册去干活

三者合起来就是 Powerup 第 7 关说的「Automate your workflow」的完整画面：

> **自动化工作流 = 触发条件 + 行为规则 + 通道打通**

### 4. 什么时候用

| 场景 | 值不值得装 |
|------|-----------|
| 一个人写小项目 | 暂时不需要，手动 /code-review 就行 |
| 团队合作，有人提 PR | 装上很香——自动审查第一个把关 |
| 开源项目 | 强烈推荐——PR 多，自动审查省大量时间 |
| CI/CD 流程完善 | 可配合 CI 一起用，CI 跑测试，Claude 审代码 |

## 组织层面

Anthropic 观察到的推广规律：

### DRI 模型（Directly Responsible Individual）

推广最顺的组织，在大规模上线前就有专人先把工具链搭好。工程师第一次用就是顺手的体验，采用率才会扩散。

最低配置：**一个 DRI**（直接负责人），负责：
- [Claude Code](./Claude Code.md) 全局配置
- settings.json 规范
- 插件市场的选择和维护
- CLAUDE.md 规范的制定和审查

### 为什么需要 DRI

底层自发采用会产生热情，但没有人来汇总和推广什么是有效的，知识会停留在小圈子里，采用率就会停滞。

### 新工程师上手路径

1. 第一天装上团队统一 plugin → 获得老手一样的上下文和能力
2. 进入有 CLAUDE.md 的项目目录 → 自动加载项目约定
3. 遇到特定任务自动触发对应 skill → 不需要问人

## 相关页面

- [Claude Code](./Claude Code.md)
- [Claude Code - 架构体系](./Claude Code - 架构体系.md)
- [Claude Code - 命令速查](./Claude Code - 命令速查.md)

## 相关来源

- claude-code-large-codebases-best-practices
- thin-harness-fat-skills-garry-tan
