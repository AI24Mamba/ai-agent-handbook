---
type: source
status: active
created: 2026-05-03
updated: 2026-05-03
source_files:
  - 01 Raw Sources/Articles/karpathy-llm-wiki.md
tags:
  - source
  - llm-wiki
  - karpathy
---

# Karpathy LLM Wiki Gist

## Summary

This source describes a pattern for using an LLM to maintain a persistent markdown wiki as the core artifact of a personal or team knowledge base.

## Key Points

- Typical RAG systems rediscover knowledge on each query.
- A maintained wiki layer accumulates synthesis over time.
- The human curates sources and asks questions.
- The LLM performs summarization, cross-referencing, and maintenance.
- [Obsidian](./../07-tools/Obsidian.md) is a practical interface for browsing the resulting vault.
- `index.md` and `log.md` are useful lightweight navigation and chronology tools.

## Architecture From The Source

- Raw sources
- Wiki
- Schema

## Operational Concepts

- Ingest
- Query
- Lint

## Notable Tooling Mentioned

- [Obsidian](./../07-tools/Obsidian.md) Web Clipper
- local image downloads
- [Obsidian](./../07-tools/Obsidian.md) graph view
- Marp
- Dataview
- git
- optional markdown search tools such as qmd

## Related Pages

- [02 Wiki/Syntheses/LLM Wiki](./../02-ai-concepts/检索与知识/LLM Wiki.md)
- How This Vault Works
