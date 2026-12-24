import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/content";

const BASE_URL = "https://www.openhealthdatahub.com";

// The date each page last changed in a way a reader would notice. Update the date when you
// change a page's content. A date that moves on every deploy teaches search engines to ignore it.
const STATIC_PAGES: Array<{ path: string; lastModified: string; priority: number }> = [
  { path: "", lastModified: "2026-03-28", priority: 1 },
  { path: "/analyze", lastModified: "2026-03-28", priority: 0.9 },
  { path: "/medicaid", lastModified: "2026-03-01", priority: 0.9 },
  { path: "/medicare", lastModified: "2026-03-01", priority: 0.9 },
  { path: "/brfss", lastModified: "2026-03-01", priority: 0.9 },
  { path: "/medicare-inpatient", lastModified: "2026-03-10", priority: 0.9 },
  { path: "/nhanes", lastModified: "2026-03-01", priority: 0.9 },
  { path: "/medicare-partd", lastModified: "2026-03-10", priority: 0.9 },
  { path: "/dac", lastModified: "2026-03-10", priority: 0.9 },
  { path: "/datasets", lastModified: "2026-03-10", priority: 0.9 },
  { path: "/validation", lastModified: "2026-03-16", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = STATIC_PAGES.map((page) => ({
    url: `${BASE_URL}${page.path}`,
    lastModified: new Date(page.lastModified),
    changeFrequency: "monthly",
    priority: page.priority,
  }));

  const posts = getAllPosts("blog");
  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.frontmatter.date),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  // The blog index changes whenever a post is published, so it takes the newest post's date.
  const newestPost = posts.reduce<Date | null>((newest, post) => {
    const date = new Date(post.frontmatter.date);
    return !newest || date > newest ? date : newest;
  }, null);
  const blogIndex: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/blog`,
      lastModified: newestPost ?? new Date("2026-03-08"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  return [...staticRoutes, ...blogIndex, ...blogRoutes];
}
