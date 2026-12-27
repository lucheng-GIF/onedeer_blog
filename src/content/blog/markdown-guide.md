---
title: 'Markdown 排版示例'
description: '展示标题、列表、代码块、引用、表格等常用 Markdown 写法。'
pubDate: 2025-01-15
tags: ['Markdown']
---

这里演示一些常用的 Markdown 语法，方便以后写文章时参考。

## 二级标题

普通段落文字，**加粗**、*斜体*、`行内代码`，还有 [链接](https://docs.astro.build)。

### 三级标题

- 无序列表项一
- 无序列表项二

1. 有序列表项一
2. 有序列表项二

> 这是一段引用文字。

```js
// 代码块示例
function greet(name) {
  console.log(`Hello, ${name}!`);
}
```

| 名称 | 说明 |
| ---- | ---- |
| Astro | 静态站点框架 |
| GitHub Pages | 免费静态托管 |

最后，一篇草稿只需要在 frontmatter 里加 `draft: true`，它就不会被发布到线上。
