---
type: concept
status: draft
created: 2026-07-07
updated: 2026-07-07
source_count: 1
tags:
  - basics
  - engineering
  - deployment
---

# 共享服务器 + Skill 自动化部署

## 一句话解释

一台服务器通过 Docker 隔离 + Nginx 路由跑多个项目，再打包成一个 AI Skill，让同事说一句话就能自动部署新项目。

## 它到底是什么

### 场景：公司里的共享服务器

很多小团队会买一台云服务器（比如火山引擎、阿里云），让多个项目共用。这样可以省钱，但也带来了两个问题：

1. **隔离问题**：项目 A 不能影响项目 B（如果 A 挂了，B 也得活着）
2. **部署门槛**：不是每个人都会配服务器、装环境、绑域名

### 三个关键技术

```
                    ┌────────── 一台云服务器 ──────────┐
                    │                                    │
 项目A.com ────────→│  Nginx（前台接待员）                │
                    │    ├──→ Docker 容器 A（项目A在运行）│
 项目B.com ────────→│    ├──→ Docker 容器 B（项目B在运行）│
                    │    ├──→ Docker 容器 C（项目C在运行）│
 项目C.com ────────→│    └──→ ...（最多能跑几十个）      │
                    │                                    │
                    └────────────────────────────────────┘
```

#### 1. Docker 容器隔离

每个项目跑在自己的容器里——文件系统、端口、依赖完全隔离。即使项目 A 崩溃了，项目 B 和 C 完全不受影响。

#### 2. Nginx 反向代理

Nginx 是服务器的"前台接待员"。所有流量先到达 Nginx，Nginx 根据来访的**域名**（比如看请求来的是 `example.com` 还是 `项目B.com`），把请求分发给对应的 Docker 容器。

```nginx
# 简化的 Nginx 配置
server {
    listen 80;
    server_name example.com;
    location / {
        proxy_pass http://localhost:3001;  # 转到 某 AI 资讯网站 的容器
    }
}
server {
    listen 80;
    server_name 项目B.com;
    location / {
        proxy_pass http://localhost:3002;  # 转到项目B的容器
    }
}
```

#### 3. SSH 远程连接

SSH（Secure Shell）是一种加密的远程连接协议。开发者的电脑通过 SSH 连上云服务器，就像坐在缆车里到了远方的山顶——可以控制那台服务器的一切。

```bash
# 本地电脑通过 SSH 远程连接服务器
ssh root@你的服务器IP地址
```

### 包装成 Skill

把整套部署流程写成脚本 + 文档，封装成 [Claude Code](./../../03-agent-architecture/claude-code-实践/Claude Code.md) 的 Skill，就能让同事用自然语言部署：

```
同事说："帮我把这个项目部署上去"
    ↓ AI 读取 Skill（里面写着：连服务器→建容器→配 Nginx→绑域名）
    ↓ AI 自动执行每一步
    ↓ 几分钟后："部署完成，访问地址是 https://项目X.com" ✅
```

这个 Skill 的底层就是一堆自动化脚本（Shell 命令 + Dockerfile + Nginx 配置模板），AI 代替人手动执行而已。

## 为什么重要

- **资源共享**：一台服务器跑多个项目，大幅降低成本
- **降低部署门槛**：不懂运维的人也能部署项目
- **潜在风险**：如 [DDoS 攻击与基础防御](./DDoS 攻击与基础防御.md) 中所说——共享服务器上每个项目的"门"都必须上锁，一个没锁就会连累所有项目

## 最小例子

```bash
# 1. 连服务器
ssh root@你的服务器

# 2. 创建 Docker 容器
docker run -d -p 3001:3000 --name my-project my-image

# 3. 配置 Nginx 路由（在 /etc/nginx/sites-enabled/ 下加配置文件）
# 4. 重启 Nginx
nginx -s reload

# 5. 绑域名（DNS 设置）
# 以上 5 步就是 Skill 里自动做的事情
```

## 常见误解

- ~~共享服务器就是所有项目直接装在一起~~：不共享文件系统、不共享端口，每个项目在 Docker 容器里完全隔离
- ~~Nginx 只是一个 Web 服务器~~：它更核心的角色是"反向代理"——根据域名做流量分发
- ~~SSH 是唯一的远程连接方式~~：还有 RDP（远程桌面）、VNC 等方式，但 SSH 是最常用且最安全的服务器连接方式

## 相关资料或证据

- [Docker](./../../07-tools/Docker.md)：Docker 容器是项目隔离的核心技术
- Nginx 反向代理：多个域名→同一台服务器的路由分发
- [DDoS 攻击与基础防御](./DDoS 攻击与基础防御.md)：共享服务器安全防护的重要性
- SSH（Secure Shell）：远程连接服务器的加密协议
- [程序运转的统一公式](./../../guide/程序运转的统一公式.md)：指令（Skill）→ 环境（Docker+Nginx）→ 执行者（AI）
- [依赖（dependency）](./../依赖与包管理/依赖（dependency）.md)：服务器的系统环境是部署的舞台

## 相关来源

- 某 AI 资讯网站 网站被 DDoS 攻击的故事: 实战案例——一台服务器跑30+项目，一个未设防的域名导致全站被攻击

## 我还想继续弄懂的问题

- 一台 Docker 主机最多能跑多少个容器？性能瓶颈在哪？
- Nginx 反向代理和 API 网关有什么区别？
- 如何给共享服务器上的每个项目做独立的域名 + SSL 证书？
