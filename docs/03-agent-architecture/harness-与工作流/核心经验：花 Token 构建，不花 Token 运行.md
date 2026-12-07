---
type: synthesis
status: active
created: 2026-06-16
updated: 2026-06-16
source_count: 1
source_files:
  - "Clippings/After 10 years as an engineer, the thing I'd teach new vibe coders first build tools with Claude Code that cost zero tokens to run.md"
tags:
  - experience
  - principle
  - token-strategy
  - vibe-coding
---
 
# 核心经验：花 Token 构建，不花 Token 运行

## 一句话记住

> **把 [Token](./../../02-ai-concepts/llm-基础/Token.md) 当成"建筑费"，别当成"房租"。一次性盖好房子，以后住进去不花钱。**

## 这条经验怎么来的

Reddit 上一个十年经验工程师写了篇帖子，专门给"Vibe Coder"（用自然语言指挥 AI 写代码的人）讲了一条最容易被忽略的道理：

当你手里只有一个 LLM，所有问题看起来都该用 LLM 解决。但很多问题其实**不需要每次都烧 Token**——你只需要**烧一次 Token 让 LLM 帮你建一个工具**，以后那个工具自己跑就行。

## 核心判断：这个问题该用 LLM 跑，还是用脚本跑？

拿到任何一个任务，先过这三问：

```
① 这个任务我会重复做吗？
   └─ 是 → 继续往下判断
   └─ 否 → 偶尔做一次，直接用 LLM 没问题

② 这个任务的输入和输出是固定的格式吗？
   └─ 是 → 写个确定性脚本
   └─ 否 → 需要模糊判断，用 LLM

③ 我能不能说清楚"什么算正确、什么算错误"？
   └─ 能 → 可以写测试，那就写脚本
   └─ 不能 → 需要人工判断或用 LLM
```

**简单说：能写测试的就写脚本，需要"感觉"的才用 LLM。**

## 记住一个对比

| | 每次都让 LLM 做 | 让 LLM 建一个脚本 |
|---|---|---|
| **比喻** | 每天花钱打车 | 花钱买辆车，以后自己开 |
| **第一次成本** | 低（描述需求即可） | 中等（让 LLM 写代码） |
| **以后每次成本** | 每次都烧 Token | **零 Token** |
| **可靠性** | 每次结果可能不同 | 每次结果一样 |
| **出错时** | 难以复现 | 有日志和报错信息 |
| **网站改版时** | LLM 自动适应 | 脚本坏了，把报错给 LLM 修 |

## 我自己的行动清单

以后让 Claude Code 做事时，养成这个习惯：

1. **开工前先想一秒**：这个任务我会做第二次吗？
2. **如果是重复任务**：别直接让它做，先让它**写个脚本**
3. **脚本写好了**：存到项目里，配上说明
4. **脚本坏了**：把报错信息喂给 Claude Code，让它修
5. **脚本稳定了**：加进 [Skills 或自定义命令](./../claude-code-实践/Claude Code - 命令速查.md)，随时调用

## 一个真实例子（来自帖子的评论区）

有个人需要定期把邮件转成 Markdown 给 Claude 分析。两种做法：

**❌ 每次烧 [Token](./../../02-ai-concepts/llm-基础/Token.md) 的做法：**
```
每次 → 让 Claude 读邮件 → Claude 转 Markdown → Claude 分析 → 烧大量 Token
```

**✅ 一次性构建的做法：**
```
第一次 → 让 Claude 写一个邮件转 Markdown 的脚本
以后 → 把邮件拖进文件夹 → Hazel 自动调脚本转换 → 转换后的 Markdown 给 Claude 分析
       ↑ 整个过程只有最后"分析"这一步烧 Token，其他步骤零成本
```

## 这件事为什么越来越重要

帖子指出：从 2026 年 6 月 15 日开始，Claude Agent SDK 的调用走独立的月度配额，**不和普通订阅共享**。这意味着"每次都用 LLM 跑"的成本会越来越明显，"建一次免费跑"的优势会越来越大。

## 不是所有情况都适合

确定性脚本也有缺点，要心里有数：

- 网站改版 → 爬虫脚本可能坏掉 → 修就是了（把报错给 LLM）
- 需求变化 → 脚本要改 → 让 LLM 改
- 太复杂的模糊判断 → 老老实实用 LLM

**关键不在"选确定性还是非确定性"，而在"知道什么时候该选哪个"。**

## 相关页面

- [确定性程序与非确定性程序](./../../01-basics/编程语言基础/确定性程序与非确定性程序.md): 这条经验的底层概念解释
- [Vibe Coding 术语卡](./../../08-glossary/ai-协作与提示词术语.md): 为什么 Vibe Coder 更容易掉进"每次烧 [Token](./../../02-ai-concepts/llm-基础/Token.md)"的坑
- [Token](./../../02-ai-concepts/llm-基础/Token.md): [Token](./../../02-ai-concepts/llm-基础/Token.md) 到底是什么，为什么值得省
- [Selenium](./../../07-tools/Selenium.md): 确定性浏览器自动化的代表工具
- [Claude Code](./../claude-code-实践/Claude Code.md): 你用来"盖房子"的工具
