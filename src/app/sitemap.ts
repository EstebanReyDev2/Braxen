import type { MetadataRoute } from "next";
import { posts } from "@/data/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const homepage: MetadataRoute.Sitemap = [
    {
      url: "https://braxen.org/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];

  const blogArticles: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `https://braxen.org/blog/${post.slug}/`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...homepage, ...blogArticles];
}
