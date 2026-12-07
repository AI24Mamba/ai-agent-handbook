---
type: concept
status: active
created: 2026-05-03
updated: 2026-05-03
source_count: 0
tags:
  - basics
  - coding
---

# 函数（function）

## 一句话解释

函数是一段可以反复调用的代码，用来完成一个具体任务。

## 它到底是什么

当一段操作以后还会重复用到时，就可以把它包成函数。这样代码更清楚，也不用每次重写一遍。

函数通常会接收输入，然后做处理，最后返回结果。

## 为什么重要

- 现代代码几乎都是由很多函数拼起来的
- 调用 API、处理文本、读取文件，通常都会被写成函数
- 看懂函数，才能真正开始读项目代码

## 最小例子

```python
def greet(name):
    return "Hello, " + name
```

这个函数接收一个 `name`，然后返回一段问候语。

## 常见误解

- 函数不是只有很复杂的代码才配写
- 函数不是“执行一次就没了”，而是可以被反复调用

## 相关工具或对象

- [参数（parameter）](./参数（parameter）.md)
- [返回值（return value）](./返回值（return value）.md)
- [变量（variable）](./变量（variable）.md)

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- 函数和方法（method）有什么区别？
