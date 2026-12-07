---
type: query
status: active
created: 2026-05-03
updated: 2026-05-03
tags:
  - error
  - file
---

# FileNotFoundError：No such file or directory

## 报错原文

```text
FileNotFoundError: [Errno 2] No such file or directory
```

## 发生场景

- 读取文件时
- 写入文件到不存在的目录时
- 命令行运行位置不对时

## 原因

程序要找的文件路径不对，或者当前运行目录和你以为的不一样。

## 解决方法

1. 检查文件是否真的存在。
2. 检查路径是不是写错了。
3. 注意相对路径是“相对当前运行位置”，不是相对你眼睛看到的文件位置。
4. 如果是写文件，先确认父目录存在。

## 下次怎么避免

- 多打印或确认当前工作目录
- 尽量把路径写清楚
- 对初学项目，先少用太复杂的相对路径

## 相关页面

- [文件路径（file path）](./../01-basics/命令行与文件系统/文件路径（file path）.md)
- [命令行（command line）](./../01-basics/命令行与文件系统/命令行（command line）.md)
- [directory 术语卡](./../08-glossary/编程基础术语.md)
