# ai-协作与提示词术语

> 本页是 ai-协作与提示词术语 的速查表，由 94 张术语卡合并而来。每个词条：英文原词 → 中文解释 → 一句话人话解释。

---

## Vibe Coding 术语卡

### 英文原词

Vibe Coding

### 中文解释

"氛围编程"——用自然语言描述你想要什么，让 AI（LLM Agent）生成代码，而不需要自己写每一行代码。核心是"跟着感觉走，告诉 AI 要什么，AI 来写代码"。

### 一句话人话解释

你不需要懂代码语法，只要用大白话说清楚你想做什么，AI 帮你把代码写出来。你更像一个"产品经理 + 测试员"，而不是传统意义上的程序员。

### 这个词常出现在哪里

- AI 编程工具的讨论（[Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md)、Cursor、Copilot、Windsurf 等）
- Reddit 的 r/ClaudeAI、r/ChatGPTCoding 等社区
- 技术博客和 Twitter/X 上关于"AI 会让非程序员也能写软件"的讨论
- 对比"传统编程"（自己写代码）vs "Vibe Coding"（用自然语言指挥 AI 写代码）

### 一个最小例子

**传统编程方式：**
```python
def add(a, b):
    return a + b

print(add(1, 2))
```
你需要在脑子里想清楚"add 函数怎么定义、参数叫什么、返回值怎么写"。

**Vibe Coding 方式：**
> "帮我写一个能算加法的函数，输入两个数字，输出它们的和"

AI 直接生成上面的代码。你不需要知道 `def` 是什么、`return` 怎么写。

### 背景

这个词由 Andrej Karpathy（OpenAI 联合创始人，前 Tesla AI 总监）在 2025 年初推广开来。他在 Twitter/X 上描述了一种新的编程方式：

- 完全向 AI 描述需求
- 用语音或文字给出指令
- 不碰键盘写代码
- 如果报错，把报错信息复制给 AI

他当时说这是"一种全新的编程方式"，并创造了 "Vibe Coding" 这个词。

### Vibe Coding 的局限性

Reddit 上这篇帖子的核心观点就是：**Vibe Coding 容易让人过于依赖 LLM 运行时**。

- 典型 Vibe Coder 倾向：遇到任何问题，都让 LLM 去处理 → 每次都烧 [Token](./../02-ai-concepts/llm-基础/Token.md)
- 更聪明的做法：用 Vibe Coding 的思维**让 LLM 帮你构建确定性工具**，然后工具自己跑，不烧 [Token](./../02-ai-concepts/llm-基础/Token.md)

Vibe Coding 适合**构建阶段**，不太适合**运行阶段**（尤其是重复性任务）。

### 相关词

- [确定性程序与非确定性程序](./../01-basics/编程语言基础/确定性程序与非确定性程序.md): Vibe Coding 的本质是在用非确定性方式生成确定性代码
- [Agent](./../02-ai-concepts/agent-与工具/Agent.md): Vibe Coding 的常见载体是 AI [Agent](./../02-ai-concepts/agent-与工具/Agent.md)
- [Token](./../02-ai-concepts/llm-基础/Token.md): Vibe Coding 烧的是 [Token](./../02-ai-concepts/llm-基础/Token.md)
- [Prompt](./../02-ai-concepts/llm-基础/Prompt.md): Vibe Coding 的核心输入形式
- [Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md): 目前最流行的 Vibe Coding 工具之一

---

## Ultracode 术语卡

### 英文原词

**Ultracode** — [Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md) 中的一种增强模式，由 "ultra"（极致）+ "code" 组成

### 中文解释

Ultracode 是 [Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md) 的**多智能体编排增强模式**。开启后，Claude 不再是一个模型单打独斗，而是自动拆分任务、派发给多个子智能体并行处理，再用对抗性验证确保结论可靠——相当于从"一个人干活"变成"一支团队协作"。

### 一句话人话解释

**Ultracode 就是把一个聪明 AI 变成一个 AI 团队**——一个问题拆成几块，几个 AI 同时查、交叉验证、最后汇总。

### 这个词常出现在哪里

- **[Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md) 会话**：在提示词里加上 `ultracode` 关键词即可触发
- **复杂代码审查**：多个子智能体从不同维度（安全、性能、正确性）并行审查
- **深度调研任务**：派多个智能体从不同角度搜索资料，再交叉验证
- **多文件大规模修改**：用 Workflow 将修改任务分发给独立工作区的子智能体

### Ultracode 的核心机制

| 机制 | 说明 |
|------|------|
| **默认 Workflow** | 遇到非琐碎任务自动拆分为多智能体协作 |
| **并行处理** | 多个子智能体同时从不同角度研究同一个问题 |
| **对抗性验证** | 生成结论后派其他智能体去"反驳"它，不通过的被淘汰 |
| **不限 Token** | 以"最详尽、最正确的答案"为目标，不省成本 |

### 一个最小例子

```
普通模式：
  用户问"审查这个 PR 有没有安全问题"
  → 一个 Claude 读代码、分析、回答

Ultracode 模式：
  用户问"审查这个 PR 有没有安全问题"（含 ultracode 关键词）
  → 派 3 个智能体分别从安全、性能、正确性三个维度审查
  → 再派 2 个智能体交叉验证审查结果
  → 汇总成一个经过验证的审查报告
```

### 和普通模式的区别

| | 普通模式 | Ultracode 模式 |
|------|---------|---------------|
| 工作方式 | 单个模型串行处理 | 多智能体并行协作 |
| 任务拆分 | 需要手动指定 | 自动拆分和编排 |
| 结论验证 | 依赖单个模型的判断 | 对抗性验证（多个角度挑战） |
| Token 消耗 | 按需使用 | 以正确性为目标，不设限 |
| 适用场景 | 日常聊天、简单任务 | 复杂审查、深度调研、大规模修改 |

### 相关词

- [agent teams 术语卡](./ai-与-llm-术语.md) — 多 [Agent](./../02-ai-concepts/agent-与工具/Agent.md) 协作模式，Ultracode 的底层概念
- [Claude Code - Subagent](./../03-agent-architecture/claude-code-实践/Claude Code - Subagent.md) — 子智能体系统，Ultracode 编排的基本单元
- [Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md) — Ultracode 所运行的平台
- [harness 术语卡](./ai-与-llm-术语.md) — AI [Agent](./../02-ai-concepts/agent-与工具/Agent.md) 工作环境设计系统，Ultracode 是其高级应用
- Workflow — 多智能体编排的工作流机制（如 [Claude Code](./../03-agent-architecture/claude-code-实践/Claude Code.md) 的 Workflow 工具）

---

## Effort Level 术语卡

### 英文原词

**Effort Level**（/ˈefərt ˈlevl/）

### 中文解释

Effort Level 是 Claude Code 的**推理强度档位**，控制 Claude "想多深"——档位越高，推理越深入、越慢、消耗的 Token 越多。

简单说：**一个控制 Claude 思考预算的旋钮。**

### 一句话人话解释

> 就像做数学题——填空题不用打草稿（low），但高考试卷最后一道大题你要写满整页草稿纸（max）。Effort Level 就是告诉 Claude"这题给我写到什么程度"。

### 7 个档位一览

| 档位 | 命令 | 适合场景 | 省 Token 程度 |
|------|------|---------|--------------|
| LOW | `/effort low` | 改错别字、重命名组件、快速查定义 | ⭐⭐⭐⭐⭐ 最省 |
| MEDIUM | `/effort med` | 写邮件草稿、翻译、日常问答、头脑风暴 | ⭐⭐⭐⭐ |
| HIGH | `/effort high` | 默认档。内容规划、文档分析、通用推理 | ⭐⭐⭐ |
| XHIGH | `/effort xhigh` | 多文件 debug、架构决策、Agent 任务 | ⭐⭐ |
| MAX | `/effort max` | 跨大规模文档研究、第一性原理推理难题 | ⭐ |
| ULTRACODE | `/effort ultracode` | 大型构建任务（切换到多 Agent 编排模式） | ⭐（时间换彻底性） |
| AUTO | `/effort auto` | 让 Claude 自己决定 | 按任务动态调节 |

### 这个词常出现在哪里

- 在 Claude Code CLI 里以斜杠命令形式使用：`/effort xhigh`
- 在环境变量中设置默认档位：`CLAUDE_CODE_EFFORT_LEVEL=xhigh`
- 在 Skill 文件中引用当前档位：`${CLAUDE_EFFORT}`

### 实用原则

1. **xhigh 是编程任务的甜点**——比 high 深，比 max 省。Anthropic 官方："complex coding and agentic work，先试 xhigh"

2. **max 按需开，用完即关**——默认是 session-only，重启 Claude Code 自动恢复。不要设成全局默认。答错的代价 > token 成本时再开

3. **简单任务不要开 max**——会得到"想太多"的过度 hedge 回答，还得自己筛选有用部分

4. **effort 是行为信号，不是硬限制**——设了 low 但任务本身是难题，Claude 仍会适当深入

5. **Anthropic 工程团队用 high 跑所有任务**——他们认为 high + Opus 比低档 + 小模型更好，虽然贵但少踩坑省时间更多

### 一个最小例子

```bash
## 在当前会话临时切换到 xhigh
/effort xhigh

## 通过环境变量设置全局默认
export CLAUDE_CODE_EFFORT_LEVEL=xhigh

## 恢复默认
/effort auto
```

### 相关词

- [Ultracode 术语卡](./ai-协作与提示词术语.md): UltraCode 不只是 effort 档位，还是多 Agent 编排模式
- [Token](./../02-ai-concepts/llm-基础/Token.md): Effort 高低直接影响 Token 消耗
- [Claude Code - 命令速查](./../03-agent-architecture/claude-code-实践/Claude Code - 命令速查.md): 查看所有斜杠命令

---

## 第一性原理（First Principles）术语卡

### 英文原词

**First Principles** — 第一性原理，也叫"第一原理"

### 中文解释

**"从第一性原理出发"是一个神级 [Prompt](./../02-ai-concepts/llm-基础/Prompt.md) 技巧**——在你向 AI 提问的末尾加上这句话，它会强制 AI 跳过类比推理（"别人怎么做的我就怎么做"），回到问题的最基本事实重新推导。

### 一句话人话

> 不要让 AI 抄作业。逼它从"1+1=2"开始自己想。

### 为什么这么强

AI 默认做的是**类比推理**——在训练数据里找到几万个类似的方案，给你一个"看起来差不多"的。这很快，但跳过了最关键的一步：**这个问题真的应该这么解吗？**

"从第一性原理出发"这七个字，强行打断类比推理，逼 AI 回到本质。

### 最小用法

```
你平时怎么说就怎么说，最后加一句"从第一性原理出发"。

❌ 普通: "帮我修一下这个 BUG"
✅ 加一句: "帮我修一下这个 BUG，从第一性原理出发"
```

### 实战例子

作者 某 AI 资讯网站 项目的一次真实事故：OpenAI 新闻抓取断了三天。

**不加第一性原理**：AI 找到断掉的地方，修好 → 治标

**加第一性原理**：AI 深挖到底层流量路由机制——这是 4 个月前写的代码里的隐患，只是恰好被这次"修好"暴露了 → 治本

> 一个是缝缝补补的破船，一个是从底层重构的安心。

### 原理：为什么一句话就能改变 AI 的行为

| 推理方式 | AI 怎么做 | 结果 |
|---------|----------|------|
| **类比推理**（默认） | 训练数据里找相似方案 → 复制模式 | 快、能用，但可能没抓到本质 |
| **第一性原理** | 忽略已有方案 → 从基本事实重新推导 | 慢、费 Token，但能找到更好的解法 |

这个道理亚里士多德两千多年前就说了。马斯克把它用在 SpaceX：所有人说火箭发射要几个亿，他从原材料成本开始算——铝合金、碳纤维、航空燃料加起来才多少钱？最后发射成本降了 90%。

### 什么时候用

| 场景 | 效果 |
|------|------|
| 修 BUG | 找到根因而非表面症状 |
| 设计架构 | 不被"别人都这么设计"绑架 |
| 写方案 | 剥掉所有假设，质问核心逻辑 |
| 做决策 | 想清楚自己到底要什么 |

### 新手先记住

> 不需要装 Skill，不需要写 System Prompt。在需要的时候，Prompt 末尾加一句"从第一性原理出发"就够了。

### 和相关概念

- [对抗式审查（Adversarial Review）术语卡](./ai-协作与提示词术语.md) — 一个管生成，一个管验证，构成完整闭环
- [Vibe Coding 术语卡](./ai-协作与提示词术语.md) — 这两个技巧在 Vibe Coding 中最实用
- [Ultracode 术语卡](./ai-协作与提示词术语.md) — 对抗式审查常配合多 [Agent](./../02-ai-concepts/agent-与工具/Agent.md) 并发使用
- [Prompt](./../02-ai-concepts/llm-基础/Prompt.md) — 第一性原理是一种 [Prompt](./../02-ai-concepts/llm-基础/Prompt.md) 技巧

### 来源

- 微博 @数字生命卡兹克《分享2个Vibe Coding必备的超实用Prompt》

---

## 对抗式审查（Adversarial Review）术语卡

### 英文原词

**Adversarial Review** — 对抗式审查 / 对抗性审查

### 中文解释

**对抗式审查是一种验证技巧**——让 AI 站在"敌人"的角度，用各种极端、恶意的数据和方法来攻击你的代码/系统，找出你自己永远想不到的漏洞。

### 一句话人话

> 你永远需要一个站在对面的力量，告诉你"你可能是错的"。

### 最小用法

```
用 Claude Code 时：
"开启 Ultracode，对刚才开发的功能进行对抗式审查。"

更通用的 Prompt：
"假设你是一个恶意用户，想办法搞崩我刚才写的代码。"
```

### 实战例子：两个你永远想不到的 BUG

#### OOM 死循环

AI 从"恶意用户提交 50MB HTML"的角度审查 → 发现：
```
后台 worker 处理超大任务 → 内存爆了 → 被系统杀掉
→ 自动重试 → 又爆 → 又被杀 → 无限循环
```
如果不是对抗式审查，这个缺口会一直潜伏到真实用户触发。

#### 未来时间污染

AI 问："如果有一篇文章的发布时间是明天怎么办？" → 发现：
```
某信源发布时间戳是未来时间（时区错误）
→ 排在信息流最前面
→ 进入飞书推送、RSS 订阅、日报头版
→ 一篇"来自未来的文章"污染整个系统
```
这种 BUG 自己写代码时根本不会想到。

### 为什么有效

| 普通测试 | 对抗式审查 |
|---------|-----------|
| 验证"正常情况能用吗" | 验证"极端情况会坏吗" |
| AI 按你的思路走 | AI 主动找你的思路盲点 |
| 只能找到你预期内的 BUG | 能找到你完全没想到的 BUG |

### 最佳实践：多 Agent 并发

作者推荐**开多个 Agent 同时审查**：

```
Claude Code: "开启 Ultracode 进行对抗式审查"
Codex: "开启多 Agent 帮我进行对抗性审查"
```

多个 Agent 从不同角度攻击同一段代码，覆盖面远超单个 Agent。

### 和第一性原理的关系

```
第一性原理 → 管生成（从底层原理出发设计方案、找 BUG 根因）
对抗式审查 → 管验证（从攻击者角度找出遗漏的漏洞）

两者结合 = 完整闭环
先让 AI 用第一性原理写出好方案
再让 AI 用对抗式审查找出所有漏洞
```

### 适用范围

**远超代码**：

| 领域 | 用法 |
|------|------|
| 写代码 | 找 OOM、时区、注入、并发等隐蔽 BUG |
| 写文章 | 从逻辑漏洞、事实准确性、论证力度挑毛病 |
| 商业方案 | 剥掉假设，质问核心逻辑是否成立 |
| 人生决策 | 让 AI 专门找你的思维盲点和下意识回避的风险 |

### 新手先记住

> 写完代码 ≠ 能用。每次开发完，至少跑一轮对抗式审查。多开几个 Agent 更好。

### 和相关概念

- [第一性原理（First Principles）术语卡](./ai-协作与提示词术语.md) — 一个管生成，一个管验证
- [Vibe Coding 术语卡](./ai-协作与提示词术语.md) — 对抗式审查弥补 Vibe Coding 漏洞多的问题
- [Ultracode 术语卡](./ai-协作与提示词术语.md) — 对抗式审查常配合多 [Agent](./../02-ai-concepts/agent-与工具/Agent.md) 并发
- [Claude Code loop vs goal](./../06-comparisons/Claude Code loop vs goal.md) — 定期用 `/goal` 做全局性对抗式审查
- [代码模式：自动知识沉淀 Hook 系统](./../04-code-patterns/代码模式：自动知识沉淀 Hook 系统.md) — Hook 系统里的评分引擎也是一种"对抗式"检查

### 来源

- 微博 @数字生命卡兹克《分享2个Vibe Coding必备的超实用Prompt》

---

## SOP 术语卡

### 英文原词

**SOP** — **S**tandard **O**perating **P**rocedure（标准操作流程）

### 中文解释

SOP 是把"怎么做一件事"写成固定的步骤清单，让任何人照着做都能得到一样的结果。它把经验变成文档，不靠人记、不靠口传。

### 一句话人话解释

**SOP 就是做事的菜谱**——第一步洗菜、第二步切菜、第三步下锅，谁来炒都是这个味。

### 这个词常出现在哪里

- **公司新人入职**：开账号 → 配电脑 → 拉群 → 发指南（入职 SOP）
- **技术运维**：服务器故障的标准排查和恢复流程
- **代码项目**：代码提交流程、发布流程、代码审查流程
- **AI [Agent](./../02-ai-concepts/agent-与工具/Agent.md) 工作环境**：这个知识库的 AGENTS.md 就是一种 SOP——规定了目录结构、写作规则、工作流
- **质量管理**：ISO 认证要求企业有书面 SOP

### 一个最小例子

```
## 发布 SOP
1. 在 main 分支上打 tag（v1.2.0）
2. 等待 CI 跑完所有测试
3. 检查变更日志是否更新
4. 执行部署命令：npm run deploy
5. 验证线上环境正常
6. 在群里通知团队"v1.2.0 已发布"
```

### 为什么重要

| 没有 SOP | 有 SOP |
|----------|--------|
| 每次靠脑子想 | 照清单执行 |
| 换人就乱套 | 换人无缝衔接 |
| 容易漏步骤 | 步骤明确不遗漏 |
| 质量忽高忽低 | 结果稳定一致 |

### SOP 的相关说法

| 说法 | 含义 | 和 SOP 的关系 |
|------|------|-------------|
| **Checklist**（检查清单） | 只列关键检查点 | SOP 的简化版 |
| **Runbook**（操作手册） | 偏技术运维的具体操作 | 一种特定领域的 SOP |
| **Playbook**（战术手册） | 偏应对突发情况的流程 | 面向"出事了怎么办"的 SOP |
| **AGENTS.md / CLAUDE.md** | AI [Agent](./../02-ai-concepts/agent-与工具/Agent.md) 的操作说明书 | AI 开发场景下的 SOP |

### 相关词

- Workflow — 工作流，SOP 描述的就是一个工作流
- [convention 术语卡](./编程基础术语.md) — 约定/惯例，比 SOP 更宽松的团队共识
- [harness 术语卡](./ai-与-llm-术语.md) — AI [Agent](./../02-ai-concepts/agent-与工具/Agent.md) 工作环境，其中的指令层就是 SOP 的一种实现
