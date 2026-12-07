---
type: concept
status: draft
created: 2026-06-12
updated: 2026-06-12
source_count: 1
tags:
  - basics
  - engineering
  - architecture
---

# Pipeline（流水线）

## 一句话解释

Pipeline（流水线）是一种编程模式：把一项大任务拆成多个**按顺序执行的小步骤**，每个步骤的输出是下一步的输入。

## 它到底是什么

想象一个工厂的**流水线作业**：

```
原材料 → 清洗 → 切割 → 组装 → 包装 → 成品
```

编程中的 pipeline 是一样的概念：数据从起点流入，经过一系列处理步骤（每个步骤叫一个 **stage** 或 **step**），最终产出结果。

### 本 session 中的真实例子

以下是一个内容自动化 pipeline，包含 6 个阶段：

```
原始网页 → 抓取内容 → AI 评分筛选 → AI 生成大纲 → AI 写全文 → 配图 → 发布到微信
```

每个阶段的代码写在单独的模块中，由主程序（orchestrator）串起来：

```javascript
// 伪代码：pipeline 的调用顺序
async function main() {
  // Stage 1: 抓取
  const files = await fetchSources();     // 从网页抓取原始内容
  
  // Stage 2: 评分
  const candidates = scoreContent(files); // 按相关度、新鲜度评分
  
  // Stage 3: 生成大纲
  const outline = await generateOutline(candidates);  // AI 生成大纲
  
  // Stage 4: 写文章
  const article = await generateArticle(outline);     // AI 根据大纲写全文
  
  // Stage 5: 配图
  const images = await generateImages(article);       // AI 生成配图
  
  // Stage 6: 发布
  await publish(article, images);                     // 发布到微信
}
```

## 为什么重要

- **把复杂问题变简单**：每个阶段只关心一件事，降低思考和调试难度
- **可复用**：每个阶段可以单独测试、单独修改、甚至单独复用
- **可插拔**：替换某个阶段（比如把"AI 生成图片"从 DashScope 换成 OpenAI）不影响其他阶段
- **可观测**：可以在每个阶段之后检查输出，知道问题出在哪里
- **无处不在**：这个模式在编程中极其常见——CI/CD、数据管道、Web 中间件、AI 工作流都用它

## 最小例子

### 一个简单的数据处理 pipeline

```javascript
// 定义处理步骤
function step1(raw) {
  return raw.trim().toLowerCase();
}

function step2(cleaned) {
  return cleaned.split(' ').filter(w => w.length > 0);
}

function step3(words) {
  return words.length;
}

// 串起来执行
const result = step3(step2(step1("  Hello   World!  ")));
console.log(result); // 2
```

### 模版方法模式

在实际项目中，pipeline 通常使用数组 + 循环来组织：

```javascript
const pipeline = [
  { name: '抓取',    run: fetchSources },
  { name: '评分',    run: scoreContent },
  { name: '生成大纲', run: generateOutline },
  { name: '写文章',  run: generateArticle },
  { name: '配图',    run: generateImages },
  { name: '发布',    run: publish },
];

async function executePipeline(input) {
  let data = input;
  for (const stage of pipeline) {
    console.log(`执行阶段: ${stage.name}`);
    data = await stage.run(data); // 每个阶段的输出成为下一阶段的输入
  }
  return data;
}
```

## Pipeline 的常见类型

| 类型 | 说明 | 例子 |
|------|------|------|
| **CI/CD Pipeline** | 代码从提交到部署的自动流程 | GitHub Actions: `checkout → install → test → build → deploy` |
| **数据 Pipeline** | 数据从采集到分析的处理流程 | `extract → transform → load (ETL)` |
| **AI Pipeline** | 多步 AI 调用链 | `fetch → score → outline → article → images` |
| **中间件 Pipeline** | HTTP 请求的处理链 | Express.js: `parse → auth → validate → handle → respond` |
| **构建 Pipeline** | 源码到产物的转换流程 | Webpack: `load → transform → bundle → minify → output` |

### CI/CD Pipeline 例子（GitHub Actions）

```yaml
name: CI Pipeline

on: [push]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4          # Stage 1: 检出代码
      - uses: actions/setup-node@v4        # Stage 2: 装 Node.js
      - run: npm ci                         # Stage 3: 装依赖
      - run: npm test                       # Stage 4: 跑测试
      - run: npm run build                  # Stage 5: 构建
```

## 关键概念

### Orchestrator（编排器）

负责控制 pipeline 整体流程的代码。它**不处理具体业务逻辑**，只负责：
1. 决定每个阶段的执行顺序
2. 把上一阶段的输出传给下一阶段
3. 处理错误和异常
4. 记录日志

在 session 的例子中，`weekly_pipeline.mjs` 就是 orchestrator —— 它只有 155 行，全是"调用各模块"的代码，真正的逻辑分布在 `config.mjs`、`fetcher.mjs`、`prompter.mjs` 等模块中。

### Stage（阶段）

pipeline 中的每一个步骤。好的 stage 设计原则：
- **单一职责**：一个 stage 只做一件事
- **清晰的输入输出**：每个 stage 明确知道自己要什么、产出什么
- **可独立测试**：可以单独运行某个 stage 验证其正确性
- **可跳过**：某些情况下可以跳过特定 stage（如 `--skip-publish`）

## 常见误解

- ~~Pipeline 只能顺序执行~~：有些 pipeline 支持并行（同时做多件事），但基础概念是顺序执行
- ~~Pipeline 是 DevOps 才用的东西~~：pipeline 是一种通用编程模式，数据处理、AI 工作流、Web 中间件都在用
- ~~一个 pipeline 的所有阶段都必须成功~~：很多 pipeline 支持条件跳过（如 `--skip-publish`）或错误重试
- ~~Pipeline 长就是好~~：pipeline 的目的是简化复杂流程，不是堆砌步骤

## 相关资料或证据

- [GitHub Actions（CI_CD）](./GitHub Actions（CI_CD）.md) — CI/CD Pipeline 的典型实现
- [命令行参数（CLI arguments）](./../编程语言基础/命令行参数（CLI arguments）.md) — 通过参数控制 pipeline 的某个阶段是否执行
- [npm ci 与 package-lock.json](./../依赖与包管理/npm ci 与 package-lock.json.md) — CI Pipeline 中的依赖安装步骤
- 模块（module） — Pipeline 的每个阶段通常是一个独立模块
- [YAML](./../数据格式与配置/YAML.md) — Pipeline 配置文件的常见格式

## 相关来源

- 本知识库 session `ses_14ed`：`weekly_pipeline.mjs` 和 `scripts/lib/` 模块构成的 6 阶段内容自动化 pipeline

## 我还想继续弄懂的问题

- Pipeline 和 Event Bus（事件总线）有什么区别？什么时候用哪个？
- Pipeline 中的错误处理应该怎么做——某个阶段失败了是整个流程都停，还是跳过继续？
- 怎么测试一个多阶段的 pipeline？
- 什么时候该把 pipeline 拆成多个独立的服务/进程？（微服务架构 vs 单体流水线）
