---
type: query
status: active
created: 2026-05-03
updated: 2026-05-03
tags:
  - error
  - python
---

# ModuleNotFoundError：No module named ...

## 报错原文

```text
ModuleNotFoundError: No module named 'xxx'
```

## 发生场景

- Python 运行脚本时
- 刚 clone 一个项目后第一次启动时
- 明明装过包，但代码还是说找不到模块时

## 原因

常见原因有：

- 这个包根本没安装
- 包装在了别的 Python 环境里
- 虚拟环境没有激活
- 模块名和安装包名不是同一个词

## 解决方法

1. 先确认当前是不是在正确的虚拟环境里。
2. 查看项目 README，确认应该安装哪些依赖。
3. 重新安装对应包，例如：

```text
pip install requests
```

4. 如果项目有 `requirements.txt`，优先按项目方式安装。

## 下次怎么避免

- 每个项目单独用虚拟环境
- 先看 README 再运行
- 不要混用多个 Python 环境

## 相关页面

- [虚拟环境（virtual environment）](./../01-basics/依赖与包管理/虚拟环境（virtual environment）.md)
- [依赖（dependency）](./../01-basics/依赖与包管理/依赖（dependency）.md)
- [包（package）](./../01-basics/依赖与包管理/包（package）.md)
- README
