---
type: concept
status: active
created: 2026-05-03
updated: 2026-06-10
source_count: 0
tags:
  - basics
  - engineering
---
 
# 依赖（dependency）

## 一句话解释

依赖就是你的项目运行时需要借助的外部库或工具。

## 它到底是什么

现代项目很少从零开始写一切。很多功能会直接使用别人已经写好的库，比如处理请求、读取环境变量、连接模型 API。这些外部库就是项目的依赖。

但"依赖"其实有两层含义，新手很容易混淆：

### 依赖包（Dependency Packages）——代码借用的零件

你的代码需要调用别人的代码才能工作。这些被你引用的外部代码库就是**依赖包**。

```bash
# 安装依赖包
npm install axios      # JS 项目：装好就能 import axios
pip install requests   # Python 项目：装好就能 import requests
```

这些依赖包由**包管理器**（npm、pip）负责下载和版本管理，清单写在 `package.json`、`requirements.txt` 等文件里。

### 依赖环境（Dependency Environment）——代码运行的舞台

你的代码还需要一个"有正确条件的舞台"才能跑起来。这个舞台就是**依赖环境**，它包括：

| 层级 | 具体指什么 | 例子 |
|------|-----------|------|
| 编程语言运行时 | 语言解释器/编译器本身 | Python 3.10 vs 3.12、Node.js 18 vs 20 |
| 系统工具 | 操作系统层面的工具 | `git`、`make`、`gcc`、`curl` |
| 环境变量 | 运行时的配置参数 | `API_KEY`、`DATABASE_URL`、`PATH` |
| 基础设施 | 依赖的服务 | PostgreSQL 数据库、Redis 缓存 |

### 用厨房比喻理解

```
你写的代码       = 你做的菜
依赖包（Dependencies）   = 超市买的现成调料包（酱料、腌料）
依赖环境（Environment）  = 厨房条件（有煤气灶吗？有烤箱吗？）
```

- 缺了**依赖包** → 去超市买（`npm install` / `pip install`）
- 缺了**依赖环境** → 得改造厨房或换个厨房（装 [Python](./../../07-tools/Python.md) 版本、配环境变量、用 [Docker](./../../07-tools/Docker.md)）

### 两者的处理方式不同

| | 依赖包 | 依赖环境 |
|---|---|---|
| **管理工具** | npm / pip / yarn / poetry | Docker / 虚拟环境 (venv) / nvm |
| **解决了什么问题** | "缺了个包"（ModuleNotFoundError） | "我这能跑你那不能跑"（版本不对、缺少服务） |
| **配置文件** | `package.json`、`requirements.txt` | `Dockerfile`、`.nvmrc`、`.env` |
| **隔离方式** | 装在项目目录下（node_modules / site-packages） | Docker 容器或虚拟环境 |
| **报错常出现** | `ModuleNotFoundError`、`ImportError` | `command not found`、版本报错、连接拒绝 |

## 为什么重要

- 项目能不能跑起来，很多时候先看依赖有没有装对
- AI 项目常依赖各种 SDK、框架和工具库
- 理解依赖，才能理解“安装依赖”“依赖冲突”“锁版本”等高频词

## 最小例子

```text
pip install openai
```

这里的 `openai` 包就是一个依赖。

## 常见误解

- 依赖不是“可选装饰品”，很多时候少一个就跑不起来
- 装上依赖不代表就一定兼容，版本也很重要

## 相关工具或对象

- [包（package）](./包（package）.md)
- [虚拟环境（virtual environment）](./虚拟环境（virtual environment）.md)
- README
- [Docker](./../../07-tools/Docker.md)：[Docker](./../../07-tools/Docker.md) 打包的是"依赖包 + 依赖环境"两者
- npm：JavaScript 的包管理器
- 环境变量（environment variable）

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- requirements.txt、package.json、pyproject.toml 分别扮演什么角色？
- 报错时怎么快速判断是"依赖包"的问题还是"依赖环境"的问题？
- [Docker](./../../07-tools/Docker.md) 和虚拟环境各自处理依赖的哪一层？能不能混用？
