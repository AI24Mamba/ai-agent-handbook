---
type: concept
status: draft
created: 2026-06-11
updated: 2026-06-11
source_count: 0
tags:
  - basics
  - engineering
---

# YAML

## 一句话解释

YAML 是一种写给**人看的配置文件格式**——用缩进和冒号表示数据，比 JSON 更容易读和写。

## 它到底是什么

YAML（发音"雅摩尔"，全称 YAML Ain't Markup Language）是一种数据序列化格式，专门用来写配置文件。它的核心思想是：**用缩进表示层级，用冒号表示键值对**。

```yaml
# 这是 YAML 注释
name: 张三
age: 28
skills:
  - Python
  - Git
  - Docker
```

对比 [JSON](./JSON.md) 的写法：

```json
{
  "name": "张三",
  "age": 28,
  "skills": ["Python", "Git", "Docker"]
}
```

YAML 少了花括号、引号、逗号，结构全靠缩进对齐。

## 为什么重要

- **[GitHub](./../git-版本控制/GitHub.md) Actions、[Docker](./../../07-tools/Docker.md) Compose、[Claude Code](./../../03-agent-architecture/claude-code-实践/Claude Code.md) Settings** 等大量工具都用 YAML 做配置文件
- 学 YAML 就是学怎么看懂和写配置文件——这是编程中的高频操作
- 它是 [JSON](./JSON.md) 的"人类友好替代品"，两者可以互相转换

## 最小例子

```yaml
# 键值对
name: Claude

# 列表（用 - 开头）
tools:
  - editor
  - terminal
  - browser

# 嵌套结构（靠缩进）
user:
  name: VINO
  role: learner
  preferences:
    theme: dark
    language: zh-CN
```

## YAML 常用语法速查

| 语法 | 写法 | 说明 |
|------|------|------|
| 注释 | `# 注释内容` | 行首或行尾 |
| 键值对 | `key: value` | 冒号后必须有一个空格 |
| 字符串 | `name: hello` | 大部分情况下不需要引号 |
| 数字 | `count: 5` | 直接写 |
| 布尔值 | `enabled: true` | `true`/`false`/`yes`/`no` 都可 |
| 列表 | `- item` | 横线+空格开头 |
| 多行字符串 | `\|` 或 `>` | `\|` 保留换行，`>` 折叠换行 |
| 空值 | `key: ~` 或 `key: null` | — |

## 常见误解

- ~~YAML 是独立的编程语言~~：不是，它只是个数据格式，不能写逻辑或计算
- ~~缩进可以用 Tab~~：YAML **强制用空格**缩进，不要用 Tab。一个 Tab 和一个空格混用就会报错
- ~~YAML 和 [JSON](./JSON.md) 没关系~~：YAML 是 [JSON](./JSON.md) 的超集——任何合法 [JSON](./JSON.md) 文件也是合法 YAML 文件

## 相关来源

- [YAML 官方网站](https://yaml.org/)
- 在 [GitHub](./../git-版本控制/GitHub.md) Actions 中，workflow 配置文件就是 YAML 格式，放在 `.github/workflows/` 目录下

## 我还想继续弄懂的问题

- YAML 和 [JSON](./JSON.md) 在实际项目中怎么选择？什么时候用哪个？
- `.yml` 和 `.yaml` 后缀有什么区别？（两个都通用，社区偏好略有不同）
