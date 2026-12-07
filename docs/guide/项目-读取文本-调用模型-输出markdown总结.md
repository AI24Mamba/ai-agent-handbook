---
type: synthesis
status: active
created: 2026-05-03
updated: 2026-05-03
tags:
  - project
  - beginner
  - ai
---

# 项目：读取文本 -> 调用模型 -> 输出 markdown 总结

## 项目目标

做一个最小 AI 学习项目：

1. 读取一个本地文本文件
2. 把文本发给模型
3. 让模型输出总结
4. 把总结保存成 markdown 文件

这个项目的重点不是做一个完美产品，而是让你第一次把“文件 + API + 输出文件”完整串起来。

## 为什么先做这个项目

因为它足够小，但又能真实碰到 AI 开发里最常见的几个部分：

- 本地文件
- [Python](./../07-tools/Python.md) 脚本
- API 调用
- 环境变量
- 输出结果保存

如果你把这个项目做通，你就已经跨过了“只会聊天，不会写 AI 程序”的那道坎。

## 开始前你需要准备什么

### 你至少要有

- 一个 [Python](./../07-tools/Python.md) 环境
- 一个可用的 API key
- 一个文本文件，例如 `input.txt`
- 一个新建好的小项目文件夹

### 你先不用追求的东西

- 不用一开始就学框架
- 不用先搞数据库
- 不用先做网页界面

## 推荐的最小项目结构

```text
text-summary-project/
  input.txt
  output.md
  app.py
  .env
```

### 每个文件是干什么的

- `input.txt`: 你要总结的原始文本
- `output.md`: 模型生成的总结结果
- `app.py`: 你的主程序
- `.env`: 放 API key

## 最小实现思路

### 第 1 步：读取输入文件

先把 `input.txt` 读进程序。

可参考：[代码模式：读取文本文件](./../04-code-patterns/代码模式：读取文本文件.md)

### 第 2 步：准备 prompt

给模型一个简单明确的任务，例如：

```text
请把下面内容总结成 3 个要点，并输出为 markdown 列表：
```

### 第 3 步：调用模型 API

把文本和 prompt 一起发给模型。

可参考：[代码模式：发送最小 API 请求](./../04-code-patterns/代码模式：发送最小 API 请求.md)

### 第 4 步：保存输出结果

把模型返回内容写入 `output.md`。

可参考：[代码模式：写入 markdown 文件](./../04-code-patterns/代码模式：写入 markdown 文件.md)

## 一个更完整的最小代码骨架

下面这段代码不是绑定某个特定 SDK 的最终标准答案，而是帮助你看清完整流程。

```python
from pathlib import Path
import os

from dotenv import load_dotenv


def read_input_file(file_path: str) -> str:
    return Path(file_path).read_text(encoding="utf-8")


def build_prompt(content: str) -> str:
    return "请把下面内容总结成 3 个要点，并输出为 markdown 列表：\n\n" + content


def call_model(prompt: str) -> str:
    load_dotenv()
    api_key = os.getenv("OPENAI_API_KEY")

    if not api_key:
        raise ValueError("API key missing")

    # 这里先用占位返回值表示模型结果。
    # 你后续可以换成真实的 SDK 或 HTTP 请求。
    return "- 要点 1\n- 要点 2\n- 要点 3"


def write_output(file_path: str, text: str) -> None:
    Path(file_path).write_text(text, encoding="utf-8")


def main() -> None:
    content = read_input_file("input.txt")
    prompt = build_prompt(content)
    result = call_model(prompt)
    write_output("output.md", result)


if __name__ == "__main__":
    main()
```

## 你应该先看懂哪几个函数

- `read_input_file`: 负责输入
- `build_prompt`: 负责组织任务说明
- `call_model`: 负责调用模型
- `write_output`: 负责输出结果
- `main`: 把整个流程串起来

## 推荐的实际动手顺序

1. 先只实现读取文件
2. 再把输出先写死成一个假结果，确认 `output.md` 能生成
3. 最后再接真实 API

这样做的好处是：

- 你更容易定位问题
- 不会把“文件问题”和“API 问题”混在一起
- 更适合新手调试

## 如果你要接真实 OpenAI API

你至少要搞清楚这几件事：

- API key 放在哪里
- 用 SDK 还是直接发 [HTTP](./../01-basics/网络与http/HTTP.md) 请求
- 模型返回的内容在哪个字段里
- 最终怎么把文本提取出来写入文件

## 最容易出错的地方

### 1. 文件路径错了

常见报错：[FileNotFoundError：No such file or directory](./../05-troubleshooting/FileNotFoundError：No such file or directory.md)

### 2. API key 没加载成功

常见报错：[API key missing](./../05-troubleshooting/API key missing.md)

### 3. 认证失败

常见报错：[401 Unauthorized](./../05-troubleshooting/401 Unauthorized.md)

### 4. 返回内容不是你以为的格式

这时要重点检查：

- 响应原文
- [JSON](./../01-basics/数据格式与配置/JSON.md) 结构
- 你取字段的方式

## 最小验证标准

只要达到下面 4 点，这个项目就算第一次做通：

- 能成功读取 `input.txt`
- 能构造 prompt
- 能拿到模型输出或模拟输出
- 能把结果写入 `output.md`

## 用到了哪些知识

- [文件路径（file path）](./../01-basics/命令行与文件系统/文件路径（file path）.md)
- [Python](./../07-tools/Python.md)
- [OpenAI API](./../07-tools/OpenAI API.md)
- [Prompt](./../02-ai-concepts/llm-基础/Prompt.md)
- [JSON](./../01-basics/数据格式与配置/JSON.md)
- [代码模式：读取文本文件](./../04-code-patterns/代码模式：读取文本文件.md)
- [代码模式：发送最小 API 请求](./../04-code-patterns/代码模式：发送最小 API 请求.md)
- [代码模式：写入 markdown 文件](./../04-code-patterns/代码模式：写入 markdown 文件.md)

## 过程中遇到的问题

- 可能会遇到 `[FileNotFoundError：No such file or directory](./../05-troubleshooting/FileNotFoundError：No such file or directory.md)`
- 可能会遇到 `[API key missing](./../05-troubleshooting/API key missing.md)`
- 可能会遇到 `[401 Unauthorized](./../05-troubleshooting/401 Unauthorized.md)`
- 可能会遇到 `[ImportError：cannot import name ...](./../05-troubleshooting/ImportError：cannot import name ....md)`
- 可能会遇到 `[ModuleNotFoundError：No module named ...](./../05-troubleshooting/ModuleNotFoundError：No module named ....md)`

## 我最后学会了什么

- 一个最小 AI 脚本通常由“输入、调用、输出”三步组成
- 只要把文件、API、输出文件打通，就已经是在做真正的 AI 小项目了
- 学习 AI 代码，不一定要先做聊天机器人，先做最小工作流更适合新手

## 你做完后应该补回知识库的内容

- 你实际写出来的 `app.py` 版本
- 你遇到的真实报错
- 你最后能跑通的命令
- 你自己改过的 prompt
- 你觉得最难懂的 3 个点

## 一个最小流程图

```text
读取文本文件 -> 发送给模型 -> 得到总结 -> 写入 output.md
```

## 下一步

- 给这个项目加命令行参数
- 把 prompt 单独抽出来
- 记录运行日志
- 让输出格式更稳定
- 把它改成支持读取多个文件
- 让输出文件名自动带日期
