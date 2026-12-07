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

# 返回值（return value）

## 一句话解释

返回值就是函数执行完后交回来的结果。

## 它到底是什么

函数做完事情后，常常会产出一个结果，比如一段文本、一个数字、一个列表、一个 JSON 对象。这个结果可以用 `return` 交回去给外部继续使用。

## 为什么重要

- 不理解返回值，就很难看懂“前一个函数的结果怎样传给下一个函数”
- AI 程序里模型输出、解析结果、文件内容，很多都会作为返回值流动

## 最小例子

```python
def add(a, b):
    return a + b
```

这个函数的返回值是 `a + b` 的结果。

## 常见误解

- `print` 不是返回值，`print` 只是打印出来
- 一个函数可以没有明确返回值，但这通常意味着它更偏向“执行动作”

## 相关工具或对象

- [函数（function）](./函数（function）.md)
- [参数（parameter）](./参数（parameter）.md)

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- `return` 和 `print` 在实际项目里分别什么时候用？
