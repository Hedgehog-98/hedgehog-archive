---
title: '用 Astro Content Collections 管理结构化内容'
description: '从 Content Layer 的 glob loader 到 Frontmatter Schema 校验，记录用 Astro 管理 Markdown 内容集合的关键实践。'
date: 2026-12-12
updated: 2026-12-16
category: '技术开发'
tags: ['Astro', 'TypeScript', 'Markdown']
featured: false
cover: '/brand/cover-article-b-dotgrid.svg'
draft: false
---

Astro 的 Content Collections 把「一堆 Markdown 文件」变成有类型、可校验的数据源。

## Content Layer 与 glob loader

新版 Astro 使用 Content Layer API。在 `src/content.config.ts` 中为每个集合配置 loader：

```ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const knowledge = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/public/knowledge' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
  }),
});
```

`base` 指向公开内容目录，私人内容从物理路径上就被排除在构建之外。

## Schema 是内容质量的守门员

所有 Frontmatter 都经过 Zod 校验。字段缺失或类型错误会在构建阶段直接报错，而不是等到线上才发现页面错乱。

## 内容隔离

默认私有、显式公开。公开集合只读取 `content/public/`，私人内容放在仓库外的 `content/private/`，并用 `.gitignore` 排除。绝不在浏览器端用 `status: private` 假装隔离——那是自欺欺人。
