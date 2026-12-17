---
title: 'VSCode 片段唤不出来：一次被截图推翻三次的诊断'
description: '自定义 .code-snippets 在 Markdown 里始终不触发补全。真正的根因不是前缀格式、不是路径、不是信任设置，而是 Markdown 默认关闭了 quickSuggestions。'
date: 2026-12-17
category: '技术开发'
tags: ['VSCode', '效率工具', '问题排查']
featured: false
cover: '/brand/cover-article-b-dotgrid.svg'
draft: false
---

这篇记录一次真实排查：给项目写好 Markdown 内容模板片段后，在编辑器里怎么都唤不出来，先后给出三个错误判断，最后靠一张截图定位到真正的原因。

## TL;DR

VSCode 片段不触发，**先怀疑语言默认设置，而不是片段本身**。

- Markdown 语言默认 `editor.quickSuggestions` 为关闭，输入前缀不会自动弹补全
- 判定片段是否加载，用 `Insert Snippet` 命令，不要靠「打字有没有弹出」
- 修复只需两条工作区设置：打开 `quickSuggestions` 并关闭 `wordBasedSuggestions`
- 片段文件与设置文件必须一起提交，否则别人拉下来依旧用不了

## 背景

项目有四个内容集合（知识文章、日志、项目档案、成长记录），每篇的 Frontmatter 字段不同，靠 Zod Schema 校验。手写容易漏字段，于是在 `.vscode/hedgehog.code-snippets` 里写了四个片段，前缀规划为 `hhknowledge`、`hhjournal`、`hhproject`、`hhgrowth`。

预期行为：在 `.md` 里输入前缀，弹出补全，回车展开完整骨架。

实际行为：什么都不弹。

## 诊断过程

### 第一轮：怀疑连字符

前缀原本写作 `hh-knowledge`。当时的推断是：VSCode 默认 `editor.wordSeparators` 包含 `-`，输入 `hh-knowledge` 时 `-` 会被当作单词分隔符，当前词被重置为 `knowledge`，无法与片段前缀匹配。

推断本身有理，于是把所有前缀改成无连字符形式，并保留连字符版作为兼容别名。

**结果：仍然唤不出来。这个推断被证伪。**

### 第二轮：怀疑注册与格式

把片段文件改成「最大兼容格式」——`prefix` 由数组改字符串、片段名去掉中文与破折号改纯 ASCII、去掉 `scope` 字段，并复制一份到用户级片段目录兜底，另加一个极简诊断片段 `hhtest` 用于区分「加载失败」与「body 内容问题」。

**结果：仍然唤不出来。**

这里有个副作用值得记录：因为同时存在工作区级和用户级两份内容相同的片段文件，`Insert Snippet` 列表里出现了重复条目。诊断期间引入的「兜底」反而污染了证据。

### 决定性证据

用户截了一张图：在命令面板执行 `Insert Snippet`（中文界面为「选择代码段」）后，列表里 `hhgrowth`、`hhjournal`、`hhknowledge`、`hhproject`、`hhtest` 五个片段**全部在列**，描述文字也正确显示。

这一张图同时否定了前两轮的全部假设：

| 此前的怀疑 | 截图给出的结论 |
| :--- | :--- |
| 片段路径不对 | 能列出，说明路径与加载都正常 |
| JSON 格式有问题 | 能解析出描述，说明结构合法 |
| 前缀格式不兼容 | 片段已注册，前缀写法不是障碍 |
| 工作区未被信任 | 工作区片段生效，说明信任正常 |

结论：**片段一直加载正常，问题在触发环节。**

### 真正的根因

VSCode 对 Markdown 语言**默认关闭** `editor.quickSuggestions`。这是长期存在的设计行为（对应 upstream issue #1617），官方文档对 Markdown 片段的说明也只提到「按 `Ctrl+Space` 唤出」。

于是在 Markdown 文件里「输入前缀等补全」这个动作，从一开始就不会发生。之前那个文件里只剩下一行字面文本 `hhknowledge`，正是因为它被当成普通文字输入了。

顺带解释了另一个现象：当时按 `⌘.` 弹出的是 markdownlint 与 cSpell 诊断——没有补全触发时，`⌘.` 走的是 Quick Fix 通道，而不是补全通道。

## 修复

新增 `.vscode/settings.json`：

```json
{
  "[markdown]": {
    "editor.quickSuggestions": {
      "other": true,
      "comments": false,
      "strings": true
    },
    "editor.wordBasedSuggestions": "off"
  }
}
```

两个键各有作用：

| 设置 | 作用 | 不设的后果 |
| :--- | :--- | :--- |
| `editor.quickSuggestions` | 开启 Markdown 自动补全 | 输入前缀完全不触发 |
| `editor.wordBasedSuggestions: "off"` | 关闭「基于文档单词」的建议 | 打任何字都冒出正文词汇，片段被淹没 |

改完需 `Developer: Reload Window` 重载，工作区设置才生效。

同时删掉了用户级目录的那份副本，消除重复条目。

## 可复用的判断顺序

下次片段唤不出来，按这个顺序查，能省掉大量试错：

1. **先验加载，再验触发**。执行 `Insert Snippet`，看片段是否在列表里。在 = 加载正常，问题在触发；不在 = 加载失败，去查路径与 JSON。
2. **查语言默认设置**。Markdown、LaTeX 等语言的 `quickSuggestions` 默认可能为关闭，需要按语言覆盖。
3. **查前缀是否含分隔符**。`-`、空格等字符会被 `editor.wordSeparators` 切断当前词，前缀优先用纯字母或下划线。
4. **查重复来源**。同名片段放在工作区与用户目录两处会产生重复条目，诊断时要保持单一来源。
5. **改完必重载**。新增片段文件与工作区设置都不会热生效。

## 一点反思

这次排查的价值不在「最后找到了什么」，而在「三个错误判断为什么都能成立」：

- 第一轮推断有技术依据，但依据的是通用规则，没有针对具体语言验证
- 第二轮「最大兼容化」看似稳妥，实际上是在假设错误的前提下做加固，同时引入了重复文件的副作用
- 直到出现一个**直接观察加载结果**的证据，假设才被推翻

真正的分水岭不是更努力地猜，而是换一个能证伪假设的观察方式。截图里那份 `Insert Snippet` 列表，比任何推断都有效。