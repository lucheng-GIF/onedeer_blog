# OneDeer 的博客

基于 [Astro](https://astro.build) 的静态博客，部署在 GitHub Pages。

- 站点地址：https://lucheng-GIF.github.io/onedeer_blog/
- 仓库地址：https://github.com/lucheng-GIF/onedeer_blog

## 本地开发

```bash
pnpm install
pnpm dev      # http://localhost:4321/onedeer_blog/
pnpm build    # 构建到 dist/
pnpm preview  # 本地预览构建结果
```

## 写文章

在 `src/content/blog/` 下新建 `.md` 文件：

```md
---
title: '文章标题'
description: '文章摘要'
pubDate: 2025-02-01
tags: ['标签']
draft: false
---

正文……
```

`draft: true` 的文章只会在本地 `dev` 时显示，不会被发布。

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并部署（见 `.github/workflows/deploy.yml`）。

首次部署前需要在 GitHub 仓库的 **Settings → Pages → Source** 选择 **GitHub Actions**。

## 目录结构

```
src/
  components/Header.astro      导航栏
  content/blog/*.md            文章
  content.config.ts            文章集合与 frontmatter 校验
  layouts/BaseLayout.astro     页面骨架
  pages/
    index.astro                首页（文章列表）
    blog/[slug].astro          文章详情页
    about.astro                关于页
  styles/global.css            全局样式
  utils/url.ts                 withBase()，给站内链接拼 base 前缀
astro.config.mjs               配置 site 和 base
.github/workflows/deploy.yml   GitHub Pages 自动部署
```

## 修改配置

`astro.config.mjs`：

```js
export default defineConfig({
  site: 'https://lucheng-GIF.github.io',
  base: '/onedeer_blog',
});
```

以后若改用用户站仓库 `lucheng-GIF.github.io`，只需删掉 `base` 那一行即可。
