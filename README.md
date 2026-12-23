# CodingBase

A course-independent Jupyter Book 2 knowledge base for programming and computational problem-solving, initially supporting CS1010HS. 102 core topic readings and 12 supplementary inquiry readings, organised into four domains. Drafts await editorial and technical release checks.

## Local preview

Node.js 22; same pinned builder as [DSA Concepts](https://github.com/wcchin/dsa-concepts).

```bash
npm install -g jupyter-book@2.1.7
jupyter-book start
```

Static HTML: `jupyter-book build --html`.

## Publish

Select Settings → Pages → Source → GitHub Actions. Push to main or manually run Publish book. The workflow uses the repository name as BASE_URL.

## Editorial guide

See the [Content Authoring Guide](planning/content-authoring-guide.md), [topic inventory](planning/topic-inventory.md), [status](planning/status.md) and [topic template](templates/topic.md). Do not include private course materials or assessment solutions. Licensing to be confirmed by the author.
