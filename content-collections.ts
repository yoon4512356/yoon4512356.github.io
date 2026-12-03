import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import remarkGfm from "remark-gfm";
import { z } from "zod";
import { remarkCodeMeta } from "./src/lib/remark-code-meta";

// 프로젝트 상세 페이지 (content/projects/*.mdx)
const projects = defineCollection({
  name: "projects",
  directory: "content/projects",
  include: "**/*.mdx",
  schema: z.object({
    title: z.string(),
    category: z.string(),
    order: z.number(),
    period: z.string(),
    team: z.string(),
    role: z.string(),
    summary: z.string(),
    tags: z.array(z.string()),
    highlight: z.string().optional(),
    image: z.string().optional(),
    github: z.string().optional(),
    demo: z.string().optional(),
    notion: z.string().optional(),
    content: z.string(),
  }),
  transform: async (document, context) => {
    const mdx = await compileMDX(context, document, {
      remarkPlugins: [remarkGfm, remarkCodeMeta],
    });
    return {
      ...document,
      slug: document._meta.path.replace(/\.mdx$/, ""),
      mdx,
    };
  },
});

export default defineConfig({
  collections: [projects],
});
