---
type: query
status: active
created: 2026-05-03
updated: 2026-05-03
tags:
  - error
  - python
---

# ImportError：cannot import name ...

## 报错原文

```text
ImportError: cannot import name 'xxx' from 'yyy'
```

## 发生场景

- Python 导入模块时
- 库版本不同导致接口变了时
- 文件名和模块名冲突时

## 原因

常见原因有：

- 你导入的名字根本不存在
- 库版本变了，旧写法失效
- 目录里有同名文件把真正模块挡住了

## 解决方法

1. 先检查导入语句有没有拼错。
2. 看官方文档或 README，确认正确导入方式。
3. 检查当前目录是否有同名文件，例如 `requests.py` 这种。
4. 确认依赖版本是否与教程一致。

## 下次怎么避免

- 不要给自己的文件起常见库名
- 跟着项目 README 的版本要求走
- 报错时先看“from 哪个模块 import 哪个名字”

## 相关页面

- [依赖（dependency）](./../01-basics/依赖与包管理/依赖（dependency）.md)
- README
- [Python](./../07-tools/Python.md)
