import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 所有内容集合仅从 content/public/ 读取（公开源）。
// 私人内容位于 content/private/（.gitignore 排除），永不进入构建。
const base = 'content/public';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: `./${base}/projects` }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    status: z.enum(['进行中', '已完成', '暂停', '实验中']).default('进行中'),
    featured: z.boolean().default(false),
    cover: z.string().optional(),
    stack: z.array(z.string()).default([]),
    link: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const knowledge = defineCollection({
  loader: glob({ pattern: '**/*.md', base: `./${base}/knowledge` }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: `./${base}/journal` }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    mood: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const growth = defineCollection({
  loader: glob({ pattern: '**/*.md', base: `./${base}/growth` }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    year: z.number(),
    category: z.enum(['里程碑', '阶段目标', '年度总结', '已完成']),
    description: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, knowledge, journal, growth };
