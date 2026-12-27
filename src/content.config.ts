import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  // 文章放在 src/content/blog/ 下，支持 .md 和 .mdx（需另装 @astrojs/mdx）
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // draft: true 的文章只在本地 dev 可见，不会被构建发布
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
