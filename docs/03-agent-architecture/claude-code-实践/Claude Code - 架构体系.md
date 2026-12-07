---
type: entity
status: active
created: 2026-05-25
updated: 2026-05-25
source_count: 4
tags:
  - entity
  - tool
  - agent
  - architecture
---

# Claude Code - 架构体系

> [Claude Code](./Claude Code.md) 的表现，由围绕模型搭建的"工具生态"决定，而不只是模型本身。——Anthropic

## Harness 架构（7 个扩展点）

从高到低排列优先级：

1. **CLAUDE.md** — 每次会话自动加载的上下文文件。是所有扩展的第一环，最先配置。根目录放全局约定（如"始终用中文回复"），子目录放局部规范。**保持精简**是关键，别把什么都塞进去。

2. **Hooks** — 在关键节点触发的脚本。两种核心用法：
   - `stop hook`：会话结束时反思发生了什么，并建议更新 CLAUDE.md（实现"自愈循环"）
   - `start hook`：动态加载团队特定上下文

   格式检查、代码风格验证这类事情交给 hook 做，比让 Claude"记住规则"更可靠。

3. **Skills** — 按需加载的专项能力包。不是每个任务都需要全部知识：
   - 安全审查 skill 只在做漏洞评估时加载
   - 文档更新 skill 只在代码变更后触发
   - 可绑定到特定路径——支付服务的部署 skill 只在那个目录下自动激活

4. **Plugins** — 把 skills + hooks + MCP 配置打包成可安装的包。解决"好配置只在小圈子里流传"的问题。新工程师第一天装上插件，就能获得老手一样的上下文和能力。

5. **LSP 集成** — 让 Claude 获得 IDE 级别的代码导航能力。没有 LSP 时，Claude 靠文本匹配可能找到错误的同名函数（比如多个 `main()`）。有了 LSP，"查找所有引用"直接返回指向同一个符号的引用，而不是几千条字符串匹配结果。C/C++ 等语言尤其值得优先投入。

6. **MCP Servers** — 连接内部工具、数据源和 API。成熟团队会把结构化搜索暴露成 Claude 可直接调用的工具。比如"查询用户订单"变成一个 MCP tool，Claude 直接调用而不是去读数据库建表语句。

7. **Subagents** — 运行在独立上下文窗口里的专属助手，有自己的 system prompt、工具权限和模型配置。拆分"探索"和"编辑"，主对话不被中间数据污染。详见 [Claude Code - Subagent](./Claude Code - Subagent.md)。其隔离机制基于 [工作树（worktree）](./../../01-basics/git-版本控制/工作树（worktree）.md) 实现。

## "Thin Harness, Fat Skills" 架构

YC 掌门人 Garry Tan 提出的 AI 开发模式：**瘦脚手架，胖技能**。

### 核心理念

AI 模型坐在中心，周围用一个精简的脚手架（harness）来管理它，真正的能力放在可复用的技能文件里。

### Skill files 是什么

可复用的 markdown 文档，编码的是**流程**，不是内容。同一个技能文件指向不同的领域，就能产生完全不同的输出。

对比：
- **错误的做法**：每次都写一段长 prompt 描述你要做什么
- **正确做法**：把流程写成 skill file，每次只引用它

### 实战案例

Garry Tan 把自己的 CLAUDE.md 从 **20,000 行缩减到 200 行**，用的就是"指针"而不是文档本身——让 skill 文件各自负责自己的领域。

> 每个重复任务都应该变成技能文件，而不是重复的提示词。如果你问 AI 同一个问题两次，你就已经在输了。

### 生产力差距

用 AI（有架构）和用标准聊天工具的人，用的是同一个模型，但生产力差距是 **10x 到 100x**。因为模型能力是基础，真正的护城河是周围的架构——自愈循环、内存架构、反蒸馏机制，这些是多年工程判断的积累。

## 浏览器自动化 Skills

[Claude Code](./Claude Code.md) 支持通过 Browserbase 等平台扩展浏览器自动化能力：

- **browser** — 远程浏览器会话，内置反爬 stealth、自动过 CAPTCHA、住宅代理
- **site-debugger** — 自动化脚本跑不通时，分析 bot 检测、选择器失效、时序、auth 问题
- **browser-trace** — 记录完整 CDP 协议 trace（截图+DOM dump），按页面切分成可搜索的桶
- **safe-browser** — 域名白名单，让 agent 只在指定网站活动
- **cookie-sync** — 把本地 Chrome cookies 同步到远程浏览器，直接用你的登录态
- **ui-test** — AI 对抗式 UI 测试，分析 git diff 决定测什么

## 相关页面

- [Claude Code](./Claude Code.md)
- [Claude Code - Subagent](./Claude Code - Subagent.md)
- [Claude Code - 命令速查](./Claude Code - 命令速查.md)
- [Claude Code - 实战技巧](./Claude Code - 实战技巧.md)

## 相关来源

- claude-code-large-codebases-best-practices
- thin-harness-fat-skills-garry-tan
- browserbase-12-skills
