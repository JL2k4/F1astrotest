import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: "./src/blog", pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    cover: z.string().optional(),
    tags: z.array(z.string()),
    category: z.enum(['Carreras', 'Pilotos', 'Equipos', 'Coches']),
  }),
});

export const collections = { blog };