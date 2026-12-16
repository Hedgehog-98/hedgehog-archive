---
title: 'Hedgehog Archive 个人数字档案馆'
description: '用 Astro 搭建的个人档案馆，统一沉淀知识、项目、日志与成长记录。Think. Build. Document. Grow.'
date: 2026-12-16
category: '工具与工程'
tags: ['Astro', 'TypeScript', '个人网站']
status: '进行中'
featured: true
cover: '/brand/cover-project-hedgehog.svg'
stack: ['Astro', 'TypeScript', 'Markdown', 'GitHub Actions']
draft: false
---

Hedgehog Archive 是这座网站的本体：一个把「思考、创造、记录、成长」四条线索收拢到一起的个人数字档案馆。

## 为什么做这件事

信息散落在笔记、聊天记录和各种云盘里，时间一长就失去了上下文。我希望有一个稳定的地方，用统一的结构把公开的知识与作品沉淀下来，同时把私人内容严格隔离在外。

## 设计原则

- **静态优先**：无数据库、无登录、无服务端 API，内容即文件。
- **内容安全**：默认私有，只有明确公开的内容才进入构建产物。
- **编辑部视觉**：克制、留白、细线、内容优先，不做花哨装饰。

## 技术栈

| 层面 | 选型                           |
| :--- | :----------------------------- |
| 框架 | Astro 7 + TypeScript strict    |
| 内容 | Markdown + Content Collections |
| 搜索 | Pagefind                       |
| 部署 | GitHub Actions + GitHub Pages  |

这是一个长期项目，会持续迭代。
