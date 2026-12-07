---
type: comparison
status: active
created: 2026-06-15
updated: 2026-06-15
tags:
  - comparison
  - github
  - automation
---

# Git Hooks vs GitHub Webhooks vs GitHub Actions

## 菜鸟视角：它们都是"自动跑"，但完全不是一回事

这三个东西名字长得很像，都是"事件来了自动触发"，但**管的事、在哪跑、归谁管**完全不同。

> 用一个餐厅来理解：
> 
> **Git Hook** = 你作为厨师，在自家厨房定下的"个人习惯"（切完菜洗砧板、出锅前尝一口）
> **GitHub Webhook** = 你给餐厅留了电话："客人多就给我打电话"
> **GitHub Actions** = 餐厅自带的中央厨房自动生产线（炒菜机、洗碗机，全自动）

---

## 一张表看清楚

| | **Git Hook** | **GitHub Webhook** | **GitHub Actions** |
|---|---|---|---|
| **在哪跑** | 🖥️ 你本机 | 🌍 你的服务器 | ☁️ GitHub 服务器 |
| **谁触发** | 你自己的 Git 操作 | [GitHub](./../01-basics/git-版本控制/GitHub.md) 上的事件（任何人） | [GitHub](./../01-basics/git-版本控制/GitHub.md) 上的事件（任何人） |
| **配在哪** | `.git/hooks/` 下的脚本 | GitHub 仓库 → Settings → Webhooks | `.github/workflows/` 下的 YAML |
| **需要什么** | 一个脚本文件 | 一个公网 URL 加你自己的服务器 | **什么都不用**，GitHub 帮你跑 |
| **影响谁** | 只有你本机 | 所有人都触发你的服务器 | 所有人都触发 [GitHub](./../01-basics/git-版本控制/GitHub.md) 的服务器 |
| **能做什么** | 检验 commit 信息、跑代码格式化 | 通知你的服务器发生了什么事 | 直接在 [GitHub](./../01-basics/git-版本控制/GitHub.md) 上跑测试、构建、部署 |
| **适用场景** | 个人开发习惯 | 需要自己控制处理逻辑 | 标准 CI/CD 流程 |

---

## 三个东西的关系：用"外卖 App"理解

想象你开了一家小餐馆，在某外卖平台上线了：

```
你在自己厨房试菜    →    Git Hook（个人习惯）
外卖平台说"有新订单" →    Webhook（通知你）
外卖平台直接帮你炒菜 →    GitHub Actions（全自动）
```

### 🍳 Git Hook = 你在自己厨房的习惯

```bash
# .git/hooks/pre-commit — 每次 commit 前自动检查
echo "检查代码格式..."
npm run lint
if [ $? -ne 0 ]; then
  echo "代码格式不对，拒绝提交！"
  exit 1
fi
```

- **只有你**在本地 commit 时触发
- 别人 push 代码和它无关
- 作用范围：你的本机

### 🧩 你看到的 `.githooks/` 目录是什么

好眼力。有些仓库根目录下有一个 `.githooks/` 文件夹（不是 `.git/hooks/`），这是团队想**共享 hook 脚本**的做法。

**为什么会有这个目录：**

```
.git/          ← 这个目录不会被 Git 追踪（不会 push 到 GitHub）
  hooks/       ← 真正的 Git hooks 在这里，但没法分享给团队

.githooks/     ← 这是一个普通文件夹，可以 push 到 GitHub！
  pre-commit   ← 团队成员都能看到这个脚本
```

**怎么让 `.githooks/` 生效：**

```bash
# 告诉 Git："别去 .git/hooks/ 找了，去 .githooks/ 找"
git config core.hooksPath .githooks
```

之后你 commit 时，Git 执行的是 `.githooks/pre-commit` 而不是 `.git/hooks/pre-commit`。

**这和 [GitHub](./../01-basics/git-版本控制/GitHub.md) Actions 比有什么优劣：**

| | `.githooks/` | GitHub Actions |
|---|---|---|
| 在哪跑 | 每个人本机 | GitHub 服务器 |
| 需要每个人配 | ✅ 需要每人跑一次 `git config` | ❌ 不需要，写 YAML 就行 |
| 能拦住本地 commit | ✅ commit 前直接拒绝 | ❌ 拦不住，代码已经 push 了 |
| 强制力 | ⚠️ 有人不跑 `git config` 就绕过 | ✅ 100% 强制执行 |

所以最佳实践是**两层防线**：
```
.githooks/ → 本地拦住（commit 前检查格式）
GitHub Actions → 远程兜底（push 后跑测试，不通过不让合）
```

### 📲 GitHub Webhook = 外卖平台给你打电话

```
客户下单了
  → 外卖平台打电话给你："有新订单！订单号 123"
  → 你自己决定怎么做（炒菜、打包、配菜）
```

- [GitHub](./../01-basics/git-版本控制/GitHub.md) 通知你："有人 push 了"、"有人提 PR 了"
- 你自己得有一个服务器来接收这个通知
- 通知到了之后**你自己写代码处理**（跑测试、发消息、自动部署）

```bash
# 一个最简单的 Webhook 服务器
node -e "
  require('http').createServer((req, res) => {
    // GitHub 通知你有人 push 了
    // 然后你自己决定做什么
    console.log('有人 push 了！我得干点啥...');
    // 你可以在这里跑测试、发通知...
    res.end('ok');
  }).listen(3000);
"
```

### 🤖 GitHub Actions = 外卖平台自己的中央厨房

```
客户下单了
  → 外卖平台的中央厨房自动启动：
    洗菜 → 切菜 → 炒菜 → 打包 → 出餐
```

- [GitHub](./../01-basics/git-版本控制/GitHub.md) 不只通知你，它**直接在 [GitHub](./../01-basics/git-版本控制/GitHub.md) 服务器上帮你跑任务**
- 你只需要写一个 `.yml` 配置文件，不用自己管服务器
- 最常见的用途：push 代码后自动跑测试、自动部署

```yaml
# .github/workflows/test.yml
name: 自动测试
on: [push]        # 有人 push 代码
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - run: npm ci
      - run: npm test     # GitHub 服务器上自动跑
```

---

## 一个具体场景：三个东西各自怎么用

**场景：为你的代码仓库 加push 代码后自动跑测试**

### 方案 1：用 Git Hook（对自己有效）

```bash
# 在你电脑上：.git/hooks/pre-push
echo "运行测试..."
npm test
```

- ✅ 你 push 前自动跑
- ❌ 同事 push 时不跑
- ❌ 没配这个脚本的人不跑

### 方案 2：用 [GitHub](./../01-basics/git-版本控制/GitHub.md) Webhook（自己管服务器）

```yaml
# 1. 在 GitHub 上注册 Webhook，指向你的服务器
# 2. 你的服务器收到通知后，自己执行测试
```

- ✅ 所有人 push 都触发
- ❌ 需要你自己维护一台服务器
- ❌ 服务器挂了就不跑了

### 方案 3：用 [GitHub](./../01-basics/git-版本控制/GitHub.md) Actions（[GitHub](./../01-basics/git-版本控制/GitHub.md) 全包）

```yaml
# .github/workflows/test.yml — 放在你的仓库里
name: CI
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm test
```

- ✅ 所有人 push 都触发
- ✅ 不需要自己管服务器
- ✅ [GitHub](./../01-basics/git-版本控制/GitHub.md) 上有日志，失败了能看到为什么
- ✅ 公开仓库免费

---

## 实际项目中怎么组合使用

### 最常用的组合：Git Hook + GitHub Actions

```
Git Hook（本地）：
  pre-commit → 检查代码格式，格式不对直接拒绝提交
                （省得给 GitHub 添麻烦）
                
GitHub Actions（远程）：
  on: push → 自动跑测试 + 自动部署
              （不干净的东西想进 main 分支？门都没有）
```

Git Hook 负责**上车前检查**，GitHub Actions 负责**路上和到站后**。两者互补。

### 什么时候还要 Webhook

能直接用 [GitHub](./../01-basics/git-版本控制/GitHub.md) Actions 解决的问题，就**不要用 Webhook**。Webhook 主要用在：

| 场景 | 为什么不用 [GitHub](./../01-basics/git-版本控制/GitHub.md) Actions |
|------|-------------------------|
| 通知**自己的系统**（比如公司内部 OA） | Actions 跑在你的仓库里，没法直接通知你内网系统 |
| 第三方集成（如 Slack 通知、Discord Bot） | 也有 Actions 的第三方插件，不一定非要用 Webhook |
| 你的处理逻辑超出了 Actions 的能力范围 | 比如需要调用公司内部的私有 API |

**实际建议：**
- 80% 的情况用 [GitHub](./../01-basics/git-版本控制/GitHub.md) Actions 就够了
- 剩下 20% 是"需要通知我自己的系统"时才需要 Webhook
- Git Hook 只是个人开发习惯，团队项目不能依赖它

---

## 终极类比：三个"门铃"

```
你家（本机）：
  Git Hook  → 你出门前摸口袋："钥匙带了没？"
              （你管你自己）
              
小区门卫（GitHub 服务器）：
  Actions    → 门卫收到快递直接帮你签收、放门口
              （门卫帮你干了，你不用管）
              
  Webhook   → 门卫打电话给你："你有快递！快回来拿"
              （门卫只通知你，你自己回来处理）
```

## 相关页面

- [Webhook 术语卡](./../08-glossary/http-与-api-术语.md) — 详解 Webhook，含 [GitHub](./../01-basics/git-版本控制/GitHub.md) 注册实战
- [GitHub Actions（CI_CD）](./../01-basics/部署与运行/GitHub Actions（CI_CD）.md) — [GitHub](./../01-basics/git-版本控制/GitHub.md) Actions 完整用法
- [Claude Code Hooks 参考](./../03-agent-architecture/claude-code-实践/Claude Code Hooks 参考.md) — 所有 Hook 的通识概念 + 29 个事件全表
- [CI CD 工具](./../01-basics/部署与运行/CI CD 工具.md) — CI/CD 概念一览
