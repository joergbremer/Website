import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { THEMEN } from './themen.mjs';

const artikel = defineCollection({
  loader: glob({ pattern: '*.md', base: './inhalt/artikel' }),
  schema: z.object({
    titel: z.string().min(3, 'Der Artikel braucht einen Titel.'),
    datum: z.coerce.date(),
    thema: z.enum(THEMEN),
    bild: z.string().startsWith('/foto/').optional(),
    bildtext: z.string().optional(),
  }),
});
const seiten = defineCollection({
  loader: glob({ pattern: '*.md', base: './inhalt/seiten' }),
  schema: z.object({ titel: z.string() }),
});
export const collections = { artikel, seiten };
