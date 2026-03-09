/**
 * Blog and content-related type definitions
 */

import type { CollectionEntry } from "astro:content";

export interface BlogPost {
  slug: string;
  title: string;
  thumbnail: string;
  primaryTag: string;
  additionalTags: number;
  readTime: string;
  publishDate: string;
  tags: string[];
}

export interface BlogListing {
  posts: BlogPost[];
  featuredPosts: BlogPost[];
}

// Use CollectionEntry directly instead of extending
export type ResourceEntry = CollectionEntry<"resources">;

export interface BlogPostMapping {
  (resource: ResourceEntry): BlogPost;
}
