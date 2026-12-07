---
type: concept
status: active
created: 2026-05-03
updated: 2026-05-03
tags:
  - code-pattern
  - python
---

# 代码模式：写入 markdown 文件

## 适用场景

当你想把程序生成的内容保存成 `.md` 文件时。

## 代码

```python
from pathlib import Path

output_path = Path("output.md")
text = "# 标题\n\n这里是内容。"
output_path.write_text(text, encoding="utf-8")
```

## 每部分在干什么

- `output_path`：目标输出文件
- `text`：要写入的文本内容
- `write_text(...)`：把字符串写进文件

## 哪些地方可以替换

- `output.md` 可以换成别的输出路径
- `text` 可以换成模型生成结果

## 相关概念

- [文件路径（file path）](./../01-basics/命令行与文件系统/文件路径（file path）.md)
- Markdown
- [directory 术语卡](./../08-glossary/编程基础术语.md)
