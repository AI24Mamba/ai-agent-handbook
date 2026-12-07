---
type: concept
status: active
created: 2026-06-14
updated: 2026-06-14
source_count: 0
tags:
  - basics
  - engineering
  - devops
---

# CI/CD 工具

## 一句话解释

**CI/CD 工具**是帮你自动跑"代码检查 → 测试 → 构建 → 部署"这一套流程的平台，代码一推送它就自动干活。

## 它到底是什么

CI/CD 是 **Continuous Integration / Continuous Deployment**（持续集成 / 持续部署）的缩写。

想象这个场景：

```
你改了代码 → push 到 GitHub
  ↓
CI/CD 工具自动开始：
  1. 拉取你的最新代码
  2. 安装依赖
  3. 跑测试（单元测试、lint 检查等）
  4. 构建（编译、打包）
  5. 如果前面都通过 → 自动部署到服务器
  ↓
你醒来一看：代码已经上线了 ✅
```

**没有 CI/CD 的时候**，这些步骤全部手动做——容易漏、容易错、浪费时间。**有了 CI/CD**，机器帮你盯着，每次 push 都自动跑一遍。

## 常见的 CI/CD 工具

| 工具 | 谁做的 | 特点 |
|------|--------|------|
| **[GitHub Actions（CI_CD）](./GitHub Actions（CI_CD）.md)** | [GitHub](./../git-版本控制/GitHub.md) | 和 [GitHub](./../git-版本控制/GitHub.md) 仓库深度绑定，配置简单，公开仓库免费 |
| **GitLab CI** | GitLab | 和 GitLab 平台集成，内置容器注册表 |
| **Jenkins** | 开源社区 | 最老牌的 CI/CD 工具，插件丰富但配置复杂 |
| **CircleCI** | CircleCI 公司 | 速度快，配置灵活，支持本地调试 |
| **Travis CI** | Travis CI 公司 | 早期很流行，现在用得少了 |
| **Vercel / Netlify** | 各公司 | 前端项目专属，push 即部署（更偏 CD） |

## 为什么重要

- **防止人犯错**：自动跑测试，代码合并前就知道有没有问题
- **加速上线**：改完代码自动部署，不用手动操作服务器
- **标准化流程**：每个成员 push 的代码都走同一套检查，质量有底线
- **解放注意力**：你只管写代码，部署的事交给工具

## 最小例子（用 [GitHub](./../git-版本控制/GitHub.md) Actions）

```yaml
# .github/workflows/test.yml
name: 自动测试

on: [push]    # 每次 push 触发

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm test        # 自动跑测试
```

把上面这个文件放在 [GitHub](./../git-版本控制/GitHub.md) 仓库里，以后每次 push 代码，[GitHub](./../git-版本控制/GitHub.md) 都会自动拉取代码、装依赖、跑测试。

## 两个核心概念拆开看

### CI（持续集成）
- **什么时候做**：每次你 push 代码、提 PR 的时候
- **做什么**：自动拉代码 → 跑测试 → 检查代码质量
- **目的**：尽早发现问题，不让坏代码混进主分支

### CD（持续部署）
- **什么时候做**：CI 通过之后（通常是合并到主分支后）
- **做什么**：自动构建 → 部署到服务器
- **目的**：代码写好了就自动上线，不需要手动操作

有些地方 CD 也指 **Continuous Delivery**（持续交付）——构建完等着手动点一下部署，而不是直接部署到生产环境。

## 常见误解

- ~~CI/CD 是一个工具的名字~~：CI/CD 是一套流程理念，有很多工具帮你实现它
- ~~CI/CD 只有大公司才用~~：个人项目也能用，[GitHub](./../git-版本控制/GitHub.md) Actions 公开仓库免费
- ~~CI/CD = 部署工具~~：部署只是 CD 部分，CI 部分（自动测试）同样重要
- ~~必须自己搭服务器跑 CI/CD~~：[GitHub](./../git-版本控制/GitHub.md) Actions、CircleCI 等都是云服务，注册就能用
- ~~cron 是 CI/CD 的一部分~~：cron 只是定时触发的工具，CI/CD 工具用它做定时任务，但 CI/CD 远不止定时

## 相关页面

- [GitHub Actions（CI_CD）](./GitHub Actions（CI_CD）.md) — 最常用的 CI/CD 工具详解
- [cron 术语卡](./../../08-glossary/工程与工具术语.md) — CI/CD 工具做定时任务时用的语法
- [GitHub](./../git-版本控制/GitHub.md) — CI/CD 运行的平台
- [部署（deployment）](./部署（deployment）.md) — CD 阶段做的事情
- 测试（test） — CI 阶段做的事情
