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

# 参数（parameter）

## 一句话解释

参数是函数预留的输入位置，用来告诉函数“你要处理什么”。

## 它到底是什么

函数常常不是写死处理同一个东西，而是接收外部传进来的内容。这个输入位置就叫参数。

很多教程会同时提到 `parameter` 和 `argument`。

- `parameter` 更偏向“函数定义时写的输入位置”
- `argument` 更偏向“调用函数时实际传进去的值”

初学阶段先把它们理解成“传给函数的输入”也可以。

## 为什么重要

- 看函数签名时，最先要看的就是参数
- AI 代码里模型名、温度、提示词、文件路径，很多都是通过参数传进去的

## 最小例子

```python
def greet(name):
    return "Hello, " + name
```

这里的 `name` 就是参数。

## 常见误解

- 参数不是函数内部自己生成的数据，而是外部传进来的
- 一个函数可以没有参数，也可以有多个参数

## 相关工具或对象

- [函数（function）](./函数（function）.md)
- [返回值（return value）](./返回值（return value）.md)

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- 默认参数和关键字参数是什么意思？
