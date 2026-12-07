---
type: concept
status: active
created: 2026-06-04
updated: 2026-06-04
source_count: 0
tags:
  - 基础概念
  - 前端
  - JavaScript
---

# React（前端框架）

## 一句话解释

React 是一个让你用"搭乐高"的方式建网页的 JavaScript 库——把页面拆成独立的小积木（组件），每块积木管自己的事，然后拼成完整页面。

## 核心比喻：乐高积木

| 旧方式（没有 React） | React 方式 |
|:---|:---|
| 整面墙是一整块大木头 | 像乐高积木一样拼起来 |
| 想改窗户 → 得凿整面墙 | 想改窗户 → 只换那一块乐高 |
| 一个地方坏了 → 可能整面墙废了 | 一个积木坏了 → 单独换掉，不影响整体 |

每次你写一个 React 组件，就像造了一块乐高积木。它可以单独使用，也可以和别的积木组合。

## 它解决了什么问题

### 以前的方式：手工操作 HTML

写网页要三个东西配合：
- **HTML**：写结构（"这里是一个标题，那里是一个按钮"）
- **CSS**：写样式（"标题用红色，按钮要圆角"）
- **JavaScript**：写交互（"点击按钮，弹出提示"）

复杂页面有一个大问题：**数据和界面脱节**。

```
用户点击"加入购物车"
  → JavaScript 找到购物车图标那个 HTML 元素
  → 手动更新数字（改了 A 可能忘了改 B）
  → 代码越写越乱，bug 越来越多
```

这叫"命令式编程"——你每一步都要告诉浏览器具体怎么做。

### React 的方式：数据驱动界面

```jsx
function ShoppingCart() {
  const [count, setCount] = useState(0);
  //         ^ 数据          ^ 修改数据的方法

  return (
    <div>
      <span>购物车 ({count} 件)</span>
      <button onClick={() => setCount(count + 1)}>
        加一件
      </button>
    </div>
  );
}
```

**关键变化**：你只管**改数据**（`setCount(count + 1)`），React 自动帮你**更新界面**。你不需要说"找到那个元素，改掉它的文字"——React 自己知道哪里要变。

这叫"声明式编程"——你只管说"我想要什么"，React 管"怎么做"。

## 为什么重要

1. **组件复用** — 写一次 ProductCard，用 100 次
2. **改动隔离** — 改购物车组件不会弄坏商品列表组件
3. **自动更新** — 数据变了，界面自动跟着变
4. **生态庞大** — React 是前端最流行的库，大量工具、教程、工作中都用它

## JSX 格式（你听到的"React 格式"）

JSX 是 React 引入的一种写法——在 JavaScript 文件里写类似 HTML 的标签：

```jsx
// 这不是 HTML，也不是普通的 JavaScript，它叫 JSX
function Greeting({ name }) {
  return <h1 className="greeting">你好，{name}！</h1>;
}
```

这段代码编译后会变成普通的 JavaScript。JSX 只是让写 UI 更直观的"语法糖"。

JSX 和 HTML 的几个小区别：
- `class` 要写成 `className`（因为 `class` 是 JavaScript 的保留字）
- 标签里的 JavaScript 变量用 `{}` 包裹：`{name}`
- 组件标签首字母大写：`<ProductCard />`（首字母小写会被当成普通 HTML 标签）

## 最小例子

```jsx
// 1. 定义组件（造一块乐高）
function Welcome({ name }) {
  return <h1>欢迎你，{name}！</h1>;
}

// 2. 使用组件（拼乐高）
function App() {
  return (
    <div>
      <Welcome name="小明" />
      <Welcome name="小红" />
      <Welcome name="小刚" />
    </div>
  );
}
```

输出结果：
```
欢迎你，小明！
欢迎你，小红！
欢迎你，小刚！
```

三个欢迎语用的是同一个组件，只传了不同的名字（数据）。如果要改欢迎语的样式，只改 `Welcome` 组件一处就行。

## React 和你改 Shopify 模板的关系

| | Liquid（Shopify 模板） | React |
|:---|:---|:---|
| 出生年份 | 2006 | 2013 |
| 在哪运行 | **服务端**（Shopify 服务器渲染好发给你） | **浏览器端**（用户浏览器执行） |
| 干什么 | 把数据填进 HTML 模板 | 管理页面上的复杂交互 |
| 类比 | 印刷报纸——印好就不能改了 | 手机 App——随时响应点击 |
| 你能不能混用 | ✅ Shopify 支持在 `.liquid` 里嵌入 React 组件 | 用 Shopify Hydrogen（React 框架） |

**对你的实际意义：**
- 你现在改 `.liquid` 文件，用的是 **Liquid**——它在服务端把商品数据填进 HTML
- React 是**另一个层面**的工具，管的是浏览器里的交互
- 如果你以后想建更复杂的 Shopify 商店（实时购物车、动态筛选），可以考虑学 React → 然后用 Shopify 的 Hydrogen 框架

## 常见误解

- **❌ "React 是一种编程语言"** — 不是，它是 **JavaScript 的一个库**（一套现成的工具函数）。你写 React 本质上还是在写 JavaScript。
- **❌ "React 等于 HTML"** — JSX 长得像 HTML，但它会被编译成 JavaScript。而且 JSX 能写 JavaScript 逻辑（循环、条件判断），HTML 不行。
- **❌ "学 React 前必须先学完 JavaScript"** — 不需要。懂基础的变量、函数、对象就行，边用边学。
- **❌ "React 和 Shopify 无关"** — Shopify 有自己的 React 框架叫 [Hydrogen](https://shopify.dev/hydrogen)，还支持在 Liquid 模板里嵌入 React 组件。

## 相关概念

- [HTML（网页的骨架）](./HTML（网页的骨架）.md) — React 最终产出的是 HTML，HTML 是浏览器的母语
- [TypeScript](./../编程语言基础/TypeScript.md) — 很多 React 项目现在用 [TypeScript](./../编程语言基础/TypeScript.md) 写，给 JavaScript 加类型
- JavaScript — React 的基础语言，建议先懂基础再看 React
- [JSON](./../数据格式与配置/JSON.md) — React 组件之间传数据经常用类似 [JSON](./../数据格式与配置/JSON.md) 的对象结构
- [API](./../网络与http/API.md) — React 应用经常通过 API 获取数据

## 我还想继续弄懂的问题

- React 组件和 Liquid 的 snippet（代码片段）有什么区别和相似？
- 用 React 写一个"加入购物车"按钮，和用纯 JavaScript 写有什么区别？
- Shopify Hydrogen 是什么？我必须学 React 才能用它吗？
- React、Vue、Angular 有什么区别？我应该从哪个开始？

## 相关来源

- [React 官方文档](https://react.dev/) — 有中文版，官方教程非常亲民
- [React 新手教程（官方）](https://react.dev/learn) — 从零开始的交互式教程
- [Shopify Hydrogen 文档](https://shopify.dev/hydrogen) — Shopify 的 React 框架
