import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project and language: projects/en/spesa.md, projects/it/spesa.md
const projects = defineCollection({
  loader: glob({ pattern: '{en,it}/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    stack: z.array(z.string()),
    demo: z.url().optional(),
    code: z.url().optional(),
  }),
});

export const collections = { projects };
