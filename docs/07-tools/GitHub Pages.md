---
type: entity
status: active
created: 2026-12-08
updated: 2026-12-08
source_count: 0
tags:
  - 实体
  - 托管
  - 部署
  - github
---

# GitHub Pages

## 这是什么

GitHub Pages 是 GitHub 提供的**免费静态网站托管服务**——你把仓库里的静态文件（HTML/CSS/JS）放上去，它就能通过 `https://用户名.github.io/仓库名/` 这个网址对外访问。

- 只能托管**静态**内容（没有后端、没有数据库）
- 本知识库用它来发布 [VitePress](./VitePress.md) 编译出的技术手册

## 一句话类比

**GitHub Pages = 白嫖的「网盘 + 网址」**——把编译好的网页文件推进仓库，GitHub 帮你挂到公网，还送你一个网址。

## 它解决什么问题

写好了静态网站（比如 [VitePress](./VitePress.md) 编译出来的），需要一个不花钱、不用配服务器的地方让全世界访问：

| 痛点 | GitHub Pages 怎么解决 |
|------|----------------------|
| 没有服务器 | GitHub 托管，免费 |
| 没有网址 | 自动给 `用户名.github.io/仓库名/` |
| 想自动更新 | 配合 [GitHub Actions（CI_CD）](./../01-basics/部署与运行/GitHub Actions（CI_CD）.md)，push 就自动重新构建部署 |

## 两种网址格式

| 类型 | 网址 | 说明 |
|------|------|------|
| **用户站** | `https://用户名.github.io/` | 一个账号一个，仓库名必须是 `用户名.github.io` |
| **项目站** | `https://用户名.github.io/仓库名/` | 每个仓库一个，本知识库就是这种 |

项目站要注意：VitePress 的 `base` 要设成 `/仓库名/`，否则资源路径不对。

## 新手先记住什么

1. **免费只对公开仓库开放**——私有仓库要付费（GitHub Pro）
2. **首次部署前必须手动开启**：仓库 → Settings → Pages → Source 选 `GitHub Actions`
3. **用 Actions 部署**：写好 workflow，push 到 main 就自动构建部署，不用手动传文件

## 首次部署的坑：404 Not Found

如果 Actions 构建成功，但部署那步报：

```text
Error: Failed to create deployment (status: 404)
Ensure GitHub Pages has been enabled
```

十有八九是**还没开启 Pages**（或 Source 没选 `GitHub Actions`）。去 Settings → Pages 设置完，再回 Actions 标签页点 Re-run 即可。

## 在这个知识库里的作用

本知识库通过 `.github/workflows/deploy.yml` 把 [VitePress](./VitePress.md) 编译产物自动部署到这里，是整条「知识沉淀 → 编译 → 发布」流水线的最后一环。

## 相关概念

- [VitePress](./VitePress.md) —— 生成静态站点
- [GitHub Actions（CI_CD）](./../01-basics/部署与运行/GitHub Actions（CI_CD）.md) —— 自动构建部署
- [部署（deployment）](./../01-basics/部署与运行/部署（deployment）.md) —— 部署的通用概念
- [GitHub](./../01-basics/git-版本控制/GitHub.md) —— 宿主平台
- [仓库（repository）](./../01-basics/git-版本控制/仓库（repository）.md) —— 每个项目站对应一个仓库

## 相关来源

- GitHub Pages 官方文档：https://docs.github.com/pages

## 我还没搞懂的点

- 自定义域名（把自己买的域名绑到 GitHub Pages）怎么配，CNAME 记录怎么写
- 私有仓库的 Pages 额度具体是多少
