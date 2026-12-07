---
type: concept
status: draft
created: 2026-06-11
updated: 2026-06-11
source_count: 0
tags:
  - basics
  - engineering
  - github
---

# GitHub Actions（CI/CD）

## 一句话解释

GitHub Actions 是 GitHub 内置的**自动化任务执行器**——你写好指令，它按你设定的条件自动运行。

## 它到底是什么

[GitHub](./../git-版本控制/GitHub.md) Actions 让你在 [GitHub](./../git-版本控制/GitHub.md) 仓库里配置一些"自动化脚本"（叫 workflow），当特定事件发生时（比如你 push 了代码、有人提了 PR、或者到了预定时间），[GitHub](./../git-版本控制/GitHub.md) 的服务器就会自动执行你写好的步骤。

每个 workflow 是一个 `.yml` 文件（见 [YAML](./../数据格式与配置/YAML.md)），放在仓库的 `.github/workflows/` 目录下。

## 定时任务（schedule）——最常用的触发方式之一

### 基本结构

```yaml
name: 每日检查

on:
  schedule:
    - cron: '0 21 * * *'   # 每天 UTC 21:00

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - run: echo "定时任务执行了"
```

### cron 表达式格式

```
┌──── 分钟 (0-59)
│ ┌── 小时 (0-23)
│ │ ┌── 日 (1-31)
│ │ │ ┌── 月 (1-12)
│ │ │ │ ┌── 星期 (0-6, 0=周日)
* * * * *
```

### 关键要点

| 要点 | 说明 |
|------|------|
| **时区是 UTC** | 定时任务强制使用 UTC，北京时间 = UTC + 8 小时。例如 UTC 21:00 = 北京时间次日 05:00 |
| **最短间隔 5 分钟** | `*/5 * * * *` 是最小单位，不能更频繁 |
| **可能延迟** | 定时任务是"尽力而为"（best-effort），负载高时可能延迟几分钟 |
| **只对默认分支有效** | 修改 workflow 文件后必须合并到 `main`/`master` 分支，定时任务才会生效 |
| **不活跃仓库会暂停** | 仓库 60 天无任何活动，[GitHub](./../git-版本控制/GitHub.md) 会自动暂停定时任务；恢复活动后自动恢复 |

### 常用 cron 模式速查

| 期望时间 | UTC cron | 北京时间对应 |
|---------|----------|------------|
| 每小时 | `0 * * * *` | 每小时整点 |
| 每天早 8 点 | `0 0 * * *` | 每天 08:00 |
| 每晚 8 点 | `0 12 * * *` | 每天 20:00 |
| 每周一凌晨 | `0 16 * * 0` | 周一 00:00 |
| 每 30 分钟 | `*/30 * * * *` | — |
| 工作日早 9 点 | `0 1 * * 1-5` | 周一至周五 09:00 |

### 实用组合：定时 + 手动触发

```yaml
on:
  schedule:
    - cron: '0 21 * * *'
  workflow_dispatch:    # 可以在 GitHub UI 上手动点击 "Run workflow"
```

加上 `workflow_dispatch` 后，你随时可以去 GitHub 仓库的 Actions 页面手动触发测试，不用等定时时间。

## 定时任务之外的常见触发事件

GitHub Actions 不只是做定时任务，常见的触发方式还有：

- `push` — 推送代码时触发（最常用）
- `pull_request` — 有人提 PR 时触发
- `workflow_dispatch` — 手动点按钮触发
- `issue` — 提 issue 时触发
- `release` — 发布新版本时触发

## 为什么重要

- **自动化一切重复操作**：比如每天自动抓数据、每周自动跑测试、每次 push 自动部署
- **CI/CD 的标准载体**：持续集成/持续部署（Continuous Integration / Continuous Deployment）——代码变了就自动检查、自动上线
- **与 [GitHub](./../git-版本控制/GitHub.md) 深度绑定**：不需要额外注册账号或配置服务器
- **免费额度够个人用**：公开仓库完全免费，私有仓库每月有 2000 分钟免费额度

## 最小例子

```yaml
# .github/workflows/hello.yml
name: 打招呼

on:
  schedule:
    - cron: '0 1 * * 1-5'   # 工作日北京时间 9 点
  workflow_dispatch:         # 也支持手动触发

jobs:
  say-hello:
    runs-on: ubuntu-latest
    steps:
      - name: 说你好
        run: echo "早上好！今天是 $(date)"
```

## Secrets 管理（API Key 和密码的安全使用）

### 为什么需要 Secrets

很多 workflow 需要调用第三方 API（如 AI 模型、公众号接口、云服务），这些都需要 API Key 或其他凭据。**绝对不能把这些值直接写到 [YAML](./../数据格式与配置/YAML.md) 文件里**——因为 [YAML](./../数据格式与配置/YAML.md) 是提交到 Git 仓库的，会被所有人看到。

### 基本用法：<code v-pre>${{ secrets.XXX }}</code>

[GitHub](./../git-版本控制/GitHub.md) 提供了一个叫 **Secrets** 的机制，让你把敏感信息存储在仓库的设置页面，然后在 workflow 中通过 <code v-pre>${{ secrets.XXX }}</code> 引用。

```yaml
name: 带 API 的工作流

on: [workflow_dispatch]

jobs:
  my-job:
    runs-on: ubuntu-latest
    env:                         # ← 从 secrets 取值，设为环境变量
      DEEPSEEK_API_KEY: ${{ secrets.DEEPSEEK_API_KEY }}
      WECHAT_APP_ID: ${{ secrets.WECHAT_APP_ID }}
    steps:
      - name: 调用 AI 接口
        run: curl -H "Authorization: Bearer $DEEPSEEK_API_KEY" ...
```

### 配置 Secrets 的步骤

```
GitHub 仓库主页 → Settings → Secrets and variables → Actions → New repository secret
```

每个 Secret 需要填写：
- **Name**：变量名（如 `DEEPSEEK_API_KEY`），在 workflow 中通过 <code v-pre>${{ secrets.NAME }}</code> 引用
- **Value**：实际的值（如 `sk-xxxxx`）

### 应该放在 Secrets 的内容

所有**不应该出现在公开代码**中的敏感信息都应该走 Secrets：

| 类型 | 例子 | 写入 [YAML](./../数据格式与配置/YAML.md) 的风险 |
|------|------|-----------------|
| API Key | `DEEPSEEK_API_KEY`, `OPENAI_API_KEY` | 别人可以用你的 Key 调用接口，产生费用 |
| 应用 ID | `WECHAT_APP_ID`, `CLIENT_ID` | 可能导致账户被滥用 |
| 密钥 | `WECHAT_APP_SECRET`, `JWT_SECRET` | 可伪造身份或签名 |
| 令牌 | `GITHUB_TOKEN`, `ACCESS_TOKEN` | 可以直接操作你的账号 |

### 可选值：提供默认参数

对于非强制要求的参数，可以在 workflow 中提供默认值，这样用户可以选择性配置：

```yaml
env:
  TEXT_MODEL: ${{ secrets.TEXT_MODEL || 'deepseek-chat' }}
  # 如果用户没有设置 TEXT_MODEL secret，就使用 'deepseek-chat' 作为默认值
```

### 完整例子：8 个 Secrets 配置（来自真实项目）

下面的例子来自一个实际的自动发布 workflow，它调用了 DeepSeek（文本生成）、DashScope（图片生成）和微信 API（草稿箱发布）：

```yaml
name: Weekly Pipeline

on:
  schedule:
    - cron: '0 14 * * 5'       # 每周五 22:00 CST
  workflow_dispatch:

jobs:
  weekly-pipeline:
    runs-on: ubuntu-latest
    env:
      DEEPSEEK_API_KEY: ${{ secrets.DEEPSEEK_API_KEY }}
      TEXT_API_BASE_URL: ${{ secrets.TEXT_API_BASE_URL }}
      TEXT_MODEL: ${{ secrets.TEXT_MODEL }}
      IMAGE_PROVIDER: ${{ secrets.IMAGE_PROVIDER }}
      DASHSCOPE_API_KEY: ${{ secrets.DASHSCOPE_API_KEY }}
      DASHSCOPE_IMAGE_MODEL: ${{ secrets.DASHSCOPE_IMAGE_MODEL }}
      WECHAT_APP_ID: ${{ secrets.WECHAT_APP_ID }}
      WECHAT_APP_SECRET: ${{ secrets.WECHAT_APP_SECRET }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - name: Install dependencies
        run: npm ci
      - name: Run pipeline
        run: npm run weekly
```

### 注意事项

- **Secret 值在日志中会被自动遮盖**：[GitHub](./../git-版本控制/GitHub.md) Actions 会在日志输出中把 Secret 值替换成 `***`，防止意外泄露
- **Secret 不属于环境变量**：<code v-pre>${{ secrets.XXX }}</code> 是 [GitHub](./../git-版本控制/GitHub.md) Actions 的专用语法，不是操作系统的环境变量
- **需要在仓库设置中手动添加**：Secrets 不会自动从本地 `.env` 文件同步到 [GitHub](./../git-版本控制/GitHub.md)
- **Secret 修改后需要重新运行**：改完 Secret 后，下一次 workflow 运行才会使用新值

### 常见错误

- 把 API Key 直接写在 [YAML](./../数据格式与配置/YAML.md) 里（如 `DEEPSEEK_API_KEY: sk-xxxx`）——这是最危险的做法
- 忘记设置 Secret 就开始运行——workflow 会在用到该变量时报错
- <code v-pre>${{ secrets.XXX }}</code> 和 <code v-pre>${{ env.XXX }}</code> 混淆——`secrets` 从仓库设置中取值，`env` 从环境变量中取值
- 把 Secret 用在 `run` 命令的字符串插值中——尽量用环境变量传递

## 常见误解

- ~~[GitHub](./../git-版本控制/GitHub.md) Actions 需要单独付费~~：公开仓库免费，私有仓库有免费额度
- ~~定时任务是精确到秒的~~：它是 best-effort 调度，可能延迟几分钟
- ~~在任意分支改 workflow 都会触发定时~~：定时任务只在**默认分支**生效，开发分支的修改必须合并到默认分支
- ~~时区可以配置~~：cron 强制 UTC，不支持改时区，只能自己换算

## 相关资料或证据

- [Git Hooks vs Webhooks vs GitHub Actions](./../../06-comparisons/Git Hooks vs Webhooks vs GitHub Actions.md) — 三个"自动跑"的完整对比
- [GitHub](./../git-版本控制/GitHub.md) Actions 是 [GitHub](./../git-版本控制/GitHub.md) 平台提供的自动化服务
- [YAML](./../数据格式与配置/YAML.md) 格式用于编写 workflow 配置文件
- CI/CD 是 [GitHub](./../git-版本控制/GitHub.md) Actions 的主要使用场景

## 相关来源

- [GitHub Actions 官方文档 — 定时任务事件](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#schedule)

## 我还想继续弄懂的问题

- [x] 怎么在 workflow 里安全使用 API key 和密码（secrets）？ → ✅ 已解答，见上方「Secrets 管理」章节
- [GitHub](./../git-版本控制/GitHub.md) Actions 的 Job 和 Step 有什么区别？
- 怎么用 [GitHub](./../git-版本控制/GitHub.md) Actions 做自动部署？（CD 流程）
- [GitHub](./../git-版本控制/GitHub.md) Actions 和 Jenkins、GitLab CI 等其他 CI/CD 工具比有什么不同？
