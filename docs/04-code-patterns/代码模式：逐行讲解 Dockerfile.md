---
type: concept
status: active
created: 2026-10-04
updated: 2026-10-04
tags:
  - code-pattern
  - docker
  - deployment
---

# 代码模式：逐行讲解 Dockerfile

## 适用场景

当你第一次打开一个项目的 `Dockerfile`，想知道每一行到底在干什么；或者以后要自己写一个 Dockerfile 时，可以照着这份逐行讲解来对照。

`Dockerfile` 是一个**名字必须正好叫 `Dockerfile`（大写 D、没有扩展名）的纯文本文件**。它是构建 [Docker](./../07-tools/Docker.md) 镜像（Image）的"菜谱"——每一行是一条指令，告诉 Docker 怎么一步步搭好运行环境。

## 代码

下面是一份典型的 Node.js（Next.js 风格）Dockerfile：

```dockerfile
FROM node:22.18-alpine

RUN apk add --no-cache openssl

EXPOSE 3000

WORKDIR /app

ENV NODE_ENV=production

COPY package.json package-lock.json* ./

RUN npm ci --omit=dev && npm cache clean --force

COPY . .

RUN npm run build

CMD ["npm", "run", "docker-start"]
```

## 每部分在干什么

| 行 | 作用 | 人话 |
|---|---|---|
| `FROM node:22.18-alpine` | 设定基础镜像 | "从一个已装好 Node.js 22.18 的干净环境出发" |
| `RUN apk add --no-cache openssl` | 安装系统包 | "再装一个 openssl 加密库" |
| `EXPOSE 3000` | 声明端口 | "本容器在 3000 端口提供服务"（只是告示，不真正开放） |
| `WORKDIR /app` | 设定工作目录 | "先 `cd /app`，后面都在这里执行" |
| `ENV NODE_ENV=production` | 设置环境变量 | "告诉 Node 现在是生产环境" |
| `COPY package.json package-lock.json* ./` | 拷依赖清单 | "先把依赖清单搬进来" |
| `RUN npm ci --omit=dev && npm cache clean --force` | 装依赖 | "严格按 lock 文件装生产依赖，再清缓存" |
| `COPY . .` | 拷全部代码 | "再把项目所有代码搬进来" |
| `RUN npm run build` | 构建 | "执行 package.json 里的 build 脚本" |
| `CMD ["npm", "run", "docker-start"]` | 启动命令 | "容器启动时跑 docker-start 脚本" |

### 逐条细讲

- **`FROM`**：从哪开始。`node:22.18-alpine` 里的 `alpine` 是一种极小的 Linux，选它为了体积小、启动快。
- **`RUN`**：在**构建镜像时**执行一次，把结果"烤"进镜像里。`apk` 是 Alpine Linux 装软件的"应用商店"命令；`openssl` 是加密库，很多新项目（Next.js、Prisma）需要它。`--no-cache` 表示装完不留缓存，让镜像更小。
- **`EXPOSE`**：只写进文档，不真正开放端口。真正暴露端口要在 `docker run` 时加 `-p 3000:3000`。
- **`WORKDIR`**：设定容器内的工作目录 `/app`。这是容器内的路径，不是你自己电脑上的路径。
- **`ENV`**：设置环境变量（[环境变量（environment variable）](./../01-basics/数据格式与配置/环境变量（environment variable）.md)）。`NODE_ENV=production` 让 Node 做生产优化。
- **`COPY`**：从你自己电脑上拷文件进容器。先只拷 `package.json` 和 `package-lock.json`、后拷全部代码，是为了利用 Docker 的**分层缓存**——依赖清单没变，下面装依赖那步就能跳过。
- **`RUN npm ci`**：`npm ci` 严格按 lock 文件装依赖，比 `npm install` 更快更可靠（见 [npm ci 与 package-lock.json](./../01-basics/依赖与包管理/npm ci 与 package-lock.json.md)）。`--omit=dev` 跳过开发依赖；`&&` 表示"前面成功才执行后面"；`npm cache clean --force` 清缓存让镜像更小。
- **`RUN npm run build`**：执行 `package.json` 里的 `build` 脚本，把代码编译成生产版。
- **`CMD`**：容器**启动时**执行的命令，每次启动都会跑。它和 `RUN` 不同：`RUN` 在构建时执行一次，`CMD` 在启动时执行。

## 哪些地方可以替换

- `node:22.18-alpine` → 换成别的语言镜像，比如 `python:3.12`、`node:20`（基础镜像）
- `openssl` → 换成你项目需要的其他系统包
- `3000` → 换成你自己的服务端口
- `npm run build`、`docker-start` → 换成你 `package.json` 里真实的脚本名
- `npm ci` → 如果没有 lock 文件，可临时用 `npm install`（但不推荐）

## 相关概念

- [Docker](./../07-tools/Docker.md)：Dockerfile 是它构建镜像的"菜谱"
- [Docker 术语卡](./../08-glossary/工程与工具术语.md)：Docker / Dockerfile / Image / Container 四个词的速记卡
- [部署（deployment）](./../01-basics/部署与运行/部署（deployment）.md)：Dockerfile 最常见的用途就是部署
- [环境变量（environment variable）](./../01-basics/数据格式与配置/环境变量（environment variable）.md)：`ENV` 那行设置的就是它
- [npm ci 与 package-lock.json](./../01-basics/依赖与包管理/npm ci 与 package-lock.json.md)：`npm ci` 为什么比 `npm install` 更适合构建
- [命令行（command line）](./../01-basics/命令行与文件系统/命令行（command line）.md)：`docker build` / `docker run` 都在命令行里执行
