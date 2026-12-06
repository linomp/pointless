import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One markdown file per embed on the music page; the body is the text under the player.
// YouTube entries get their thumbnail fetched at build time; Bandcamp entries need a "cover:" (album art) next to the file.
const music = defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/music' }),
    schema: ({ image }) => z.object({
        section: z.enum(['projects', 'recommended']),
        order: z.number(),
        kind: z.enum(['youtube', 'short', 'bandcamp']),
        title: z.string().optional(),
        genre: z.string().optional(),
        featured: z.boolean().optional(),
        crop: z.enum(['top', 'bottom']).optional(),
        links: z.object({
            bandcamp: z.url().optional(),
            spotify: z.url().optional(),
            soundcloud: z.url().optional(),
            instagram: z.url().optional(),
        }).optional(),
        src: z.url(),
        // Required for bandcamp; for youtube it overrides the fetched thumbnail
        cover: image().optional(),
        fallback: z.object({ href: z.url(), text: z.string() }).optional(),
    }),
});

// One markdown file (frontmatter only) per gallery photo, photo next to it.
const gallery = defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/gallery' }),
    schema: ({ image }) => z.object({
        order: z.number(),
        title: z.string(),
        caption: z.string(),
        photo: image(),
    }),
});

export const collections = { music, gallery };
