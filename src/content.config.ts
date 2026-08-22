import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const garden = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/garden' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().optional(),
    stage: z.enum(['seedling', 'growing', 'evergreen']).default('seedling'),
    planted: z.coerce.date(),
    tended: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    kind: z.string(),
    year: z.string(),
    status: z.enum(['shipped', 'wip', 'archived']).default('shipped'),
    links: z
      .array(
        z.object({
          label: z.string(),
          href: z.string().url(),
        })
      )
      .default([]),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

export const collections = { garden, writing, work };
