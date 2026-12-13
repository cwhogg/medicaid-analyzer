import { describe, expect, it } from "vitest";
import sitemap from "../sitemap";
import { getAllPosts } from "@/lib/content";

const BASE_URL = "https://www.openhealthdatahub.com";

describe("sitemap", () => {
  const entries = sitemap();
  const byUrl = new Map(entries.map((e) => [e.url, e]));

  it("lists every public page, including /analyze, once", () => {
    for (const path of ["", "/analyze", "/medicaid", "/medicare", "/brfss", "/medicare-inpatient", "/nhanes", "/medicare-partd", "/dac", "/datasets", "/blog", "/validation"]) {
      expect(byUrl.has(`${BASE_URL}${path}`), path || "/").toBe(true);
    }
    expect(byUrl.size).toBe(entries.length);
  });

  it("lists every published blog post", () => {
    for (const post of getAllPosts("blog")) expect(byUrl.has(`${BASE_URL}/blog/${post.slug}`), post.slug).toBe(true);
  });

  it("gives every entry a real date, and site pages a fixed one rather than the time of the build", () => {
    const startedAt = Date.now() - 60_000;
    for (const entry of entries) {
      const time = new Date(entry.lastModified as Date).getTime();
      expect(Number.isNaN(time), entry.url).toBe(false);
      // Blog dates come from the posts themselves and may be today's.
      if (!entry.url.startsWith(`${BASE_URL}/blog`)) expect(time, entry.url).toBeLessThan(startedAt);
    }
  });

  it("dates the blog index by the newest post", () => {
    const newest = Math.max(...getAllPosts("blog").map((p) => new Date(p.frontmatter.date).getTime()));
    expect(new Date(byUrl.get(`${BASE_URL}/blog`)!.lastModified as Date).getTime()).toBe(newest);
  });
});
