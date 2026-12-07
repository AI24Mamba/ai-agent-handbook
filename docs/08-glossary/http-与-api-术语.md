# http-与-api-术语

> 本页是 http-与-api-术语 的速查表，由 94 张术语卡合并而来。每个词条：英文原词 → 中文解释 → 一句话人话解释。

---

## API 术语卡

### 英文原词

API

### 中文解释

应用程序接口

### 一句话人话解释

一个程序向另一个程序要数据或功能的入口。

### 这个词常出现在哪里

- AI 模型调用
- 第三方服务
- 官方文档

### 一个最小例子

- 用代码调用 [OpenAI API](./../07-tools/OpenAI API.md) 获取回答

### 相关词

- [API](./../01-basics/网络与http/API.md)
- [request 术语卡](./http-与-api-术语.md)
- [response 术语卡](./http-与-api-术语.md)

---

## HTTP 术语卡

### 英文原词

HTTP

### 中文解释

超文本传输协议

### 一句话人话解释

客户端和服务器在网上交流时常用的一套规则。

### 这个词常出现在哪里

- API 文档
- 网络请求教程
- 状态码讨论

### 一个最小例子

- 浏览器访问网页时通常就在用 [HTTP](./../01-basics/网络与http/HTTP.md)

### 相关词

- [HTTP](./../01-basics/网络与http/HTTP.md)
- [request 术语卡](./http-与-api-术语.md)
- [status code 术语卡](./http-与-api-术语.md)

---

## request 术语卡

### 英文原词

request

### 中文解释

请求

### 一句话人话解释

你的程序发给别的服务的一次“我要这个”的消息。

### 这个词常出现在哪里

- API 调用
- [HTTP](./../01-basics/网络与http/HTTP.md) 文档
- 报错日志

### 一个最小例子

- 向模型发送 prompt 就是一种 request

### 相关词

- [请求（request）](./../01-basics/网络与http/请求（request）.md)
- [response 术语卡](./http-与-api-术语.md)
- [HTTP 术语卡](./http-与-api-术语.md)

---

## response 术语卡

### 英文原词

response

### 中文解释

响应

### 一句话人话解释

服务端对请求返回的结果。

### 这个词常出现在哪里

- API 文档
- 网络请求调试
- 日志输出

### 一个最小例子

- 模型 API 返回的 [JSON](./../01-basics/数据格式与配置/JSON.md) 就是 response 内容

### 相关词

- [响应（response）](./../01-basics/网络与http/响应（response）.md)
- [request 术语卡](./http-与-api-术语.md)

---

## status code 术语卡

### 英文原词

status code

### 中文解释

状态码

### 一句话人话解释

服务端用数字告诉你这次请求结果怎么样。

### 这个词常出现在哪里

- API 报错
- [HTTP](./../01-basics/网络与http/HTTP.md) 文档
- 调试输出

### 一个最小例子

- `200` 常表示成功，`404` 常表示没找到

### 相关词

- [状态码（status code）](./../01-basics/网络与http/状态码（status code）.md)
- [HTTP 术语卡](./http-与-api-术语.md)

---

## authentication 术语卡

### 英文原词

authentication

### 中文解释

认证

### 一句话人话解释

系统确认“你是谁”或“你有没有资格访问”的过程。

### 这个词常出现在哪里

- API key
- 登录系统
- 权限报错

### 一个最小例子

- 用 API key 证明你有权限调用接口

### 相关词

- [认证（authentication）](./../01-basics/网络与http/认证（authentication）.md)
- [API 术语卡](./http-与-api-术语.md)

---

## proxy 术语卡

### 英文原词

proxy

### 中文解释

代理

### 一句话人话解释

位于你和目标服务之间，帮你转发请求的一层。

### 这个词常出现在哪里

- 网络配置
- API 转发
- 公司内网环境

### 一个最小例子

- 你的请求先发给 proxy，再由 proxy 发给真正的服务

### 相关词

- [HTTP 术语卡](./http-与-api-术语.md)
- [request 术语卡](./http-与-api-术语.md)

---

## redirect URI 术语卡

### 英文原词

redirect URI

### 中文解释

重定向地址

### 一句话人话解释

认证或登录完成后，系统要把用户带回去的那个地址。

### 这个词常出现在哪里

- OAuth
- 登录回调
- 第三方平台接入

### 一个最小例子

- 登录成功后跳回 `http://localhost:3000/callback`

### 相关词

- [authentication 术语卡](./http-与-api-术语.md)
- [HTTP 术语卡](./http-与-api-术语.md)

---

## curl 术语卡

### 英文原词

**curl** — 读作"kəːl"（科儿），全称 **Client URL**。跟"卷发"那个 curl 同一个词。

### 中文解释

curl 是一个**命令行下的网络请求工具**——你在终端敲一行命令，它帮你去访问一个网址、下载文件、或者调用一个 API。

### 一句话人话解释

**curl 就是命令行的"浏览器"**——只不过你看到的是网页的源代码，不是渲染后的页面。

### 和 npm 完全不一样

你问 curl 是不是像 npm，答案是：**完全不像，两个世界的东西**。

| | curl | npm |
|---|---|---|
| **是什么** | 网络请求工具（发 HTTP 请求、下载文件） | JavaScript 包管理器（安装和管理代码库） |
| **类比** | 命令行的浏览器 | 命令行的应用商店 |
| **最常做的事** | `curl https://example.com` 取网页内容 | `npm install react` 装一个库 |
| **有仓库吗** | 没有，它就是纯工具 | 有，npm registry（全球最大的 JS 包仓库） |

### 这个词常出现在哪里

- **安装脚本**：`curl -fsSL https://... | bash` ← 几乎所有工具的官方安装方式
- **调试 API**：`curl https://api.example.com/users` 直接看 API 返回了什么
- **下载文件**：`curl -O https://example.com/file.zip`
- **测试接口**：后端开发必备，先 curl 通了再写代码
- **CI/CD 流程**：[GitHub](./../01-basics/git-版本控制/GitHub.md) Actions 的 workflow 里经常用 curl 调 API

### 一个最小例子

```bash
## 访问一个网址，把内容打印到终端
curl https://api.github.com

## 你会看到一堆 JSON 文本——这就是 GitHub 的 API 返回的数据
```

对比一下：你用浏览器打开 `https://api.github.com`，看到的是格式化的页面；用 curl，看到的是原始的 JSON 文本。同一件事，curl 更原始、更适合程序处理。

### 你已经在用 curl 了（只是没意识到）

回顾一下本知识库里出现过的 curl 命令：

```bash
## OpenCode 安装（来自 OpenCode 文档）
curl -fsSL https://opencode.ai/install | bash

## 下载文件
curl -o local-file.zip https://example.com/file.zip
```

- `-f` — 如果服务器返回错误（404 之类的），curl 也报错退出（fail）
- `-s` — 安静模式，不显示进度条（silent）
- `-S` — 和 `-s` 搭配，出错时仍然显示错误信息
- `-L` — 如果服务器说"去另一个地址"，自动跟过去（follow Location）
- `-O` — 把下载的内容保存成文件，文件名从 URL 取
- `-o <文件名>` — 把内容存到指定文件

所以 `curl -fsSL` 是一组非常常见的组合：**安静地下载，出错了就报错，遇到重定向跟过去**。

### 常用模式速查

| 命令 | 干的事 |
|------|--------|
| `curl https://example.com` | 访问网页，打印 HTML 源码 |
| `curl -O https://example.com/file.zip` | 下载文件，保留原名 |
| `curl -o my.json https://api.example.com/data` | 下载并指定文件名 |
| `curl -fsSL https://install.sh \| bash` | 下载安装脚本并直接执行 |
| `curl -X POST https://api.example.com/users -d '{"name":"张三"}'` | 发 POST 请求，传 JSON 数据 |
| `curl -H "Authorization: Bearer sk-xxxx" https://api.example.com` | 带认证头的请求（调用 AI API 常用） |

### 为什么老是和 `| bash` 一起出现

这是新手最容易困惑的模式：

```bash
curl -fsSL https://opencode.ai/install | bash
```

这行命令干了什么：
1. `curl` 下载 `https://opencode.ai/install` 这个文件的内容
2. `|`（管道）把内容**直接传**给右边的命令
3. `bash` 执行传过来的内容（因为下载的通常是 shell 脚本）

相当于：**从网上下载一个安装脚本，当场执行**。

⚠️ 这种用法有安全风险——你在运行一个你都没看过的脚本。所以官方文档的脚本相对可信，但其他来源的要小心。

### 相关词

- [API 术语卡](./http-与-api-术语.md) — curl 最常用来调试和调用 API
- [HTTP 术语卡](./http-与-api-术语.md) — curl 发的是 [HTTP](./../01-basics/网络与http/HTTP.md) 请求
- [JSON 术语卡](./工程与工具术语.md) — curl 返回的经常是 [JSON](./../01-basics/数据格式与配置/JSON.md)
- [命令行（command line）](./../01-basics/命令行与文件系统/命令行（command line）.md) — curl 是命令行工具
- [请求（request）](./../01-basics/网络与http/请求（request）.md) — curl 做的事情就是发 request
- npm 术语卡 — 经常会搞混的工具

---

## Webhook 术语卡

### 英文原词

**Webhook** — 读作"web-hook"（外卜-虎克），直译"Web 钩子"

### 中文解释

Webhook 是一种"**反向 API 调用**"——不是你主动去问服务器有没有新消息，而是服务器有消息了**主动通知你**。

### 一句话人话解释

**Webhook = 快递送货上门，而不是你自己跑去邮局取。**

| 模式 | 谁主动 | 类比 |
|------|--------|------|
| **普通 API 调用** | 你（客户端） | 你去邮局问："有我的快递吗？" |
| **Webhook** | 服务器 | 快递员按门铃："你的快递到了！" |

### 为什么需要 Webhook

普通 API 的问题：你只能**轮询**——每隔一会儿去问一下"有新消息吗？有变化吗？"

```
轮询的代价：
你：有新消息吗？ → 没有
你：有新消息吗？ → 没有
你：有新消息吗？ → 没有
你：有新消息吗？ → 没有
...（100 次后）
你：有新消息吗？ → 有了！  ← 前面 99 次都白问了
```

Webhook 的解决：你告诉服务器"我的地址是 `https://我的网站.com/webhook`，有事通知我"。

```
Webhook：
（你什么都不做，去干别的）
服务器：有新消息了！→ 立刻往 https://我的网站.com/webhook 发一个请求
你：收到！马上处理
```

### 最小例子

假设你注册了 [GitHub](./../01-basics/git-版本控制/GitHub.md) 的 Webhook：

1. 你在 [GitHub](./../01-basics/git-版本控制/GitHub.md) 设置里填一个 URL：`https://我的服务器.com/github-hook`
2. 你选择监听的事件："有人 push 代码的时候通知我"
3. 然后你就不管了
4. 有一天，同事 push 了代码 → GitHub 自动往你的 URL 发一个 POST 请求，内容是：

```json
{
  "action": "push",
  "repository": "my-project",
  "pusher": "张三",
  "commits": [...]
}
```

5. 你的服务器收到这个请求 → 自动跑测试、自动部署...

### Webhook 的三个关键特征

| 特征 | 说明 | 菜鸟理解 |
|------|------|---------|
| **由事件触发** | 不是定时去问，是发生了才通知 | "出事了才叫你" |
| **服务端主动发 HTTP 请求** | 服务器往你的地址发 POST | "它来找你，不是你找它" |
| **需要你有一个接收地址** | 你必须有一个公网可访问的 URL | "你得先给它你的门牌号" |

### 在 OpenWA 里怎么用的

回到你刚才看的 OpenWA 描述：

> 实时 Webhook 通知及 HMAC 签名验证

意思是：

1. 你告诉 OpenWA："我的通知地址是 `https://我的服务.com/whatsapp-webhook`"
2. 有人在 WhatsApp 给你发消息 → OpenWA 立刻往你的地址发通知
3. **HMAC 签名**：OpenWA 在通知上加一个"防伪标记"，让你能确认"这个通知是真的 OpenWA 发的，不是假冒的"

```
用户发 WhatsApp 消息
  → OpenWA 收到
  → OpenWA 往你的 Webhook URL 发 POST 请求
  → 你的服务器处理这个消息（自动回复、存数据库、发通知...）
```

### 和普通 API 的根本区别

```
普通 API：你 → 请求 → 服务器 → 响应 → 你
          ("我去问你")
          
Webhook：服务器 → 请求 → 你的 URL → 你处理
          ("我来通知你")
```

Webhook 本质还是 HTTP 请求，只是**方向反了**。它还是用 `curl` 发 POST，还是 JSON 格式——只是服务器在发，你在收。

---

### 实战：在 [GitHub](./../01-basics/git-版本控制/GitHub.md) 注册 Webhook

#### 前提条件

你需要有一个**公网可访问的 URL**来接收 GitHub 发来的通知。本地 `localhost` GitHub 访问不到。

临时方案：用 **smee.io**（免费，5 分钟搞定）

```bash
## 1. 装 smee
npm install -g smee-client

## 2. 启动 → 你会得到一个公网 URL，比如 https://smee.io/abc123
smee

## 3. smee 会把收到的请求转发到你本地 http://localhost:3000/webhook
smee -t http://localhost:3000/webhook
```

#### 注册步骤（配图用中文描述）

```
1. 打开 GitHub 仓库 → Settings → Webhooks → Add webhook

2. 填写：
   Payload URL: https://smee.io/abc123   ← 你的接收地址
   Content type: application/json
   Secret: （自己编一个密码，用于 HMAC 验证）
   
   选 "Let me select individual events" →
   勾选你关心的事件：
     ✅ Pushes（有人 push 代码）
     ✅ Pull requests（有人提/改 PR）
     ✅ Issues（有人提/改 issue）
   
   Active: ✅ 勾上

3. 点 Add webhook → 完成！
```

#### 验证是否成功

```bash
## 你的服务器上跑一个简单监听
node -e "
  require('http').createServer((req, res) => {
    let body = '';
    req.on('data', d => body += d);
    req.on('end', () => {
      console.log('收到!', JSON.parse(body).action);
      res.end('ok');
    });
  }).listen(3000, () => console.log('监听 3000'));
"
```

然后回 GitHub Webhook 设置页，找到刚建的 webhook → **Recent Deliveries** → 点 `Redeliver` → 你的终端应该会打印 "收到! ..."

#### 生产环境怎么用

```
开发测试：smee.io 转发到 localhost
上线后：  直接用你自己的服务器地址 https://你的域名.com/webhook
```

---

### 和 Git Hooks 的区别（最容易搞混的两个词）

GitHub Webhook 和 Git Hooks 只有两个字长得像，其他完全不是一回事。

| | **GitHub Webhook** | **Git Hooks** |
|---|---|---|
| **谁触发** | GitHub 服务器 | 你本地的 Git |
| **在哪跑** | 通过 [HTTP](./../01-basics/网络与http/HTTP.md) 发到你的服务器 | 在你电脑的 `.git/hooks/` 目录下 |
| **什么时候用** | CI/CD、通知、机器人 | 提交前检查代码、提交后自动格式化 |
| **需要什么** | 一个公网 URL | 一个脚本文件 |
| **谁维护** | GitHub 项目设置里配 | `.git/hooks/` 下的 shell 脚本 |
| **类比** | 快递员按门铃（远程通知） | 出门前检查钥匙带了没（本地检查） |

#### 一个具体场景看区别

**场景：有人在仓库 push 了代码，我想自动跑测试**

| 用 Git Hook | 用 [GitHub](./../01-basics/git-版本控制/GitHub.md) Webhook |
|---|---|
| 在每个人的 `.git/hooks/pre-push` 里写脚本 | 在 [GitHub](./../01-basics/git-版本控制/GitHub.md) 仓库 Settings 里注册一个 URL |
| 别人 push 前，本地脚本先跑测试 | 别人 push 后，GitHub 发请求通知你的服务器 |
| ❌ 别人没装这个 hook 就不生效 | ✅ 所有 push 都会触发 |
| ❌ 需要每个人的电脑都配好 | ✅ 只需在 [GitHub](./../01-basics/git-版本控制/GitHub.md) 注册一次 |

#### 一句话记住区别

```
Git Hook   → 管你自己的电脑上的 Git 操作（"我提交前帮我检查一下"）
Webhook    → 管 GitHub 服务器上的事件（"有人 push 了通知我的服务器"）
```

Hook 是**给自己用的**，Webhook 是**给团队和服务用的**。

### 相关词

- [API 术语卡](./http-与-api-术语.md) — Webhook 是"反向 API"
- [HTTP 术语卡](./http-与-api-术语.md) — Webhook 发的就是 [HTTP](./../01-basics/网络与http/HTTP.md) POST 请求
- [curl 术语卡](./http-与-api-术语.md) — 调试 Webhook 时常用 curl 模拟请求
- [部署（deployment）](./../01-basics/部署与运行/部署（deployment）.md) — 接收 Webhook 需要你有一个在公网运行的服务器
- [Git Hooks vs Webhooks vs GitHub Actions](./../06-comparisons/Git Hooks vs Webhooks vs GitHub Actions.md) — 三个"自动跑"的东西到底什么区别
