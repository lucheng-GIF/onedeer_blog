---
title: '你好，世界'
description: '博客的第一篇文章，记录一下这个站点是怎么搭起来的。'
pubDate: 2025-01-01
tags: ['随笔', 'Astro']
---

欢迎来到我的博客！这是第一篇文章。

这个站点用 [Astro](https://astro.build) 搭建，配合 GitHub Actions 自动构建并发布到 GitHub Pages。

## 如何写新文章

在 `src/content/blog/` 目录下新建一个 `.md` 文件，例如 `my-new-post.md`，然后填上开头的 frontmatter：

```md
---
title: '文章标题'
description: '文章摘要，会显示在首页列表里'
pubDate: 2025-02-01
tags: ['标签一', '标签二']
---

正文内容……
```

保存后运行 `pnpm dev` 就能在本地预览，推送到 GitHub 后会自动发布。
