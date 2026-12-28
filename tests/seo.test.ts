import { describe, expect, it } from "vitest";
import { canonicalCourses, canonicalPathways } from "@/data/canonical-curriculum";
import { buildSitemapXml, pageHead, SITE_ORIGIN } from "@/lib/seo";

describe("sitemap", () => {
  const xml = buildSitemapXml("2026-12-28");
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

  it("lists the public pages, every pathway and every course", () => {
    for (const path of ["/", "/courses", "/pathways", "/explore", "/labs", "/resources"]) {
      expect(locs).toContain(`${SITE_ORIGIN}${path === "/" ? "/" : path}`);
    }
    for (const p of canonicalPathways) expect(locs).toContain(`${SITE_ORIGIN}/pathways/${p.slug}`);
    for (const c of canonicalCourses) expect(locs).toContain(`${SITE_ORIGIN}/courses/${c.slug}`);
  });

  it("leaves out signed-in and admin pages", () => {
    expect(locs.some((u) => /\/(admin|account|my-learning|instructor|sign-in|register)/.test(u))).toBe(false);
  });
});

describe("pageHead", () => {
  it("names a course page after the course, with its own canonical URL", () => {
    const course = canonicalCourses[0];
    const head = pageHead(`/courses/${course.slug}`);
    expect(head.title).toBe(`${course.title} | Rauell AI Academy`);
    expect(head.canonical).toBe(`${SITE_ORIGIN}/courses/${course.slug}`);
    expect(head.description).toBe(course.summary || course.description);
  });

  it("keeps signed-in pages out of search", () => {
    expect(pageHead("/my-learning").robots).toBe("noindex, nofollow");
    expect(pageHead("/").robots).toBe("index, follow");
  });
});
