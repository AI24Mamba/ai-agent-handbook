---
type: entity
status: draft
created: 2026-06-29
updated: 2026-06-29
tags:
  - entity
  - tool
  - notification
  - ios
---

# Bark 推送工具

## 这是什么

Bark 是一个**免费、无需注册的 iOS 推送通知工具**。装完 App 得到一个推送链接，把链接配置到脚本或 Hook 里，就能收到自定义推送通知。

## 解决的问题

AI 跑长任务时，你不用一直盯着屏幕——任务完成（或失败、需要输入）时，Bark 推送到手机和手表。

## 特点

| 特点 | 说明 |
|------|------|
| **免费** | 无付费墙 |
| **无需注册** | 装完即用，不用创建账号 |
| **自定义声音** | 可以和微信、飞书、短信区分开 |
| **中文支持** | 推送内容可以是中文 |
| **iOS + Apple Watch** | 手机和手表同时收到 |

## 典型用法：Claude Code 长任务完成推送

```bash
# Bark 推送链接格式
curl "https://api.day.app/你的KEY/任务完成！/AI已经干完活了，可以切回来查看成果"
```

配合 Claude Code Hook，在任务完成时自动调用这个链接，手机立刻收到推送。

## 新手先记住

> 装完 App → 拿到链接 → 让 AI 帮你写一个调用这个链接的 Hook。三分钟搞定，从此不用盯着屏幕等任务。

## 和相关概念

- [Claude Code Hooks 参考](./../03-agent-architecture/claude-code-实践/Claude Code Hooks 参考.md) — Bark 推送常配合 Stop 或自定义 Hook 使用
- [Claude Code Hooks 参考](./../03-agent-architecture/claude-code-实践/Claude Code Hooks 参考.md) — Hook 触发 + Bark 推送 = 完整通知链路
- [curl 术语卡](./../08-glossary/http-与-api-术语.md) — 调用 Bark 推送链接的原理

## 来源

- 微博 @数字生命卡兹克《想玩Loop Engineering，可以先从这6个Hook玩法开始》
