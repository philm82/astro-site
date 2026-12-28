import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    draft: z.boolean().default(false),
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/gallery" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      target: z.string(),
      date: z.coerce.date(),
      kit: z.string(),
      integration: z.string(),
      image: image().optional(), // optional until you drop your first JPG into src/assets/
      alt: z.string(),
      featured: z.boolean().default(false),
    }),
});

export const collections = { blog, gallery };
