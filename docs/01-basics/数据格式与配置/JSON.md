---
type: concept
status: active
created: 2026-05-03
updated: 2026-05-24
source_count: 0
tags:
  - basics
  - data
---

# JSON

## 一句话解释

JSON 是一种用文本表示结构化数据的常见格式。

## 它到底是什么

程序之间经常需要交换数据，比如 API 返回结果、配置文件、模型输出。为了让不同程序都看得懂，就需要一种统一格式。JSON 就是最常见的一种。

它通常长得像"键和值"的组合。

## 为什么重要

- 几乎所有 AI API 都会返回 JSON 或类似 JSON 的结构
- 很多配置文件、前后端通信、日志系统都会用到 JSON
- 如果看不懂 JSON，就很难读懂很多教程和接口文档

## 最小例子

```json
{
  "model": "gpt-4.1",
  "temperature": 0.2
}
```

这里有两个键：`model` 和 `temperature`。

## AI 开发中常见的 JSON 文件

学 AI 时会遇到各种各样的 JSON 文件，它们本质都是 JSON 格式，但用途不同：

| 文件名              | 用途              | 说明                     |
| ---------------- | --------------- | ---------------------- |
| `launch.json`    | VS Code 调试配置    | 定义如何运行和调试代码（传参、设环境变量等） |
| `evals.json`     | AI 模型评估         | 存放测试问题和标准答案，用来评测模型表现   |
| `metadata.json`  | 数据集描述           | 描述数据集的字段含义、来源、版本、样本数等  |
| `config.json`    | 模型/训练配置         | 超参数配置（学习率、批次大小、模型名称等）  |
| `tokenizer.json` | 分词器配置           | 分词器的词汇表和合并规则，供模型文本编码用  |
| `package.json`   | Node.js 项目配置    | 依赖列表、脚本命令、项目元数据        |
| `tsconfig.json`  | TypeScript 编译配置 | TypeScript 编译选项和项目设置   |

## 实战场景：它们是怎么被用起来的

### launch.json — 调试一个 LLM 调用脚本

你在写一个调用 [OpenAI API](./../../07-tools/OpenAI API.md) 的 Python 脚本，想在 [VS Code](./../../07-tools/VS Code.md) 里按 F5 直接调试，但需要传 API Key 和模型名称。这时你建一个 `launch.json`：

```json
{
    "version": "0.2.0",
    "configurations": [
        {
            "name": "调试 LLM 调用",
            "type": "python",
            "request": "launch",
            "program": "${workspaceFolder}/query_llm.py",
            "args": ["--model", "gpt-4.1", "--temperature", "0.5"],
            "env": {"OPENAI_API_KEY": "${env:OPENAI_API_KEY}"}
        }
    ]
}
```

然后你在 `query_llm.py` 里设个断点，按 F5 — VS Code 就会带着这些参数运行你的脚本，你可以在断点处查看 `response` 变量到底是什么结构。

### evals.json — 测试模型回答质量

你刚调好一个 prompt，想知道模型是不是每次都答对。你写一批测试用例：

```json
[
    {
        "input": "法国的首都是什么？",
        "expected": "巴黎"
    },
    {
        "input": "1+1等于几？",
        "expected": "2"
    },
    {
        "input": "鲁迅为什么说晚安？",
        "expected": ""
    }
]
```

然后写一个 Python 脚本，逐条把 `input` 发给模型，把模型回答和 `expected` 对比，统计正确率。这个 JSON 就是你的"考卷"，`evals.json` 由此得名。

### metadata.json — 数据集说明卡片

你从 Hugging Face 下载了一个数据集，文件夹里有一个 `metadata.json`：

```json
{
    "dataset_name": "medical_qa_zh",
    "version": "2.1.0",
    "language": "zh",
    "total_samples": 15000,
    "fields": {
        "question": "患者提问，string",
        "answer": "医生回答，string",
        "department": "科室分类，可选值: [内科, 外科, 儿科, 眼科]"
    },
    "source": "爬取自三甲医院公开问答",
    "license": "CC-BY-4.0",
    "created_date": "2026-03-15"
}
```

你在训练或评估模型之前，先看这个文件就知道：有多少条数据、每列什么意思、能不能商用。

### config.json — 模型训练参数

你用 LLamaFactory 或 Hugging Face Trainer 微调一个模型，训练参数写在 `config.json` 里：

```json
{
    "model_name": "Qwen2.5-7B",
    "learning_rate": 2e-5,
    "batch_size": 4,
    "num_epochs": 3,
    "max_seq_length": 2048,
    "lora_r": 16,
    "lora_alpha": 32,
    "output_dir": "./fine_tuned_model"
}
```

训练脚本启动时读取这个文件，按里面的值设置优化器、学习率、LoRA 参数。改参数只需要改 JSON，不用碰代码。

### tokenizer.json — 模型怎么"看"文字

你下载一个开源模型（如 Qwen、LLama），模型文件夹里附带 `tokenizer.json`。它长这样（实际内容巨大，动辄几万行）：

```json
{
    "model": {
        "type": "BPE",
        "vocab": {
            "的": 1203,
            "是": 2456,
            "人工智能": 37821
        },
        "merges": ["人 工", "人工 智能"]
    }
}
```

当你对模型说"人工智能"，模型先查 tokenizer，把"人工智能"编码成数字 `37821`，模型内部只处理数字，输出时再解码回文字。

### package.json — 一个 AI 项目的"名片"

你克隆了一个 AI demo 项目，第一件事就看 `package.json`：

```json
{
    "name": "ai-chat-demo",
    "scripts": {
        "dev": "next dev",
        "build": "next build",
        "start": "next start"
    },
    "dependencies": {
        "next": "^15.0.0",
        "openai": "^4.0.0",
        "langchain": "^0.3.0"
    }
}
```

然后在终端运行 `npm install`，npm 就会读这个文件，把 `openai`、`langchain` 等依赖全下载下来。`scripts` 里定义了快捷命令，比如 `npm run dev` 相当于执行 `next dev`。

### tsconfig.json — 控制 .ts 如何编译成 .js

你在写一个 VS Code 扩展（用 [TypeScript](./../编程语言基础/TypeScript.md)），项目根目录有：

```json
{
    "compilerOptions": {
        "target": "ES2022",
        "module": "commonjs",
        "outDir": "./dist",
        "strict": true,
        "esModuleInterop": true
    },
    "include": ["src/**/*"]
}
```

当你运行 `tsc` 或按 `Ctrl+Shift+B` 编译时，TypeScript 编译器按这个配置决定：输出 ES2022 语法、输出到 `dist/` 文件夹、启用严格类型检查。

## 总结规律

这些 JSON 文件的核心套路是**把配置/数据从代码里抽出来，单独放到一个 JSON 文件里**。好处是：

- **改配置不用改代码** — 调学习率、换模型名，改 JSON 就行
- **人和程序都能读** — 打开看一眼就知道是什么
- **标准化** — 不同工具之间用同一种格式交换数据，不用各自发明一套

## 常见误解

- JSON 不是编程语言，它是数据格式
- JSON 看起来像 [Python](./../../07-tools/Python.md) 字典，但两者不是完全一回事

## 相关工具或对象

- [API](./../网络与http/API.md)
- [VS Code](./../../07-tools/VS Code.md)
- [TypeScript](./../编程语言基础/TypeScript.md)
- [环境变量（environment variable）](./环境变量（environment variable）.md)
- [JSON 术语卡](./../../08-glossary/工程与工具术语.md)

## 相关来源

- 暂无

## 我还想继续弄懂的问题

- JSON 和 [Python](./../../07-tools/Python.md) 字典具体有什么区别？
