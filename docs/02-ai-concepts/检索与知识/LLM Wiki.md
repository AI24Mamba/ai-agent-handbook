---
type: synthesis
status: active
created: 2026-05-03
updated: 2026-05-03
source_count: 1
source_files:
  - 01 Raw Sources/Articles/karpathy-llm-wiki.md
tags:
  - llm-wiki
  - knowledge-base
  - obsidian
  - llm
---

# LLM Wiki

## Summary

LLM Wiki is a pattern for building a persistent, compounding markdown knowledge base maintained by an LLM. Instead of answering questions by re-deriving knowledge from raw documents every time, the agent continuously compiles information from sources into an interlinked wiki layer.

## Core Idea

- Raw sources remain the immutable source of truth.
- A markdown wiki sits between sources and future queries.
- The agent updates the wiki incrementally as new sources are added.
- Useful query outputs can also be written back into the vault.
- The result is cumulative knowledge rather than repeated retrieval from scratch.

## Three Layers

### Raw Sources

- Curated inputs such as articles, papers, images, notes, and transcripts.
- Stored as immutable files.

### Wiki

- LLM-generated and LLM-maintained markdown pages.
- Includes summaries, entity pages, concept pages, comparisons, and syntheses.

### Schema

- A rules file such as AGENTS that defines structure and workflows.
- Keeps future sessions consistent and operationally disciplined.

## Main Operations

### Ingest

- Read a new source.
- Create a source note.
- Update related wiki pages.
- Refresh links, index, and log.

### Query

- Search the existing wiki first.
- Synthesize answers from curated pages.
- Save durable answers back into the vault.

### Lint

- Check for contradictions, stale claims, orphan pages, missing links, and data gaps.

## Why It Matters

The maintenance burden is what usually kills knowledge bases. An LLM can handle repetitive maintenance work such as cross-linking, updates, and consistency checks across many files, which makes a living wiki more realistic to sustain.

## Tooling Notes

- [Obsidian](./../../07-tools/Obsidian.md) acts as the browsing and editing environment.
- [Obsidian](./../../07-tools/Obsidian.md) Clipper helps capture web content into markdown.
- Graph view helps inspect structure and orphan pages.
- Search tooling can be added later if `index.md` becomes insufficient.

## Source

- [02 Wiki/Sources/Karpathy LLM Wiki Gist](./../../appendix/Karpathy LLM Wiki Gist.md)

## Related Pages

- How This Vault Works
- index
- open_questions
