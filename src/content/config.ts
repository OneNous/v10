import { defineCollection, z } from "astro:content";

const resourcesSchema = z.object({
  title: z.string(),
  description: z.string(),
  publishDate: z.date(),
  readTime: z.number().optional(),
  tags: z.array(z.string()).default([]),
  category: z.enum(["blog", "news"]).optional(),
  draft: z.boolean().default(false),
  thumbnailColor: z.string().optional(),
  // Optional case-study style fields (e.g. when moving from clients)
  pageTitle: z.string().optional(),
  pageDescription: z.string().optional(),
  heroTitle: z.string().optional(),
});

const clientsSchema = z.object({
  pageTitle: z.string(),
  pageDescription: z.string(),
  heroTitle: z.string(),
  thumbnailColor: z.string().default("#e32429"),
  draft: z.boolean().default(false),
});

export const collections = {
  resources: defineCollection({
    type: "content",
    schema: resourcesSchema,
  }),
  clients: defineCollection({
    type: "content",
    schema: clientsSchema,
  }),
};
