import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const TOPICS = ['engenharia', 'fotografia', 'arquitetura', 'notas'] as const;
export const SERIES = ['serra', 'urbano', 'cotidiano'] as const;

const diario = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/diario' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    topic: z.enum(TOPICS),
    excerpt: z.string(),
    /** Arte do artigo, em public/ (ex.: /images/diario/meu-post.jpg). Usada no hero da Home e no topo do artigo. */
    cover: z.string(),
    coverAlt: z.string(),
    draft: z.boolean().default(false),
  }),
});

const fotos = defineCollection({
  loader: file('src/data/fotos.json'),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    series: z.enum(SERIES),
    camera: z.string(),
    film: z.string(),
    src: z.string(),
    alt: z.string(),
  }),
});

const projetos = defineCollection({
  loader: file('src/data/projetos.json'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    url: z.string(),
    /** Destaque no card "Em foco" */
    featured: z.boolean().default(false),
    /** Aparece na lista "Experimentos" em vez da grade */
    experiment: z.boolean().default(false),
    date: z.coerce.date().optional(),
    startYear: z.number().optional(),
    endYear: z.number().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    order: z.number().default(0),
  }),
});

export const collections = { diario, fotos, projetos };
