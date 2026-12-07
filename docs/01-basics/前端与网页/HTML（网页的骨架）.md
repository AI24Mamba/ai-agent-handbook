---
type: concept
status: active
created: 2026-06-26
updated: 2026-06-26
source_count: 0
tags:
  - 基础概念
  - 前端
  - html
---

# HTML（网页的骨架）

## 一句话解释

HTML 是**浏览器的母语**——你在网页上看到的所有文字、图片、按钮、表格，底层全是 HTML 标签。浏览器只听得懂 HTML。

## 它到底是什么

**HTML = HyperText Markup Language（超文本标记语言）**

拆开理解：

| 词 | 什么意思 |
|---|---------|
| **HyperText**（超文本） | 不止是文字——还能嵌图片、视频、链接（点击跳转到另一个页面） |
| **Markup**（标记） | 用标签把内容"标记"出来："这一段是标题"、"那一段是正文" |
| **Language**（语言） | 一套固定的语法规则 |

它不是编程语言（不能计算），它是**标记语言**——只负责"描述内容的**结构**"，不负责逻辑。

## 用人话说

想象你在 Word 里写文档：

```
Word 方式：
  选中文字 → 点"标题1"按钮 → 变大了 → 看到效果

HTML 方式：
  写上 <h1>这是标题</h1> → 浏览器读到 h1 → 自动把字变大变粗
```

HTML 就是用文字指令告诉浏览器"这段是标题，那段是正文，那里是一张图"。

## 为什么重要

| 原因 | 解释 |
|------|------|
| **所有网页都是 HTML** | 飞书、Google、GitHub、YouTube——打开全是 HTML |
| **SaaS 的底层** | 你刚学的飞书文档、Google Docs，本质上是一个用 HTML 渲染的"文档编辑器" |
| **React 最终产出 HTML** | React 组件写的是 JSX，编译后还是变成 HTML |
| **浏览器只认 HTML** | 不管你后端用 [Python](./../../07-tools/Python.md) 还是 Node.js，最后发给浏览器的必须是 HTML |
| **学前端的第一站** | CSS 给 HTML 加样式，JavaScript 给 HTML 加交互——HTML 是"骨架" |

## 最小例子

```html
<!DOCTYPE html>
<html>
<head>
  <title>我的第一个网页</title>
</head>
<body>
  <h1>欢迎！</h1>
  <p>这是一段正文。</p>
  <p>这里有<strong>加粗的文字</strong>和一个<a href="https://feishu.cn">链接</a>。</p>
  <img src="photo.jpg" alt="一张照片">
</body>
</html>
```

浏览器读到这段 HTML，会渲染出：

- `h1` → 大标题"欢迎！"
- `p` → 两个段落
- `strong` → 加粗
- `a` → 蓝色可点击链接
- `img` → 一张图片

---

## 常见标签速记

| 标签 | 用途 | 怎么记 |
|------|------|--------|
| `<h1>` ~ `<h6>` | 标题（1 最大） | h = **h**eading（标题） |
| `<p>` | 段落 | p = **p**aragraph（段落） |
| `<a>` | 链接 | a = **a**nchor（锚点） |
| `<img>` | 图片 | img = **im**a**g**e（图片） |
| `<strong>` | 加粗 | strong（强调） |
| `<div>` | 一个"盒子"，装其他内容 | div = **div**ision（区块） |
| `<table>` | 表格 | table（表） |
| `<button>` | 按钮 | button（按钮） |

---

## 和 CSS、JavaScript 的关系（网页三件套）

```
┌─────────────────────────────────┐
│  HTML = 骨架                     │
│  决定"有什么"：标题、段落、图片     │
│  <h1>我是标题</h1>               │
├─────────────────────────────────┤
│  CSS = 皮肤和衣服                 │
│  决定"长什么样"：颜色、大小、间距    │
│  h1 { color: red; font-size: 24px; } │
├─────────────────────────────────┤
│  JavaScript = 肌肉和大脑           │
│  决定"能动什么"：点击反应、数据更新   │
│  button.onclick = () => alert('你好'); │
└─────────────────────────────────┘
```

回到飞书文档的例子：

- **HTML**：文档的内容结构（标题在哪、段落在哪、表格在哪）
- **CSS**：让它看起来像一篇精美的文档（字体、行距、页边距）
- **JavaScript**：让你能打字、加粗、插表格、看到别人同时编辑

---

## 和你的知识库里已有内容的连接

- **[React（前端框架）](./React（前端框架）.md)** → React 的 JSX 就是"在 JavaScript 里写类 HTML 标签"，编译后变成真正的 HTML
- **[SaaS（软件即服务）](./../部署与运行/SaaS（软件即服务）.md)** → SaaS 的界面层几乎全是 HTML 渲染的，这是为什么飞书文档是网页
- **[API](./../网络与http/API.md)** → 网页通过 API 从服务器拿数据，然后用 JavaScript 动态生成 HTML 展示给你
- **[JSON](./../数据格式与配置/JSON.md)** → 服务器返给网页的数据经常是 [JSON](./../数据格式与配置/JSON.md) 格式，JavaScript 解析后再变成 HTML 显示

## 常见误解

- **❌ "HTML 是编程语言"** — 不是，它是标记语言。HTML 不能做计算、不能写逻辑——它只能描述"这里有个什么内容"
- **❌ "网页 = HTML 文件"** — 静态网页确实是一个 `.html` 文件，但像飞书文档、[GitHub](./../git-版本控制/GitHub.md) 这种现代网站，HTML 是**服务器动态生成的**，不存在一个固定的 HTML 文件
- **❌ "HTML 只能做丑网页"** — HTML + CSS 能做任何你见过的网页设计，包括飞书文档那种精美的排版
- **❌ "学前端必须先精通 HTML"** — 不需要精通，会用 10 个常用标签就能开写，边用边查

## 相关来源

- [MDN HTML 教程（中文）](https://developer.mozilla.org/zh-CN/docs/Web/HTML) — 最权威的免费参考，Mozilla 维护
- [HTML 速查表（W3Schools）](https://www.w3schools.com/tags/) — 所有标签的速查，适合忘了就查

## 我还想继续弄懂的问题

- HTML5 和 HTML4 有什么区别？"5"加了什么？
- `<div>` 和 `<section>`、`<article>` 有什么区别？什么时候用哪个？
- HTML 里的 `<head>` 和 `<body>` 为什么分开放？`<head>` 里放什么？
